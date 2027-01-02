/**
 * @file Tests des phrases écrites dans un calcul.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SHEETS } from '../../src/content/sheets.js';
import { renderPreview } from '../../src/components/work-lines.js';
import { EXERCISES, FORMULAS, getExercise } from '../../src/content/exercises.js';
import { findConclusion, isProse, splitProse } from '../../src/math/prose.js';
import { checkLines, findStepName, getWorkAnswer } from '../../src/math/work.js';

test('un calcul seul n’est pas une phrase', () => {
    const formulas = [
        'x = 2 ou x = 3',
        'x1 = 2 et x2 = 3',
        "(uv)' = u'v + uv'",
        'P(dame ou cœur) = 4/13',
        'P(A inter B) = P(non A)',
        'PA(B) = 0,3',
        'AM^2 = AB^2 + 2ab',
        'sqrt(2) + racine(3)',
        ']-inf ; 2]',
        '4ac',
    ];
    assert.deepEqual(formulas.filter(isProse), []);
});

test('aucune réponse attendue n’est prise pour une phrase', () => {
    const texts = [...EXERCISES, ...FORMULAS].flatMap(({ id }) =>
        (getExercise(`${id}#1`).questions || [])
            .filter(({ expect }) => expect && expect !== 'choice' && expect !== 'table')
            .map(({ options }) => options[0]),
    );
    assert.ok(texts.length > 200);
    assert.deepEqual(texts.filter(isProse), []);
});

test('mots et maths sont séparés', () => {
    const list = (line) => splitProse(line).map(({ isText, text }) => [isText, text.trim()]);
    assert.deepEqual(list('Le côté est x + 3, donc l’aire est (x+3)^2.'), [
        [true, 'Le côté est'],
        [false, 'x + 3'],
        [true, ', donc l’aire est'],
        [false, '(x+3)^2'],
        [true, '.'],
    ]);
    assert.deepEqual(list('il y a 2 solutions : 0,5 et 3'), [
        [true, 'il y a'],
        [false, '2'],
        [true, 'solutions :'],
        [false, '0,5 et 3'],
    ]);
    assert.deepEqual(list('On a a = 3'), [
        [true, 'On a'],
        [false, 'a = 3'],
    ]);
});

test('la réponse est lue à la fin de la phrase', () => {
    const answers = [
        ['set', 'donc x = 2 ou x = 3', '2 ; 3'],
        ['set', 'Les solutions sont 2 et 3.', '2 ; 3'],
        ['set', 'S = {2 ; 3}', '{2 ; 3}'],
        ['set', 'Il n’y a pas de solution', '∅'],
        ['set', 'Δ < 0 donc aucune solution', '∅'],
        ['number', 'La largeur mesure 12 m', '12'],
        ['number', 'donc le prix est de 3,5 euros.', '3,5'],
        ['number', '5 m/s', '5'],
        ['number', 'donc P(A) = 1 - 0,7 = 0,3', '0,3'],
        ['expanded', 'L’aire est donc x^2 + 6x + 9', 'x^2 + 6x + 9'],
        ['interval', 'f est positive sur ]2 ; 3[', ']2 ; 3['],
        ['line', 'La tangente a pour équation y = 3x - 2', '3x - 2'],
    ];
    for (const [kind, line, expected] of answers) {
        assert.equal(getWorkAnswer(kind, ['x + 1 = 3'], line), expected, line);
    }
});

test('une phrase sans conclusion claire ne donne pas de réponse', () => {
    for (const line of [
        'On factorise',
        'x = 2 ne convient pas',
        'x ne vaut pas 3',
        'x = 3 car x est positif',
    ]) {
        assert.equal(findConclusion(line, 'number'), '', line);
        assert.equal(getWorkAnswer('number', ['4'], line), '', line);
    }
    assert.equal(findConclusion('Il n’y a pas de solution', 'number'), '');
});

test('une phrase n’est jamais « à revoir », mais « donc » laisse vérifier le calcul', () => {
    const lines = ['On cherche si 2 = 3', 'donc 3 × 2 = 7', 'Donc : 3 × 2 = 6', 'on développe'];
    assert.deepEqual(checkLines(lines, { kind: 'number', expected: '6' }), [
        null,
        false,
        true,
        null,
    ]);
    assert.equal(findStepName('Par lecture, P(dame) = 1/13', 'Calculez $P(A)$.'), 'P(dame)');
});

test('une phrase s’affiche avec ses mots, et ses calculs en forme', () => {
    const html = renderPreview('donc l’aire est <b> (x+3)^2');
    assert.match(html, /^donc l’aire est/);
    assert.match(html, /<sup>2<\/sup>/);
    assert.ok(!html.includes('<b>'));
});

test('chaque leçon dit à quoi elle sert, sans renvoyer à une autre leçon', () => {
    for (const { id, reason } of SHEETS) {
        assert.ok(reason, `${id} : pas de raison d’être`);
        assert.doesNotMatch(reason, /leçon|chapitre|précédent|siècle/, id);
    }
});
