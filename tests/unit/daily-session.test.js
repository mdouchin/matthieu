/**
 * @file Tests de la séance du jour, jusqu’à 60 jours d’utilisation.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { EXERCISES, getExercise, getExerciseId } from '../../src/content/exercises.js';
import { DAY } from '../../src/core/constants.js';
import { store } from '../../src/core/state.js';
import { eraseProgress } from '../../src/learning/backup.js';
import { STEP_MODES } from '../../src/learning/daily-composer.js';
import {
    finishLesson,
    planTodaySession,
    startDailySession,
    startExtraSession,
} from '../../src/learning/daily-session.js';
import { changeDailySettings } from '../../src/learning/daily-settings.js';
import { findNextLesson } from '../../src/learning/path.js';
import { hasBeenSeen } from '../../src/learning/progress.js';
import { answerQuestion, showNextQuestion } from '../../src/learning/series.js';

mock.timers.enable({ apis: ['Date'], now: new Date(2026, 0, 5, 9) });

beforeEach(() => {
    eraseProgress();
    store.set('dailySettings', {});
});

/**
 * Joue la séance en cours jusqu'au bout.
 *
 * @param {function(): boolean} isAnswerCorrect Décide de chaque réponse.
 * @return {void}
 */
function playSession(isAnswerCorrect) {
    while (store.get('series').exercise) {
        if (store.get('series').exercise.type === 'lesson') {
            finishLesson();
        } else {
            answerQuestion({ isCorrect: isAnswerCorrect() });
            showNextQuestion();
        }
    }
}

/**
 * Compte les étapes d'une sorte dans la séance prévue.
 *
 * @param {string} mode Sorte d'étape.
 * @return {number} Nombre d'étapes.
 */
function countSteps(mode) {
    return store.get('daily').steps.filter((step) => step.mode === mode).length;
}

test('première séance : lire, retrouver les formules, puis appliquer', () => {
    const { steps, sheetId } = planTodaySession();
    assert.equal(sheetId, 'identites');
    assert.deepEqual([...new Set(steps.map(({ mode }) => mode))].slice(0, 3), [
        STEP_MODES.SHEET,
        STEP_MODES.FORMULA,
        STEP_MODES.PRACTICE,
    ]);
    assert.ok(steps.every((step) => step.sheetId === 'identites'));
});

test('séance menée à son terme, fiche lue, puis la suite du parcours', () => {
    planTodaySession();
    startDailySession();
    playSession(() => true);
    const { isDone, position, steps, answered, correct } = store.get('daily');
    assert.ok(isDone);
    assert.equal(position, steps.length);
    assert.equal(correct, answered);
    assert.equal(store.get('readSheets').identites, 1);
    startExtraSession();
    const { steps: nextSteps } = store.get('daily');
    const { stepKey, sheetId } = nextSteps.find((step) => step.stepKey);
    assert.ok(sheetId !== 'identites' || stepKey !== 'read');
});

test('une erreur revient une fois, un peu plus loin, avec d’autres nombres', () => {
    planTodaySession();
    startDailySession();
    finishLesson();
    const { steps, position } = store.get('daily');
    answerQuestion({ isCorrect: false });
    const changed = store.get('daily');
    assert.equal(changed.steps.length, steps.length + 1);
    const retry = changed.steps[position + 4];
    assert.equal(retry.mode, STEP_MODES.RETRY);
    assert.equal(getExerciseId(retry.exerciseId), getExerciseId(steps[position].exerciseId));
});

test('chapitres : un nouveau chapitre attend une fiche lue, ou le réglage', () => {
    /**
     * Liste les chapitres des exercices de la séance prévue.
     *
     * @return {Set<string>} Chapitres.
     */
    const listChapters = () => {
        const { steps } = planTodaySession();
        const ids = steps.filter(({ exerciseId }) => exerciseId).map((step) => step.exerciseId);
        return new Set(ids.map((id) => getExercise(getExerciseId(id)).chapter));
    };
    assert.deepEqual([...listChapters()], ['second-degre']);
    changeDailySettings({ chapter: 'derivation' });
    assert.deepEqual([...listChapters()], ['derivation']);
    assert.equal(store.get('daily').sheetId, 'taux');
});

test('réglages : durée, et séance sans problème', () => {
    changeDailySettings({ size: 'longue' });
    const longLength = planTodaySession().steps.length;
    changeDailySettings({ size: 'courte' });
    assert.ok(planTodaySession().steps.length < longLength);
    changeDailySettings({ size: 'longue', problems: 'sans' });
    planTodaySession();
    assert.deepEqual([STEP_MODES.PROOF, STEP_MODES.PROBLEM].map(countSteps), [0, 0]);
});

test('une séance d’avant le parcours se termine encore', () => {
    const steps = [
        { mode: STEP_MODES.SHEET, sheetId: 'identites' },
        { mode: STEP_MODES.CURVE, exerciseId: `${EXERCISES[0].id}#1` },
    ];
    planTodaySession();
    store.patch('daily', { steps, position: 1 });
    planTodaySession();
    startDailySession();
    playSession(() => true);
    assert.ok(store.get('daily').isDone);
});

test('180 jours avec 85 % de réussite : retard contenu, presque tout est vu', () => {
    let maxWaiting = 0;
    for (let day = 0; day < 180; day++) {
        const { waitingReviews } = planTodaySession();
        maxWaiting = Math.max(maxWaiting, waitingReviews);
        startDailySession();
        playSession(() => Math.random() < 0.85);
        mock.timers.tick(DAY);
    }
    assert.ok(maxWaiting < 60, `${maxWaiting} révisions en attente`);
    const seenRate = EXERCISES.filter(hasBeenSeen).length / EXERCISES.length;
    assert.ok(seenRate > 0.85, `${seenRate} des exercices vus`);
    assert.equal(findNextLesson(), undefined, 'toutes les leçons sont validées');
});
