/**
 * @file Tests de la progression : boîtes, révisions et niveau estimé.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { EXERCISES, getExercise } from '../../src/content/exercises.js';
import { DAY, MINUTE } from '../../src/core/constants.js';
import { getGreeting } from '../../src/core/dates.js';
import { store } from '../../src/core/state.js';
import { eraseProgress } from '../../src/learning/backup.js';
import { getCurrentWeek } from '../../src/learning/journal.js';
import { estimateLevel } from '../../src/learning/level.js';
import { getEntry, isDue, isRipe, recordAnswer } from '../../src/learning/progress.js';
import { findWeakPoint } from '../../src/learning/weak-point.js';

const EXERCISE = getExercise('sd-equ-01');

mock.timers.enable({ apis: ['Date'], now: new Date(2026, 0, 5, 9) });

beforeEach(eraseProgress);

/**
 * Répond à quinze exercices d'un niveau.
 *
 * @param {string} level Niveau.
 * @param {number} correctCount Nombre de réponses justes.
 * @return {void}
 */
function answerMany(level, correctCount) {
    const exercises = EXERCISES.filter((item) => item.level === level);
    exercises.slice(0, 15).forEach((item, index) => recordAnswer(item, index < correctCount));
}

/**
 * Répond aux exercices d'une compétence.
 *
 * @param {string} skill Compétence.
 * @param {number} correctCount Nombre de réponses justes.
 * @return {void}
 */
function answerSkill(skill, correctCount) {
    const exercises = EXERCISES.filter((item) => item.skill === skill);
    exercises.forEach((item, index) => recordAnswer(item, index < correctCount));
}

test('une bonne réponse éloigne la révision, une erreur la rapproche', () => {
    recordAnswer(EXERCISE, true);
    const { box, dueAt } = getEntry(EXERCISE);
    assert.equal(box, 2);
    assert.equal(dueAt - Date.now(), DAY);
    assert.ok(!isRipe(EXERCISE));
    recordAnswer(EXERCISE, false);
    assert.equal(getEntry(EXERCISE).box, 0);
    mock.timers.tick(MINUTE);
    assert.ok(isRipe(EXERCISE));
});

test('un rattrapage immédiat ne compte pas dans le niveau', () => {
    recordAnswer(EXERCISE, false);
    recordAnswer(EXERCISE, true);
    assert.equal(getEntry(EXERCISE).cold, 0);
    mock.timers.tick(DAY);
    recordAnswer(EXERCISE, true);
    assert.equal(getEntry(EXERCISE).cold, 1);
});

test('un problème n’entre pas dans les révisions générales', () => {
    const problem = getExercise('sd-pro-1');
    recordAnswer(problem, false);
    mock.timers.tick(DAY);
    assert.ok(isRipe(problem) && !isDue(problem));
});

test('niveau estimé : quinze réponses, sept sur dix justes, sans sauter de niveau', () => {
    answerMany('methodes', 15);
    assert.equal(estimateLevel(), null);
    answerMany('bases', 10);
    assert.equal(estimateLevel(), null);
    eraseProgress();
    answerMany('bases', 11);
    assert.equal(estimateLevel(), 'bases');
    answerMany('methodes', 15);
    assert.equal(estimateLevel(), 'methodes');
});

test('point faible : groupe le moins réussi et fiche qui explique le plus d’erreurs', () => {
    assert.equal(findWeakPoint(), null);
    answerSkill('sd-equ', 6);
    assert.equal(findWeakPoint().group.name, 'Calculer');
    answerSkill('sd-cou', 0);
    const { group, mistakes, sheet } = findWeakPoint();
    assert.equal(group.name, 'Lire une courbe');
    assert.equal(mistakes.length, 9);
    assert.equal(sheet.id, 'parabole');
});

test('semaine en cours : du lundi au dimanche, à partir de cinq réponses', () => {
    mock.timers.setTime(new Date(2026, 0, 11, 9).getTime()); // un dimanche
    store.set('journal', {
        '2026-01-04': [50, 40],
        '2026-01-05': [5, 5],
        '2026-01-07': [4, 4],
        '2026-01-11': [30, 20],
    });
    const week = getCurrentWeek();
    assert.equal(week.map(({ isActive }) => Number(isActive)).join(''), '1000001');
    assert.ok(week[6].isToday);
});

test('salut selon l’heure', () => {
    const greetings = [3, 8, 17, 18].map((hour) => getGreeting(new Date(2026, 0, 5, hour)));
    assert.deepEqual(greetings, ['Bonsoir !', 'Bonjour !', 'Bonjour !', 'Bonsoir !']);
});
