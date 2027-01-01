/**
 * @file Déroulement et note du devoir blanc.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getChapter } from '../content/chapters.js';
import { createReference, EXERCISES, getExercise, isLong } from '../content/exercises.js';
import { ALL_LEVELS, EXAM_PART_IDS, LEVELS } from '../core/constants.js';
import { randomInt, shuffle } from '../core/random.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { EXAM_PARTS } from './exam-parts.js';
import { recordAnswer } from './progress.js';
import { countCorrectAnswers, countMissingAnswers, isAnswered } from './scoring.js';
import { createUsageRanking } from './test-builder.js';
import { isExam } from './test-results.js';

/** Étapes d'une partie. Ces noms sont enregistrés : ne pas les changer. */
export const EXAM_STAGES = { BEFORE: 'before', RUNNING: 'run' };

/** Niveau trop long à traiter en une minute. */
const HARDEST_LEVEL = 'defis';

/** Exercices de chaque partie. */
const PART_FILTERS = {
    flash: (exercise) => !isLong(exercise) && exercise.level !== HARDEST_LEVEL,
    problemes: (exercise) => exercise.type === 'problem',
};

/**
 * Donne le devoir commencé.
 *
 * @return {Object|null} Le devoir, ou null s'il n'y en a pas ou s'il est inutilisable.
 */
export function getRunningExam() {
    const exam = store.get('exam');
    const isValid =
        exam &&
        getChapter(exam.chapter) &&
        exam.exerciseIds &&
        EXAM_PART_IDS[exam.partIndex] &&
        exam.answers &&
        EXAM_PART_IDS.every((partId) => {
            const ids = exam.exerciseIds[partId];
            return Array.isArray(ids) && ids.length > 0 && ids.every(getExercise);
        });
    return isValid ? exam : null;
}

/**
 * Choisit les exercices d'une partie, d'abord ceux qui n'ont pas encore servi, et les pose du plus
 * simple au plus dur.
 *
 * @param {string} partId Partie.
 * @param {string} chapter Chapitre.
 * @return {string[]} Repères des exercices, avec leurs nombres.
 */
function drawExercises(partId, chapter) {
    const getUsageRank = createUsageRanking(store.get('tests').filter(isExam));
    const candidates = EXERCISES.filter(
        (exercise) => exercise.chapter === chapter && PART_FILTERS[partId](exercise),
    );
    return shuffle(candidates)
        .sort((first, second) => getUsageRank(first) - getUsageRank(second))
        .slice(0, EXAM_PARTS[partId].exerciseCount)
        .sort((first, second) => LEVELS.indexOf(first.level) - LEVELS.indexOf(second.level))
        .map(createReference);
}

/**
 * Compose un devoir blanc et le démarre.
 *
 * @param {string} chapter Chapitre.
 * @return {void}
 */
export function startExam(chapter) {
    store.set('exam', {
        chapter,
        partIndex: 0,
        stage: EXAM_STAGES.BEFORE,
        secondsLeft: 0,
        exerciseIndex: 0,
        exerciseIds: Object.fromEntries(
            EXAM_PART_IDS.map((partId) => [partId, drawExercises(partId, chapter)]),
        ),
        answers: {},
        seed: randomInt(1e6),
    });
    navigate('exam');
}

/**
 * Donne la partie en cours.
 *
 * @return {string} Clé de EXAM_PARTS.
 */
export function getCurrentPartId() {
    return EXAM_PART_IDS[store.get('exam').partIndex];
}

/**
 * Démarre le chronomètre de la partie en cours.
 *
 * @return {void}
 */
export function startExamPart() {
    const secondsLeft = EXAM_PARTS[getCurrentPartId()].minutes * 60;
    store.patch('exam', { stage: EXAM_STAGES.RUNNING, secondsLeft, exerciseIndex: 0 });
}

/**
 * Termine la partie en cours, puis prépare la suivante ou rend le devoir.
 *
 * @return {void}
 */
export function finishExamPart() {
    const { partIndex } = store.get('exam');
    if (partIndex === EXAM_PART_IDS.length - 1) {
        finishExam();
        return;
    }
    store.patch('exam', {
        partIndex: partIndex + 1,
        stage: EXAM_STAGES.BEFORE,
        exerciseIndex: 0,
    });
}

/**
 * Compte les questions sans réponse de la partie en cours.
 *
 * @return {number} Nombre de questions.
 */
export function countMissingInPart() {
    const { exerciseIds, answers } = store.get('exam');
    return exerciseIds[getCurrentPartId()].reduce(
        (total, reference) =>
            total + countMissingAnswers(getExercise(reference), answers[reference]),
        0,
    );
}

/**
 * Note une partie et enregistre ses exercices dans la progression.
 *
 * @param {Object} exam Devoir.
 * @param {string} partId Partie.
 * @return {number[]} [points obtenus, points possibles].
 */
function gradePart(exam, partId) {
    let points = 0;
    let maximum = 0;
    for (const exercise of exam.exerciseIds[partId].map(getExercise)) {
        const correctCount = countCorrectAnswers(exercise, exam.answers[exercise.ref]);
        points += correctCount;
        maximum += exercise.questions.length;
        recordAnswer(exercise, correctCount === exercise.questions.length);
    }
    return [points, maximum];
}

/**
 * Complète les réponses d'un devoir : null pour une question sans réponse.
 *
 * @param {Object} exam Devoir.
 * @return {Object<string, Array>} Réponses par exercice.
 */
function collectAnswers(exam) {
    const answers = {};
    for (const exercise of Object.values(exam.exerciseIds).flat().map(getExercise)) {
        const given = exam.answers[exercise.ref] || [];
        answers[exercise.ref] = exercise.questions.map((question, index) =>
            isAnswered(given[index]) ? given[index] : null,
        );
    }
    return answers;
}

/**
 * Note le devoir terminé, l'ajoute aux résultats et l'affiche.
 *
 * @return {void}
 */
export function finishExam() {
    const exam = store.get('exam');
    const result = {
        date: Date.now(),
        level: ALL_LEVELS,
        chapter: exam.chapter,
        parts: Object.fromEntries(EXAM_PART_IDS.map((partId) => [partId, gradePart(exam, partId)])),
        exerciseIds: Object.values(exam.exerciseIds).flat(),
        results: '',
        answers: collectAnswers(exam),
        estimate: null,
    };
    store.set('tests', [...store.get('tests'), result]);
    store.set('exam', null);
    navigate('testResult', { index: store.get('tests').length - 1 });
}
