/**
 * @file Tests des révisions du jour, jusqu'à 180 jours d'utilisation.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { EXERCISES, getExerciseId } from '../../src/content/exercises.js';
import { DAY } from '../../src/core/constants.js';
import { createRandom } from '../../src/core/random.js';
import { store } from '../../src/core/state.js';
import { eraseProgress } from '../../src/learning/backup.js';
import { startStep } from '../../src/learning/path-series.js';
import { findNextLesson, listPendingSteps } from '../../src/learning/path.js';
import { LESSON_STEPS } from '../../src/learning/lesson-steps.js';
import { hasBeenSeen, recordAnswer } from '../../src/learning/progress.js';
import {
    getReviewSummary,
    listReviews,
    REVIEW_COUNT,
    startReviews,
    STEP_MODES,
} from '../../src/learning/reviews.js';
import { answerQuestion, clearSeries, showNextQuestion } from '../../src/learning/series.js';

const SHORT_EXERCISES = EXERCISES.filter(({ skill }) => skill === 'sd-for' || skill === 'sd-can');

mock.timers.enable({ apis: ['Date'], now: new Date(2026, 0, 5, 9) });

beforeEach(eraseProgress);

/**
 * Joue la série en cours jusqu'au bout.
 *
 * @param {function(): boolean} isAnswerCorrect Décide de chaque réponse.
 * @return {void}
 */
function playSeries(isAnswerCorrect) {
    while (store.get('series').exercise && store.get('series').phase === 'question') {
        answerQuestion({ isCorrect: isAnswerCorrect() });
        showNextQuestion();
    }
    clearSeries();
}

/**
 * Répond aujourd'hui à des exercices, puis passe à un autre jour.
 *
 * @param {number} days Jours à attendre.
 * @return {void}
 */
function learnThenWait(days) {
    SHORT_EXERCISES.forEach((exercise) => recordAnswer(exercise, true));
    mock.timers.tick(days * DAY);
}

test('rien à revoir au début, ni le jour où l’on apprend', () => {
    assert.equal(getReviewSummary().count, 0);
    SHORT_EXERCISES.forEach((exercise) => recordAnswer(exercise, true, 0));
    mock.timers.tick(DAY / 24);
    assert.equal(getReviewSummary().count, 0);
    mock.timers.tick(DAY);
    assert.ok(getReviewSummary().count > 0);
});

test('dix questions, puis le reste', () => {
    learnThenWait(5);
    const dueCount = listReviews().length;
    assert.ok(dueCount > REVIEW_COUNT);
    assert.equal(getReviewSummary().count, REVIEW_COUNT);
    startReviews();
    playSeries(() => true);
    const { isDone, correct, answered } = store.get('daily');
    assert.ok(isDone);
    assert.deepEqual([correct, answered], [REVIEW_COUNT, REVIEW_COUNT]);
    assert.equal(listReviews().length, dueCount - REVIEW_COUNT);
});

test('une question ratée revient un peu plus loin, puis la ligne disparaît', () => {
    learnThenWait(5);
    startReviews();
    const [first] = store.get('daily').steps;
    answerQuestion({ isCorrect: false });
    const { steps } = store.get('daily');
    const retry = steps.find(({ mode }) => mode === STEP_MODES.RETRY);
    assert.equal(steps.length, REVIEW_COUNT + 1);
    assert.equal(getExerciseId(retry.exerciseId), getExerciseId(first.exerciseId));
    showNextQuestion();
    playSeries(() => false);
    while (getReviewSummary().count) {
        startReviews();
        playSeries(() => false);
    }
    assert.equal(listReviews().length, 0);
});

test('une série commencée se reprend ; celle d’une ancienne version est oubliée', () => {
    learnThenWait(5);
    startReviews();
    answerQuestion({ isCorrect: true });
    assert.ok(getReviewSummary().isStarted);
    assert.equal(getReviewSummary().count, REVIEW_COUNT - 1);
    const steps = [{ mode: 'sheet', sheetId: 'identites' }, ...store.get('daily').steps];
    store.patch('daily', { steps });
    assert.ok(!getReviewSummary().isStarted);
    startReviews();
    assert.equal(store.get('daily').position, 0);
});

test('180 jours avec 85 % de réussite, une étape par jour : retard contenu', (context) => {
    context.mock.method(Math, 'random', createRandom(1)); // toujours les mêmes 180 jours
    let maxWaiting = 0;
    const isAnswerCorrect = () => Math.random() < 0.85;
    for (let day = 0; day < 180; day++) {
        maxWaiting = Math.max(maxWaiting, listReviews().length);
        startReviews();
        playSeries(isAnswerCorrect);
        const lesson = findNextLesson();
        if (lesson) {
            const [{ key }] = listPendingSteps(lesson.id);
            if (key === LESSON_STEPS.READ) {
                store.patch('readSheets', { [lesson.id]: 1 });
            } else {
                startStep(lesson.id, key);
                playSeries(isAnswerCorrect);
            }
        }
        mock.timers.tick(DAY);
    }
    assert.ok(maxWaiting < 100, `${maxWaiting} révisions en attente`);
    const seenCount = EXERCISES.filter(hasBeenSeen).length;
    assert.ok(seenCount > 200, `${seenCount} exercices vus`);
});
