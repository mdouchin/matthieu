/**
 * @file Tests des choix de l'application : question suivante, niveau proposé, jours de suite, devoir.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { EXERCISES, isLong } from '../../src/content/exercises.js';
import { DAY, EXAM_PART_IDS, MINUTE } from '../../src/core/constants.js';
import { store } from '../../src/core/state.js';
import { eraseProgress } from '../../src/learning/backup.js';
import {
    countMissingInPart,
    EXAM_STAGES,
    finishExamPart,
    startExam,
    startExamPart,
} from '../../src/learning/exam.js';
import {
    getStreak,
    getTodayCounts,
    getTotalCounts,
    logAnswer,
} from '../../src/learning/journal.js';
import { hasBeenSeen, isDue, recordAnswer } from '../../src/learning/progress.js';
import { pickExercise } from '../../src/learning/question-picker.js';
import { getSuggestedLevel } from '../../src/learning/suggested-level.js';
import { buildTest } from '../../src/learning/test-builder.js';

const POOL = EXERCISES.filter(({ skill }) => skill === 'sd-for' || skill === 'sd-can');

/** Assez de choix pour voir toutes les issues d'un tirage au sort. */
const PICK_COUNT = 200;

mock.timers.enable({ apis: ['Date'], now: new Date(2026, 0, 5, 9) });

beforeEach(eraseProgress);

/**
 * Choisit de nombreuses fois la question suivante.
 *
 * @param {string[]} [recentKeys] Exercices posés récemment.
 * @return {import('../../src/content/exercises.js').Exercise[]} Exercices choisis.
 */
function pickMany(recentKeys = []) {
    return Array.from({ length: PICK_COUNT }, () => pickExercise(POOL, recentKeys));
}

/**
 * Enregistre un test terminé.
 *
 * @param {string} level Niveau.
 * @param {boolean} isPassed Vrai pour un sans-faute.
 * @return {void}
 */
function addTest(level, isPassed) {
    const exerciseIds = buildTest(level).map(({ id }) => id);
    const results = (isPassed ? '1' : '0').repeat(exerciseIds.length);
    const test = { level, exerciseIds, results, answers: {}, date: Date.now(), estimate: null };
    store.set('tests', [...store.get('tests'), test]);
}

test('question suivante : jamais celle qui vient d’être posée', () => {
    const recentKeys = POOL.slice(0, 5).map(({ id }) => id);
    assert.ok(pickMany(recentKeys).every(({ id }) => !recentKeys.includes(id)));
    const [first, second] = POOL;
    assert.equal(pickExercise([first, second], [second.id, first.id]), second);
    assert.equal(pickExercise([first], [first.id]), first, 'sauf s’il n’y en a pas d’autre');
});

test('question suivante : une erreur revient vite, mais pas aussitôt', () => {
    const [missed, ...others] = POOL;
    others.forEach((exercise) => recordAnswer(exercise, true));
    recordAnswer(missed, false);
    mock.timers.tick(5 * MINUTE);
    const recentKeys = ['a', 'b', 'c'];
    assert.ok(pickMany(recentKeys).filter((item) => item === missed).length > PICK_COUNT / 3);
    assert.ok(!pickMany([missed.id]).includes(missed));
});

test('question suivante : des nouveautés et des révisions en retard', () => {
    const known = POOL.slice(0, 6);
    known.forEach((exercise) => recordAnswer(exercise, true));
    mock.timers.tick(30 * DAY);
    const picked = pickMany();
    assert.ok(picked.some((exercise) => !hasBeenSeen(exercise)));
    assert.ok(picked.some((exercise) => known.includes(exercise)));
    assert.ok(picked.every((exercise) => !hasBeenSeen(exercise) || isDue(exercise)));
});

test('niveau proposé : celui qui suit le meilleur test réussi, ou les exercices déjà vus', () => {
    assert.equal(getSuggestedLevel(), 'bases');
    addTest('bases', false);
    assert.equal(getSuggestedLevel(), 'bases');
    addTest('bases', true);
    assert.equal(getSuggestedLevel(), 'methodes');
    EXERCISES.filter(({ level }) => level === 'methodes').forEach((exercise) =>
        recordAnswer(exercise, true),
    );
    assert.equal(getSuggestedLevel(), 'defis');
    addTest('defis', true);
    assert.equal(getSuggestedLevel(), 'defis');
});

test('jours de suite : la journée en cours ne casse rien, un jour manqué remet à zéro', () => {
    assert.equal(getStreak(), 0);
    for (let day = 0; day < 3; day++) {
        logAnswer(true);
        logAnswer(false);
        mock.timers.tick(DAY);
    }
    assert.equal(getStreak(), 3);
    assert.deepEqual(getTodayCounts(), { answered: 0, correct: 0 });
    assert.deepEqual(getTotalCounts(), { answered: 6, correct: 3 });
    mock.timers.tick(DAY);
    assert.equal(getStreak(), 0);
});

test('devoir : deux parties, du plus simple au plus dur, puis une note', () => {
    startExam('derivation');
    const { exerciseIds } = store.get('exam');
    assert.deepEqual(Object.keys(exerciseIds), EXAM_PART_IDS);
    const find = (reference) => EXERCISES.find(({ id }) => id === reference.split('#')[0]);
    assert.ok(exerciseIds.flash.map(find).every((item) => !isLong(item)));
    assert.ok(exerciseIds.problemes.map(find).every(({ type }) => type === 'problem'));
    startExamPart();
    assert.equal(store.get('exam').stage, EXAM_STAGES.RUNNING);
    assert.equal(countMissingInPart(), exerciseIds.flash.length);
    finishExamPart();
    const { partIndex, stage } = store.get('exam');
    assert.deepEqual([partIndex, stage], [1, EXAM_STAGES.BEFORE], 'le chronomètre attend');
    startExamPart();
    finishExamPart();
    assert.equal(store.get('exam'), null);
    const [result] = store.get('tests');
    assert.deepEqual(result.parts.flash, [0, 10]);
});
