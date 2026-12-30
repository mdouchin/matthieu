/**
 * @file Déroulement d’un test de niveau.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { ALL_LEVELS, SERIES_KINDS } from '../core/constants.js';
import { isCurrentScreen, navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { createReference, getExercise } from '../content/exercises.js';
import {
    beginSeries,
    clearSeries,
    registerSeriesKind,
    showExercise,
    showNextQuestion,
} from './series.js';
import { buildTest } from './test-builder.js';
import { countHits, estimateFromTest, getTestName } from './test-results.js';

/** Courte pause pour voir sa réponse et éviter un double appui. */
const PAUSE_AFTER_ANSWER = 300;

/**
 * Donne le test commencé.
 *
 * @return {Object|null} Le test, ou null s'il n'y en a pas ou si ses questions n'existent plus.
 */
export function getRunningTest() {
    const test = store.get('runningTest');
    const isValid =
        test &&
        Array.isArray(test.exerciseIds) &&
        test.exerciseIds.length > 0 &&
        test.exerciseIds.every(getExercise) &&
        typeof test.results === 'string' &&
        test.answers;
    return isValid ? test : null;
}

/**
 * Compose un nouveau test et le démarre.
 *
 * @param {string} level Niveau, ou ALL_LEVELS.
 * @param {string} [chapter] Chapitre, ou ALL_CHAPTERS.
 * @return {void}
 */
export function startTest(level, chapter) {
    const exerciseIds = buildTest(level, chapter).map(createReference);
    store.set('runningTest', { level, exerciseIds, results: '', answers: {} });
    resumeTest();
}

/**
 * Reprend le test commencé à la première question sans réponse.
 *
 * @return {void}
 */
export function resumeTest() {
    const test = store.get('runningTest');
    beginSeries({
        kind: SERIES_KINDS.TEST,
        total: test.exerciseIds.length,
        position: test.results.length,
        score: countHits(test),
    });
}

/**
 * Affiche la question suivante, ou le résultat à la fin.
 *
 * @return {void}
 */
function showNext() {
    const { exerciseIds } = store.get('runningTest');
    const { position } = store.get('series');
    if (position >= exerciseIds.length) {
        finishTest();
    } else {
        showExercise(getExercise(exerciseIds[position]));
    }
}

/**
 * Enregistre une réponse au test, puis passe à la question suivante sans montrer la correction.
 *
 * @param {Object} answer Réponse donnée.
 * @return {void}
 */
function onAnswer(answer) {
    const test = store.get('runningTest');
    const answers = { ...test.answers };
    if (!answer.isCorrect) {
        answers[test.results.length] = answer.text || '';
    }
    const results = test.results + (answer.isCorrect ? '1' : '0');
    store.set('runningTest', { ...test, results, answers });
    setTimeout(() => {
        const { kind, phase } = store.get('series');
        const isWaiting = kind === SERIES_KINDS.TEST && phase === 'corrected';
        if (isWaiting && isCurrentScreen('training')) {
            showNextQuestion();
        }
    }, PAUSE_AFTER_ANSWER);
}

/**
 * Enregistre le test terminé et montre son résultat.
 *
 * @return {void}
 */
export function finishTest() {
    const test = { ...store.get('runningTest'), date: Date.now(), estimate: null };
    if (test.level === ALL_LEVELS) {
        test.estimate = estimateFromTest(test);
    }
    store.set('tests', [...store.get('tests'), test]);
    store.set('runningTest', null);
    clearSeries();
    navigate('testResult', { index: store.get('tests').length - 1 });
}

registerSeriesKind(SERIES_KINDS.TEST, {
    showNext,
    onAnswer,
    getLabel: () => getTestName(store.get('runningTest').level),
});
