/**
 * @file Révisions du jour : ce qui a été appris revient de plus en plus rarement.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { EXERCISES, FORMULAS, getExercise } from '../content/exercises.js';
import { SERIES_KINDS } from '../core/constants.js';
import { getDayKey } from '../core/dates.js';
import { shuffle } from '../core/random.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { planRetries, referToReview } from './path-plans.js';
import { getEntry, isDue } from './progress.js';
import { beginSeries, clearSeries, registerSeriesKind, showExercise } from './series.js';

/** Sortes de questions. Ces noms sont enregistrés : ne pas les changer. */
export const STEP_MODES = { REVIEW: 'review', RETRY: 'retry' };

/** Questions d'une série, d'ordinaire et au plus. Au-delà, on propose d'en refaire une. */
export const REVIEW_COUNT = 10;
const MAX_REVIEW_COUNT = 20;

/** Part du retard à rattraper en une série, quand il s'accumule. */
const CATCH_UP_RATE = 1 / 3;

/** Durée moyenne d'une question, en minutes. */
const QUESTION_MINUTES = 0.8;

/**
 * Liste les exercices et les formules à revoir. Ce que l'on a vu aujourd'hui attend demain : le
 * revoir aussitôt n'apprend presque rien.
 *
 * @return {import('../content/exercises.js').Exercise[]} Exercices, du plus en retard au moins.
 */
export function listReviews() {
    const today = getDayKey();
    return [...EXERCISES, ...FORMULAS]
        .filter((exercise) => isDue(exercise))
        .filter((exercise) => getDayKey(new Date(getEntry(exercise).seenAt)) !== today)
        .sort((first, second) => getEntry(first).dueAt - getEntry(second).dueAt);
}

/**
 * Choisit la longueur d'une série : dix questions, ou un peu plus si le retard s'accumule.
 *
 * @param {number} dueCount Questions à revoir.
 * @return {number} Nombre de questions.
 */
function chooseCount(dueCount) {
    const wanted = Math.max(REVIEW_COUNT, Math.round(dueCount * CATCH_UP_RATE));
    return Math.min(dueCount, wanted, MAX_REVIEW_COUNT);
}

/**
 * Donne la série de révisions commencée aujourd'hui.
 *
 * @return {Object|null} La série, ou null s'il n'y en a pas, ou si elle vient d'une ancienne version.
 */
function getRunningReviews() {
    const session = store.get('daily');
    const isKnown = ({ mode, exerciseId }) =>
        Object.values(STEP_MODES).includes(mode) && getExercise(exerciseId) !== undefined;
    const isRunning =
        session &&
        session.day === getDayKey() &&
        !session.isDone &&
        session.position > 0 &&
        Array.isArray(session.steps) &&
        session.steps.every(isKnown);
    return isRunning ? session : null;
}

/**
 * Résume les révisions du jour.
 *
 * @return {{count: number, minutes: number, isStarted: boolean}} Questions de la prochaine série,
 *     durée, et vrai s'il faut reprendre une série.
 */
export function getReviewSummary() {
    const running = getRunningReviews();
    const count = running
        ? running.steps.length - running.position
        : chooseCount(listReviews().length);
    return {
        count,
        minutes: Math.max(1, Math.round(count * QUESTION_MINUTES)),
        isStarted: running !== null,
    };
}

/**
 * Démarre les révisions, ou reprend celles du jour.
 *
 * @return {void}
 */
export function startReviews() {
    const running = getRunningReviews();
    if (!running) {
        const reviews = listReviews();
        const exercises = shuffle(reviews.slice(0, chooseCount(reviews.length)));
        store.set('daily', {
            day: getDayKey(),
            steps: exercises.map((exercise) => ({
                mode: STEP_MODES.REVIEW,
                exerciseId: referToReview(exercise),
            })),
            position: 0,
            correct: 0,
            answered: 0,
            mistakes: [],
            isDone: false,
        });
    }
    const { position, steps } = store.get('daily');
    const settings = { kind: SERIES_KINDS.DAILY, position, total: steps.length };
    if (running) {
        settings.startingLevel = store.get('series').startingLevel;
    }
    beginSeries(settings);
}

/**
 * Affiche la question suivante, ou le bilan à la fin.
 *
 * @return {void}
 */
function showNext() {
    const { position, steps } = store.get('daily');
    if (position < steps.length) {
        showExercise(getExercise(steps[position].exerciseId), { position, total: steps.length });
        return;
    }
    const { startingLevel } = store.get('series');
    store.patch('daily', { isDone: true });
    clearSeries();
    navigate('reviewResult', { startingLevel });
}

/**
 * Met la série à jour après une réponse. Une question ratée revient un peu plus loin, une fois,
 * avec d'autres nombres. Une formule mal écrite se complète, puis se réécrit.
 *
 * @param {Object} answer Réponse donnée.
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {{position: number, total: number}} Avancement à reporter dans la série.
 */
function onAnswer(answer, exercise) {
    const session = store.get('daily');
    const step = session.steps[session.position];
    const isRetry = step.mode === STEP_MODES.RETRY;
    const position = session.position + 1;
    const changes = { position };
    if (!isRetry) {
        changes.answered = session.answered + 1;
        changes.correct = session.correct + (answer.isCorrect ? 1 : 0);
    }
    if (!isRetry && !answer.isCorrect) {
        changes.mistakes = [...session.mistakes, step.exerciseId];
        changes.steps = session.steps.slice();
        for (const { distance, reference } of planRetries(exercise)) {
            const retry = { mode: STEP_MODES.RETRY, exerciseId: reference };
            changes.steps.splice(position + distance, 0, retry);
        }
    }
    store.patch('daily', changes);
    return { position, total: store.get('daily').steps.length };
}

/**
 * Dit si l'on réapprend la formule affichée. En révision, compléter un trou suffit.
 *
 * @return {boolean} Vrai quand une question ratée revient.
 */
function isLearningFormula() {
    const { steps, position } = store.get('daily');
    return steps[position].mode === STEP_MODES.RETRY;
}

registerSeriesKind(SERIES_KINDS.DAILY, {
    showNext,
    onAnswer,
    getLabel: () => 'Révisions',
    isLearningFormula,
});
