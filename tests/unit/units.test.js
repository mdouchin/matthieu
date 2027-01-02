/**
 * @file Unités dans un calcul : reconnues selon l’énoncé, affichées droites, et vérifiées.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { renderPreview } from '../../src/components/work-lines.js';
import { drawExercise, EXERCISES } from '../../src/content/exercises.js';
import { listUnits } from '../../src/math/units.js';
import { checkLines, getWorkAnswer } from '../../src/math/work.js';

const WHEEL = 'Une roue de 25 cm de rayon avance de 7 m sans glisser.';

/**
 * Vérifie des lignes écrites pour un énoncé.
 *
 * @param {string[]} lines Lignes.
 * @param {string} [statement] Énoncé.
 * @return {Array<boolean|null>} Vérification de chaque ligne.
 */
function check(lines, statement = WHEEL) {
    return checkLines(lines, { kind: 'number', units: listUnits(statement) });
}

test('conversions : vérifiées, avec ou sans espace', () => {
    const right = ['25cm = 0,25m', '7 m = 700 cm', '3 m² = 30000 cm²', '1km = 1000m'];
    const wrong = ['25cm = 2,5m', '7 m = 70 cm', '3 m² = 300 cm²', '3 m = 3 m²'];
    assert.deepEqual(check(right), [true, true, true, true]);
    assert.deepEqual(check(wrong), [false, false, false, false]);
    assert.deepEqual(check(['2 h = 120 min', '1 h = 100 min'], 'Il roule 2 h.'), [true, false]);
});

test('calculs : une unité oubliée n’est jamais une erreur', () => {
    const lines = ['x = 7m/0,25m = 28', 'x = 7/0,25 = 28', 'x = 7m/25cm = 28', '25 × 28 = 700 cm'];
    assert.deepEqual(check(lines), [true, true, true, true]);
    assert.deepEqual(check(['r = 25cm', 'r × 4 = 100', 'r × 28 = 7m']), [null, true, null]);
    assert.deepEqual(check(['7/0,25 = 24', '3 m × 4 m = 12 m']), [false, null]);
});

test('une lettre seule n’est une unité que si l’énoncé le permet', () => {
    assert.deepEqual(listUnits('Calculez $f(2 + h)$.'), []);
    assert.deepEqual(listUnits('Après $t$ secondes, la hauteur est de $5$ mètres.'), [
        'mm',
        'cm',
        'dm',
        'km',
        'm',
    ]);
    assert.ok(!listUnits('La droite $y = mx$ passe à 3 cm du point.').includes('m'));
    assert.equal(check(['2h = 120 min'], 'Calculez $2h$.')[0], null);
});

test('affichage et réponse : l’unité est droite, et ne compte pas dans la réponse', () => {
    const units = listUnits(WHEEL);
    assert.match(renderPreview('25cm = 0,25m', units), /25\u00a0cm.*0,25\u00a0m/);
    assert.doesNotMatch(renderPreview('25cm', units), /<i>/);
    assert.match(renderPreview('donc le rayon est 0,25m', units), /0,25\u00a0m/);
    assert.equal(getWorkAnswer('number', [], 'x = 7m/0,25m = 28', units), '28');
    assert.equal(getWorkAnswer('number', [], 'Le rayon est 12cm.', units), '12');
});

test('solutions des exercices : les unités ne font douter d’aucune égalité', () => {
    for (const exercise of EXERCISES.filter(({ questions }) => questions)) {
        const { text = '', questions } = drawExercise(exercise, 3);
        for (const question of questions) {
            const units = listUnits(`${text} ${question.text}`);
            const lines = question.solution
                .split('\n')
                .filter((line) => /^\$[^$]+\$$/.test(line))
                .map((line) => line.slice(1, -1));
            const context = { kind: question.expect, expected: question.options[0] };
            assert.deepEqual(
                checkLines(lines, { ...context, units }),
                checkLines(lines, context),
                exercise.id,
            );
        }
    }
});
