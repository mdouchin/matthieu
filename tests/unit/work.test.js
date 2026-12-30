/**
 * @file Tests du calcul écrit ligne à ligne et des solutions.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitEqualities } from '../../src/math/solution.js';
import { checkLines, getWorkAnswer } from '../../src/math/work.js';

test('un calcul numérique juste est vérifié, un calcul faux est à revoir', () => {
    const lines = ['Δ = 25 - 24', 'Δ = 1', '3 × 2 = 7', '√Δ = 1'];
    assert.deepEqual(checkLines(lines, { kind: 'set', expected: '2 ; 3' }), [
        null,
        true,
        false,
        true,
    ]);
});

test('une équation est comparée aux solutions, sans corriger la réponse d’avance', () => {
    const lines = [
        'x^2 - 5x + 6 = 0',
        'x^2 = 5x - 6',
        'x - 2 = 0 ou x - 3 = 0',
        'x - 4 = 0',
        'x = 4',
    ];
    assert.deepEqual(checkLines(lines, { kind: 'set', expected: '2 ; 3' }), [
        true,
        true,
        true,
        false,
        null,
    ]);
});

test('sans solution connue, une équation n’est pas jugée', () => {
    assert.deepEqual(checkLines(['x^2 + 1 = 2x'], { kind: 'set', expected: '∅' }), [null]);
});

test('une ligne qui commence par = continue la précédente', () => {
    const lines = ['x^2 - 6x + 10', '= (x-3)^2 - 9 + 10', '= (x-3)^2 + 2'];
    const context = { kind: 'canonical', expected: '(x-3)^2+1' };
    assert.deepEqual(checkLines(lines, context), [null, true, false]);
});

test('dérivée : f(x) n’est pas la réponse, f′(x) l’est, et h est une inconnue', () => {
    const lines = ['f(x) = x^3 + x^2', "u'(x) = 2x", "f'(x) = 3x^2 + 2x", "f'(x) = 3x^2"];
    const context = { kind: 'function', expected: '3x^2 + 2x' };
    assert.deepEqual(checkLines(lines, context), [null, null, true, false]);
    const rate = ['(9 + 6h + h^2 - 9)/h', '= 6 + h', '= 6 + 2h'];
    assert.deepEqual(checkLines(rate, { kind: 'number', expected: '6' }), [null, true, false]);
});

test('un arrondi et une ligne illisible ne sont pas des erreurs', () => {
    assert.deepEqual(checkLines(['√2 = 1,41', 'donc ('], { kind: 'number' }), [null, null]);
});

test('la réponse est tirée de la dernière ligne', () => {
    assert.equal(getWorkAnswer('number', ['f(2) = 4×2 + 3'], '= 11'), '11');
    assert.equal(getWorkAnswer('set', ['x1 = 4/2 = 2', 'x2 = 6/2 = 3'], ''), '2 ; 3');
    assert.equal(getWorkAnswer('set', [], 'x = 2 ou x = 3'), '2 ; 3');
    assert.equal(getWorkAnswer('interval', ['Δ = 1'], 'S = ]2 ; 3['), ']2 ; 3[');
    assert.equal(getWorkAnswer('set', ['x^2 = 4'], ''), '');
    assert.equal(getWorkAnswer('interval', [], 'Δ = 1'), '');
});

test('deux écritures identiques à la suite ne sont montrées qu’une fois', () => {
    assert.deepEqual(splitEqualities('x = 4/2 = 2 = 2'), ['x', '4/2', '2']);
});
