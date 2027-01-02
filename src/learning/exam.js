/**
 * @file Déroulement et note du devoir.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ALL_CHAPTERS, getChapter } from '../content/chapters.js';
import { createReference, EXERCISES, getExercise, isLong } from '../content/exercises.js';
import { ALL_LEVELS, EXAM_PART_IDS, LEVELS } from '../core/constants.js';
import { randomInt, shuffle } from '../core/random.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { EXAM_KINDS, EXAM_PARTS, getExamSteps } from './exam-parts.js';
import { drawMockExam } from './mock-exam.js';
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
 * Liste les parties d'un devoir notées par l'application.
 *
 * @param {Object} exam Devoir.
 * @return {string[]} Clés de EXAM_PARTS.
 */
function listPartIds(exam) {
    return getExamSteps(exam).flatMap(({ partIds }) => partIds);
}

/**
 * Donne le devoir commencé.
 *
 * @return {Object|null} Le devoir, ou null s'il n'y en a pas ou s'il est inutilisable.
 */
export function getRunningExam() {
    const exam = store.get('exam');
    if (!exam || !exam.exerciseIds || !exam.answers) {
        return null;
    }
    const steps = getExamSteps(exam);
    const isValid =
        (exam.kind === EXAM_KINDS.MOCK || getChapter(exam.chapter)) &&
        steps[exam.partIndex] &&
        listPartIds(exam).every((partId) => {
            const ids = exam.exerciseIds[partId];
            return Array.isArray(ids) && ids.length > 0 && ids.every(getExercise);
        });
    return isValid ? exam : null;
}

/**
 * Choisit les exercices d'une partie, sans approfondissement : d'abord ceux qui n'ont pas encore servi, et les pose du plus
 * simple au plus dur.
 *
 * @param {string} partId Partie.
 * @param {string} chapter Chapitre.
 * @return {string[]} Repères des exercices, avec leurs nombres.
 */
function drawExercises(partId, chapter) {
    const getUsageRank = createUsageRanking(store.get('tests').filter(isExam));
    const candidates = EXERCISES.filter(
        (exercise) =>
            exercise.chapter === chapter && !exercise.isExtra && PART_FILTERS[partId](exercise),
    );
    return shuffle(candidates)
        .sort((first, second) => getUsageRank(first) - getUsageRank(second))
        .slice(0, EXAM_PARTS[partId].exerciseCount)
        .sort((first, second) => LEVELS.indexOf(first.level) - LEVELS.indexOf(second.level))
        .map(createReference);
}

/**
 * Compose un devoir et le démarre.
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
 * Compose une épreuve blanche et démarre son chronomètre : les consignes viennent d'être lues.
 *
 * @param {string[]} chapters Chapitres voulus.
 * @return {void}
 */
export function startMockExam(chapters) {
    store.set('exam', {
        kind: EXAM_KINDS.MOCK,
        chapter: ALL_CHAPTERS,
        partIndex: 0,
        stage: EXAM_STAGES.BEFORE,
        secondsLeft: 0,
        exerciseIndex: 0,
        exerciseIds: drawMockExam(chapters, store.get('tests').filter(isExam)),
        answers: {},
        seed: randomInt(1e6),
    });
    startExamPart();
    navigate('exam');
}

/**
 * Donne l'étape en cours.
 *
 * @return {import('./exam-parts.js').ExamStep} Étape.
 */
export function getCurrentStep() {
    const exam = store.get('exam');
    return getExamSteps(exam)[exam.partIndex];
}

/**
 * Démarre le chronomètre de la partie en cours.
 *
 * @return {void}
 */
export function startExamPart() {
    const secondsLeft = getCurrentStep().minutes * 60;
    store.patch('exam', { stage: EXAM_STAGES.RUNNING, secondsLeft, exerciseIndex: 0 });
}

/**
 * Termine la partie en cours, puis prépare la suivante ou rend le devoir.
 *
 * @return {void}
 */
export function finishExamPart() {
    const exam = store.get('exam');
    const { partIndex } = exam;
    if (partIndex === getExamSteps(exam).length - 1) {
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
    return getCurrentStep()
        .partIds.flatMap((partId) => exerciseIds[partId])
        .reduce(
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
        parts: Object.fromEntries(
            listPartIds(exam).map((partId) => [partId, gradePart(exam, partId)]),
        ),
        exerciseIds: Object.values(exam.exerciseIds).flat(),
        results: '',
        answers: collectAnswers(exam),
        estimate: null,
    };
    store.set('tests', [...store.get('tests'), result]);
    store.set('exam', null);
    navigate('testResult', { index: store.get('tests').length - 1 });
}
