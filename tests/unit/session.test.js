/**
 * @file Séance au choix : la durée fixe le nombre d'exercices.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createFilters, describeFilters } from '../../src/content/filters.js';
import { isLong } from '../../src/content/exercises.js';
import { SHEETS } from '../../src/content/sheets.js';
import { store } from '../../src/core/state.js';
import { getPool, planSession, startFilteredSeries } from '../../src/learning/free-series.js';
import { answerQuestion, showNextQuestion } from '../../src/learning/series.js';

/**
 * Prévoit une séance.
 *
 * @param {Object} filters Choix partiel.
 * @return {number[]} Nombre d'exercices courts, puis longs.
 */
function plan(filters) {
    const { shortCount, longCount } = planSession(createFilters(filters));
    return [shortCount, longCount];
}

test('la durée fixe le nombre d’exercices', () => {
    const chapter = ['probabilites'];
    assert.deepEqual(plan({ chapter, minutes: 10 }), [7, 0]);
    assert.deepEqual(plan({ chapter, minutes: 20 }), [13, 0]);
    assert.deepEqual(plan({ chapter, minutes: 30 }), [20, 0]);
});

test('un problème demandé prend sa part du temps', () => {
    const settings = { chapter: ['suites'], withLong: true };
    assert.deepEqual(plan({ ...settings, minutes: 10 }), [1, 1]);
    assert.deepEqual(plan({ ...settings, minutes: 20 }), [8, 1]);
    assert.deepEqual(plan({ ...settings, minutes: 30 }), [15, 1]);
});

test('chaque leçon a de quoi travailler ; une leçon de problèmes en pose', () => {
    for (const { id } of SHEETS) {
        const [shortCount, longCount] = plan({ sheet: [id], minutes: 20 });
        assert.ok(shortCount + longCount > 0, id);
    }
    assert.deepEqual(plan({ sheet: ['optimiser'], minutes: 30 }), [0, 3]);
});

test('ancien choix enregistré : complété, et nommé', () => {
    const filters = createFilters({ chapter: ['suites'], level: ['bases'], skill: ['inconnue'] });
    assert.deepEqual([filters.sheet, filters.skill, filters.minutes], [[], [], 0]);
    assert.equal(describeFilters(filters), 'Suites numériques · ★ Bases');
    assert.equal(describeFilters(createFilters()), 'Tout mélangé');
});

test('un problème demandé arrive à la fin de la série', () => {
    startFilteredSeries(createFilters({ chapter: ['probabilites'], minutes: 10, withLong: true }));
    const kinds = [];
    while (store.get('series').phase === 'question') {
        kinds.push(isLong(store.get('series').exercise));
        answerQuestion({ isCorrect: false });
        showNextQuestion();
    }
    assert.deepEqual(kinds, [false, true]);
});

test('sans l’avoir choisi, aucun problème ne se mêle aux exercices courts', () => {
    startFilteredSeries(createFilters());
    assert.ok(getPool().length > 400);
    assert.ok(!getPool().some(isLong));
});
