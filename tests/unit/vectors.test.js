/**
 * @file Vecteurs, normes et angles : écriture, degrés et figures de géométrie.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { checkAnswer } from '../../src/math/answer.js';
import { renderFormula, writeFormula } from '../../src/math/display.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { renderFigure } from '../../src/math/figure.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';

test('vecteurs, normes et angles : écriture en HTML et en texte', () => {
    const html = renderFormula('vec(AB) • vec(u) = norm(vec(u))^2 × cos(angle(BAC))');
    assert.match(html, /<span class="vec">AB<\/span>/);
    assert.match(html, /<span class="vec"><i>u<\/i><\/span>/);
    assert.match(html, /<span class="expr"><span class="vec">AB<\/span>\u00a0·/);
    assert.match(html, /‖.*‖<\/span><sup>2<\/sup>/);
    assert.match(html, /<span class="hat">BAC<\/span>/);
    assert.equal(
        writeFormula('2vec(u) • vec(v)').replace(/\u00a0/g, ' '),
        '2vecteur u · vecteur v',
    );
    assert.equal(writeFormula('3 · 4'), '3 × 4', 'entre deux nombres, le point veut dire fois');
});

test('degrés : calculés, et acceptés dans une réponse donnée en degrés', () => {
    assert.ok(Math.abs(evaluateText('cos(60°)') - 0.5) < 1e-12);
    for (const given of ['60', '60°', '60 degrés']) {
        assert.equal(checkAnswer('number', given, '60'), ANSWER_STATUS.CORRECT, given);
    }
    assert.equal(checkAnswer('number', '30°', '60'), ANSWER_STATUS.WRONG);
});

test('figures de géométrie : flèches, angle droit, cercle et repère', () => {
    const plan = renderFigure(
        'plan: 4 3 | arrow: 0,3 4,3 | right: 0,3 4,3 0,0 | round: 2,2 1 | label: 2,3 s vec u',
    );
    assert.match(plan, /class="arrow-line"/);
    assert.match(plan, /class="corner"/);
    assert.match(plan, /class="over"/);
    const frame = renderFigure('frame: -1..4 -1..3 | force: 0,0 3,2 | point: 1,2 n A');
    assert.match(frame, /class="grid"/);
    assert.match(frame, /cx="58" cy="34"/, 'l’axe vertical monte');
    assert.throws(() => renderFigure('frame: 0..1 0..1 | spirale: 1,1'), /élément inconnu/);
});
