/**
 * @file Épreuve blanche : elle suit le format de l’épreuve anticipée de mathématiques.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { listExamAutomatisms } from '../content/automatisms.js';
import { READY_CHAPTERS } from '../content/chapters.js';
import { createReference, EXERCISES } from '../content/exercises.js';
import { isTypedQuestion } from '../content/questions.js';
import { LEVELS } from '../core/constants.js';
import { shuffle } from '../core/random.js';
import { store } from '../core/state.js';
import { EXAM_PARTS } from './exam-parts.js';
import { createUsageRanking } from './test-builder.js';

/**
 * Donne les chapitres de l'épreuve : ceux que l'élève a cochés, sinon tous.
 *
 * @return {string[]} Chapitres, dans l'ordre du cours.
 */
export function getMockChapters() {
    const ids = READY_CHAPTERS.map(({ id }) => id);
    const chosen = store.get('mockChapters');
    const kept = ids.filter((id) => !chosen || chosen.includes(id));
    return kept.length ? kept : ids;
}

/**
 * Coche ou décoche un chapitre. Il en reste toujours un.
 *
 * @param {string} id Chapitre.
 * @return {void}
 */
export function toggleMockChapter(id) {
    const current = getMockChapters();
    const isChosen = current.includes(id);
    const next = isChosen ? current.filter((other) => other !== id) : [...current, id];
    if (next.length) {
        store.set('mockChapters', next.length === READY_CHAPTERS.length ? null : next);
    }
}

/**
 * Choisit des éléments en variant un critère : un par groupe, puis un deuxième, et ainsi de suite.
 *
 * @param {import('../content/exercises.js').Exercise[]} list Candidats, les meilleurs d'abord.
 * @param {function(import('../content/exercises.js').Exercise): string} getGroup Groupe.
 * @param {number} count Nombre voulu.
 * @return {import('../content/exercises.js').Exercise[]} Choix.
 */
function pickVaried(list, getGroup, count) {
    const ranks = {};
    return list
        .map((item) => {
            const group = getGroup(item);
            ranks[group] = (ranks[group] ?? -1) + 1;
            return { item, turn: ranks[group] };
        })
        .sort((first, second) => first.turn - second.turn)
        .slice(0, count)
        .map(({ item }) => item);
}

/**
 * Tire les automatismes : on tape chaque réponse, les thèmes sont variés, et un savoir-faire ne
 * sert qu'une fois.
 *
 * @param {function(import('../content/exercises.js').Exercise): number} getUsageRank Dernier usage.
 * @return {import('../content/exercises.js').Exercise[]} Questions.
 */
function pickAutomatismQuestions(getUsageRank) {
    const seenSkills = new Set();
    const candidates = shuffle(listExamAutomatisms())
        .filter(({ questions }) => questions.every(isTypedQuestion))
        .sort((first, second) => getUsageRank(first) - getUsageRank(second))
        .filter(({ skill }) => !seenSkills.has(skill) && seenSkills.add(skill));
    const count = EXAM_PARTS.automatismes.exerciseCount;
    return shuffle(pickVaried(candidates, ({ chapter }) => chapter, count));
}

/**
 * Tire les exercices : des chapitres différents tant qu'il y en a assez, du plus simple au plus dur.
 *
 * @param {string[]} chapters Chapitres voulus.
 * @param {function(import('../content/exercises.js').Exercise): number} getUsageRank Dernier usage.
 * @return {import('../content/exercises.js').Exercise[]} Problèmes.
 */
function pickProblems(chapters, getUsageRank) {
    const candidates = shuffle(EXERCISES)
        .filter(({ type, isExtra }) => type === 'problem' && !isExtra)
        .filter(({ chapter }) => chapters.includes(chapter))
        .sort((first, second) => getUsageRank(first) - getUsageRank(second));
    return pickVaried(
        candidates,
        ({ chapter }) => chapter,
        EXAM_PARTS.exercices.exerciseCount,
    ).sort((first, second) => LEVELS.indexOf(first.level) - LEVELS.indexOf(second.level));
}

/**
 * Compose une épreuve blanche. Ce qui a déjà servi dans un devoir ressort en dernier.
 *
 * @param {string[]} chapters Chapitres voulus.
 * @param {Object[]} previousExams Devoirs terminés.
 * @return {Object<string, string[]>} Repères des exercices, par partie.
 */
export function drawMockExam(chapters, previousExams) {
    const getUsageRank = createUsageRanking(previousExams);
    return {
        automatismes: pickAutomatismQuestions(getUsageRank).map(createReference),
        exercices: pickProblems(chapters, getUsageRank).map(createReference),
    };
}
