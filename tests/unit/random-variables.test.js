/**
 * @file Variables aléatoires : notations, dessin d’une loi, et réponses recalculées à part.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { drawExercise, getExercise } from '../../src/content/exercises.js';
import { chooseLetters } from '../../src/content/letters.js';
import { writeFormula } from '../../src/math/display.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { renderFigure } from '../../src/math/figure.js';
import { measureLaw, readLaw } from '../../src/math/law.js';
import { splitMembers } from '../../src/math/members.js';
import { checkLines, getWorkAnswer } from '../../src/math/work.js';

const DRAWS = 25;

test('notations : comparaisons, événements et espérance', () => {
    const formulas = {
        'P(X ≤ 2) = 0,5': 'P(X ≤ 2) = 0,5',
        'event(X = 2)': '{X = 2}',
        'P(1 < X ≤ 3)': 'P(1 < X ≤ 3)',
        'E(1aX + b)': 'E(aX + b)',
        'V(X) = E(X^2) - (E(X))^2': 'V(X) = E(X²) - E(X)²',
        'P(X = -2)': 'P(X = -2)',
    };
    for (const [source, expected] of Object.entries(formulas)) {
        assert.equal(writeFormula(source), expected);
    }
});

test('calcul écrit : le signe égal de P(X = 2) ne sépare pas deux membres', () => {
    assert.deepEqual(splitMembers('P(X = 2) = 1 - 0,7 = 0,3'), ['P(X = 2)', '1 - 0,7', '0,3']);
    const lines = ['P(X = 2) = 1 - 0,7 = 0,3', 'P(X ≤ 2) = 0,2 + 0,3 = 0,6'];
    assert.deepEqual(checkLines(lines, { kind: 'number' }), [true, false]);
    assert.equal(getWorkAnswer('number', [], 'Donc P(X ≥ 2) = 0,7.'), '0,7');
});

test('clavier : E( et V( sont proposés', () => {
    const exercise = drawExercise(getExercise('al-kon-04'), 1);
    const letters = chooseLetters(exercise.questions[0], exercise);
    assert.ok(letters.includes('E(') && letters.includes('V('), letters.join());
});

test('loi dessinée : le pivot est à l’espérance, et la flèche a la longueur de l’écart type', () => {
    const law = 'law: 0 1/4 ; 4 1/2 ; 8 1/4 | mean | spread';
    const { mean, deviation } = measureLaw(readLaw(law).items);
    assert.equal(mean, 4);
    assert.ok(Math.abs(deviation - Math.sqrt(8)) < 1e-12);
    const html = renderFigure(law);
    const [, pivot] = html.match(/class="pivot" d="M([\d.]+)/);
    const centers = [...html.matchAll(/class="bar" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(
        ([, left, width]) => Number(left) + Number(width) / 2,
    );
    assert.ok(Math.abs(Number(pivot) - centers[1]) < 0.01, 'pivot sous la barre du milieu');
    const [, length] = html.match(/class="spread" d="M[\d.]+ [\d.]+h(-?[\d.]+)/);
    const unit = (centers[2] - centers[0]) / 8;
    assert.ok(Math.abs(Math.abs(Number(length)) - deviation * unit) < 0.1);
});

/**
 * Lit la loi donnée par une figure : un tableau ou un dessin.
 *
 * @param {string} figure Description « grid: … » ou « law: … ».
 * @return {{value: number, probability: number}[]} Loi.
 */
function readFigureLaw(figure) {
    if (figure.startsWith('law:')) {
        return readLaw(figure).items;
    }
    const [values, probabilities] = figure
        .replace('grid:', '')
        .split('|')
        .map((row) =>
            row
                .split(';')
                .slice(1)
                .map((cell) => evaluateText(cell.replace(/\$/g, ''))),
        );
    return values.map((value, index) => ({ value, probability: probabilities[index] }));
}

/** Mesure demandée par chaque exercice qui donne une loi complète. */
const MEASURES = {
    'al-esp-01': ({ mean }) => mean,
    'al-lec-03': ({ mean }) => mean,
    'al-lec-04': ({ mean }) => mean,
    'al-var-01': ({ deviation }) => deviation ** 2,
    'al-var-05': ({ deviation }) => deviation,
    'al-lec-05': ({ deviation }) => deviation ** 2,
    'al-kon-02': ({ mean, deviation }) => deviation ** 2 + mean ** 2,
    'al-kon-04': ({ deviation }) => deviation ** 2,
};

/**
 * Tire plusieurs fois un exercice à une question.
 *
 * @param {string} id Identifiant.
 * @param {function(string, number, string): void} check Reçoit l'énoncé, la réponse et la figure.
 * @return {void}
 */
function checkDraws(id, check) {
    for (let seed = 1; seed <= DRAWS; seed++) {
        const [{ text, options, figure }] = drawExercise(getExercise(id), seed).questions;
        check(text, evaluateText(options[0]), figure);
    }
}

/**
 * Vérifie que deux nombres sont égaux, aux arrondis près.
 *
 * @param {number} found Nombre recalculé.
 * @param {number} expected Réponse de l'exercice.
 * @param {string} message Énoncé.
 * @return {void}
 */
function assertClose(found, expected, message) {
    assert.ok(Math.abs(found - expected) < 1e-9, `${message} → ${found}, et non ${expected}`);
}

test('espérances et variances : recalculées à partir de la loi donnée', () => {
    for (const [id, measure] of Object.entries(MEASURES)) {
        checkDraws(id, (text, answer, figure) => {
            const items = readFigureLaw(figure);
            const total = items.reduce((sum, { probability }) => sum + probability, 0);
            assertClose(total, 1, `${id} : la somme des probabilités`);
            assertClose(measure(measureLaw(items)), answer, `${id} ${figure}`);
        });
    }
});

/**
 * Liste tous les couples de deux éléments.
 *
 * @param {Array} list Éléments.
 * @param {boolean} [isRepeated] Faux pour un tirage sans remise.
 * @return {Array[]} Couples.
 */
function listPairs(list, isRepeated = true) {
    return list.flatMap((first, rank) =>
        list
            .filter((second, other) => isRepeated || other !== rank)
            .map((second) => [first, second]),
    );
}

const DIE = [1, 2, 3, 4, 5, 6];

/**
 * Calcule la fréquence d’un événement parmi des résultats de même probabilité.
 *
 * @param {Array} results Résultats.
 * @param {function(*): boolean} isWanted Dit si un résultat convient.
 * @return {number} Fréquence.
 */
const share = (results, isWanted) => results.filter(isWanted).length / results.length;
const readNumbers = (text) => text.match(/\d+/g).map(Number);
const readTarget = (text) =>
    Number(
        text
            .match(/P\(X = (-?\d+)\)|event\(X [=≤] (\d+)\)/)
            .slice(1)
            .find(Boolean),
    );
const fillUrn = ([wins, losses]) => [...Array(wins).fill(1), ...Array(losses).fill(0)];
const addPair = ([first, second]) => first + second;

/** Probabilité, ou nombre de couples, retrouvés en listant tous les résultats. */
const ENUMERATIONS = {
    'al-not-06': (text) =>
        listPairs(DIE).filter((pair) => addPair(pair) === readTarget(text)).length,
    'al-mod-04': (text) =>
        share(listPairs(fillUrn(readNumbers(text))), (pair) => addPair(pair) === 1),
    'al-mod-05': (text) => share(listPairs(DIE), (pair) => Math.max(...pair) === readTarget(text)),
    'al-mod-06': (text) =>
        share(listPairs(fillUrn(readNumbers(text)), false), (pair) => addPair(pair) === 2),
    'al-mod-08': (text) =>
        share(listPairs(DIE), ([first, second]) => Math.abs(first - second) === readTarget(text)),
};

test('lois : tous les résultats listés un par un donnent la même probabilité', () => {
    for (const [id, count] of Object.entries(ENUMERATIONS)) {
        checkDraws(id, (text, answer) => assertClose(count(text), answer, `${id} ${text}`));
    }
});

test('problème des trois essais : une simulation exacte donne les mêmes réponses', () => {
    for (let seed = 1; seed <= DRAWS; seed++) {
        const { text, questions } = drawExercise(getExercise('al-prb-8'), seed);
        const [, top, bottom] = text.match(/\$(\d+)\/(\d+)\$/).map(Number);
        const success = top / bottom;
        const law = [success, (1 - success) * success, (1 - success) ** 2];
        const win = law[0] + law[1] + law[2] * success;
        const prize = Number(questions[4].text.match(/vaut (\d+)/)[1]);
        const mean = law[0] + 2 * law[1] + 3 * law[2];
        [law[1], law[2], mean, win, prize * win].forEach((value, index) =>
            assertClose(value, evaluateText(questions[index].options[0]), questions[index].text),
        );
    }
});
