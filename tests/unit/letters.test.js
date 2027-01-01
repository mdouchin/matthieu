/**
 * @file Tests des lettres du clavier : elles viennent de l'exercice.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getKeyRows, renderKeyLabel } from '../../src/components/keyboard-keys.js';
import { CHECKS, drawExercise, EXERCISES, getExercise } from '../../src/content/exercises.js';
import { chooseLetters } from '../../src/content/letters.js';

/**
 * Liste toutes les touches proposées pour une question.
 *
 * @param {string} id Exercice.
 * @param {number} [rank] Rang de la question.
 * @return {string[]} Touches.
 */
function listKeys(id, rank = 0) {
    const exercise = drawExercise(getExercise(id), 3);
    const question = exercise.questions[rank];
    const { small, main } = getKeyRows(question.expect, chooseLetters(question, exercise));
    return [...small, ...main].flat();
}

test('les lettres dont on a besoin sont au clavier', () => {
    const cases = [
        ['bi-de-02', 0, ['y', 'a', 'x', 'b', 'm', 'p']],
        ['pb-tab-04', 0, ['P_D(', 'D', 'F']],
        ['pb-prb-3', 2, ['P_D(', 'C', 'D', '∩']],
        ['sd-pro-1', 1, ['h(', 't']],
        ['de-pro-02', 0, ['u', "u'", 'v', "v'"]],
        ['sd-equ-01', 0, ['a', 'b', 'c', 'x1', 'x2']],
    ];
    for (const [id, rank, wanted] of cases) {
        const keys = listKeys(id, rank);
        const missing = wanted.filter((key) => !keys.includes(key));
        assert.deepEqual(missing, [], id);
    }
});

test('huit lettres au plus, sans répétition, pour toutes les questions', () => {
    for (const exercise of [...EXERCISES, ...CHECKS].filter(({ questions }) => questions)) {
        const drawn = drawExercise(exercise, 2);
        for (const question of drawn.questions) {
            const letters = chooseLetters(question, drawn);
            assert.ok(letters.length > 0 && letters.length <= 8, exercise.id);
            assert.equal(new Set(letters).size, letters.length, exercise.id);
        }
    }
});

test('touches : indices, primes et événements contraires', () => {
    assert.equal(renderKeyLabel('x1'), 'x<sub>1</sub>');
    assert.equal(renderKeyLabel("f'("), 'f′(');
    assert.equal(renderKeyLabel('P_D('), 'P<sub>D</sub>(');
    assert.equal(renderKeyLabel('P_~M('), 'P<sub><span class="opposite">M</span></sub>(');
});
