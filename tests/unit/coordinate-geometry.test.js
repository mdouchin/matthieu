/**
 * @file Géométrie repérée : équations et points tapés, et réponses vérifiées par substitution.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { drawExercise, getExercise } from '../../src/content/exercises.js';
import { chooseLetters } from '../../src/content/letters.js';
import { isRightAnswer } from '../../src/learning/scoring.js';
import { checkAnswer } from '../../src/math/answer.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';
import { findStepName, getWorkAnswer } from '../../src/math/work.js';

const DRAWS = 25;

const LINE = '2x - 3y + 5 = 0';
const CIRCLE = '(x - 3)^2 + (y + 2)^2 = 25';
const POINT = '(3 ; -2)';

/**
 * Vérifie le résultat de plusieurs réponses.
 *
 * @param {string} kind Sorte de réponse.
 * @param {string} expected Réponse attendue.
 * @param {Object<string, string[]>} answers Réponses, rangées par résultat (voir ANSWER_STATUS).
 * @return {void}
 */
function checkAll(kind, expected, answers) {
    for (const [status, list] of Object.entries(answers)) {
        for (const given of list) {
            assert.equal(checkAnswer(kind, given, expected), ANSWER_STATUS[status], given);
        }
    }
}

test('équation de droite : acceptée à un facteur près, à condition d’être réduite', () => {
    checkAll('equation', LINE, {
        CORRECT: [
            LINE,
            '-4x + 6y - 10 = 0',
            '2x - 3y = -5',
            'y = 2/3 x + 5/3',
            '(d) : 3y = 2x + 5',
        ],
        OTHER_FORM: ['2(x - 2) - 3(y - 3) = 0', '2x - 4 - 3y + 9 = 0', 'y = (2x + 5)/3'],
        WRONG: ['2x + 3y + 5 = 0', '-3x + 2y + 5 = 0', '2x - 3y = 0', '0 = 0', 'x = 1'],
        UNREADABLE: ['2x - 3y + 5', '2x = 3y = 5', ''],
    });
});

test('équation de cercle : développée ou non', () => {
    checkAll('equation', CIRCLE, {
        CORRECT: [CIRCLE, 'x² + y² - 6x + 4y - 12 = 0', '(x-3)²+(y+2)² = 5²'],
        WRONG: ['(x - 3)² + (y + 2)² = 5', '(x + 3)² + (y - 2)² = 25', 'x² + y² = 25'],
    });
});

test('coordonnées : dans l’ordre, avec ou sans nom', () => {
    checkAll('point', POINT, {
        CORRECT: [
            POINT,
            '3 ; -2',
            'H(3 ; -2)',
            'x = 3 et y = -2',
            '(6/2) ; (-4/2)',
            '((9/3) ; -2)',
        ],
        WRONG: ['(-2 ; 3)', '(3 ; 2)'],
        UNREADABLE: ['3', '(3 ; -2 ; 1)', '3,2', ''],
    });
});

test('calcul ligne à ligne : l’équation entière, ou les deux coordonnées, sont la réponse', () => {
    const sentence = 'donc la droite a pour équation 2x - 3y + 5 = 0.';
    assert.equal(getWorkAnswer('equation', ['c = 5'], sentence), LINE);
    assert.equal(getWorkAnswer('point', ['x = 1 + 2 = 3', 'y = -2'], ''), '3 ; -2');
    assert.equal(getWorkAnswer('point', ['x = 3'], 'Donc H(3 ; -2).'), 'H(3 ; -2)');
    assert.equal(findStepName('c = 5', '', 'equation'), 'c', 'c est une étape');
});

test('clavier : y est proposé, mais pas les lettres du mot « vec »', () => {
    const exercise = drawExercise(getExercise('gr-equ-01'), 3);
    const letters = chooseLetters(exercise.questions[0], exercise);
    assert.ok(letters.includes('y') && letters.includes('c'), letters.join());
    assert.ok(!letters.some((letter) => ['v', 'e', 'n'].includes(letter)), letters.join());
});

test('devoir : une équation juste mais pas réduite compte, faute de pouvoir la reprendre', () => {
    const question = { expect: 'equation', options: [LINE] };
    assert.ok(isRightAnswer(question, '2(x - 2) - 3(y - 3) = 0'));
    assert.ok(!isRightAnswer(question, '2(x - 2) + 3(y - 3) = 0'));
});

/**
 * Lit les points, ou les vecteurs, donnés par leurs coordonnées.
 *
 * @param {string} text Énoncé.
 * @param {string} name Nom : « A », « Ω » ou « vec(n) ».
 * @return {number[]} Coordonnées.
 */
function readPair(text, name) {
    const start = text.indexOf(`${name}(`);
    assert.ok(start >= 0, `${name} dans ${text}`);
    const [, left, top] = text.slice(start + name.length).match(/^\((\S+) ; ([^$]+)\)/);
    return [left, top].map((part) => evaluateText(part));
}

/**
 * Mesure si un point vérifie une équation : 0 s'il est sur la courbe.
 *
 * @param {string} equation Équation.
 * @param {number[]} point Coordonnées.
 * @return {number} Différence des deux membres.
 */
function measure(equation, [abscissa, ordinate]) {
    const [left, right] = equation
        .split('=')
        .map((member) => evaluateText(member, { x: abscissa, y: ordinate }));
    return left - right;
}

/**
 * Vérifie que des points sont sur une courbe.
 *
 * @param {string} equation Équation.
 * @param {number[][]} points Points.
 * @return {void}
 */
function checkCurve(equation, points) {
    for (const point of points) {
        assert.ok(Math.abs(measure(equation, point)) < 1e-9, `${equation} en ${point}`);
    }
}

const add = ([x1, y1], [x2, y2], factor = 1) => [x1 + factor * x2, y1 + factor * y2];
const turn = ([left, top]) => [-top, left];
const middle = (first, second) => add(first, second).map((value) => value / 2);
const listEquations = (text) =>
    [...text.matchAll(/\$([^$=]+=[^$=]+)\$/g)].map(([, equation]) => equation);

/**
 * Mesure un vecteur normal : ce que gagne l'équation quand x, puis y, augmente de 1.
 *
 * @param {string} equation Équation.
 * @return {number[]} Vecteur.
 */
const findNormal = (equation) => {
    const start = measure(equation, [0, 0]);
    return [measure(equation, [1, 0]) - start, measure(equation, [0, 1]) - start];
};

/**
 * Liste huit points d'un cercle.
 *
 * @param {number[]} center Centre.
 * @param {number} radius Rayon.
 * @return {number[][]} Points.
 */
const listCirclePoints = ([left, top], radius) =>
    [...Array(8).keys()].map((rank) => [
        left + radius * Math.cos(rank),
        top + radius * Math.sin(rank),
    ]);

/** Deux points que doit avoir la droite demandée, trouvés sans son équation. */
const LINES = {
    'gr-equ-01': (text) => [readPair(text, 'A'), turn(readPair(text, 'vec(n)'))],
    'gr-equ-02': (text) => [[0, 0], turn(readPair(text, 'vec(n)'))],
    'gr-equ-04': (text) => [readPair(text, 'A'), readPair(text, 'vec(u)')],
    'gr-equ-05': (text) => [readPair(text, 'A'), add(readPair(text, 'B'), readPair(text, 'A'), -1)],
    'gr-equ-06': (text) => [
        readPair(text, 'A'),
        turn(add(readPair(text, 'C'), readPair(text, 'B'), -1)),
    ],
    'gr-equ-07': (text) => [
        middle(readPair(text, 'A'), readPair(text, 'B')),
        turn(add(readPair(text, 'B'), readPair(text, 'A'), -1)),
    ],
    'gr-equ-08': (text) => [
        readPair(text, 'A'),
        add(middle(readPair(text, 'B'), readPair(text, 'C')), readPair(text, 'A'), -1),
    ],
    'gr-pos-02': (text) => [readPair(text, 'A'), turn(findNormal(listEquations(text)[0]))],
    'gr-pos-04': (text) => [readPair(text, 'A'), findNormal(listEquations(text)[0])],
    'gr-tan-05': (text) => [
        readPair(text, 'A'),
        turn(add(readPair(text, 'A'), readPair(text, 'Ω'), -1)),
    ],
    'gr-tan-06': (text) => [readPair(text, 'A'), turn(readPair(text, 'A'))],
};

/** Centre et rayon du cercle demandé. */
const CIRCLES = {
    'gr-cer-01': (text) => [readPair(text, 'Ω'), Number(text.match(/rayon (?:\$)?(\d+)/)[1])],
    'gr-cer-04': (text) => {
        const center = readPair(text, 'Ω');
        return [center, Math.hypot(...add(readPair(text, 'A'), center, -1))];
    },
    'gr-tan-04': (text) => {
        const [first, second] = [readPair(text, 'A'), readPair(text, 'B')];
        return [middle(first, second), Math.hypot(...add(second, first, -1)) / 2];
    },
};

/**
 * Tire plusieurs fois un exercice à une question.
 *
 * @param {string} id Identifiant.
 * @param {function(string, string): void} check Vérification, à partir de l'énoncé et de la réponse.
 * @return {void}
 */
function checkDraws(id, check) {
    for (let seed = 1; seed <= DRAWS; seed++) {
        const [{ text, options }] = drawExercise(getExercise(id), seed).questions;
        check(text, options[0]);
    }
}

test('droites : deux points trouvés avec l’énoncé vérifient l’équation attendue', () => {
    for (const [id, locate] of Object.entries(LINES)) {
        checkDraws(id, (text, answer) => {
            const [start, direction] = locate(text);
            checkCurve(answer, [start, add(start, direction)]);
            assert.ok(Math.hypot(...findNormal(answer)) > 0, id);
        });
    }
});

test('cercles : huit points vérifient l’équation attendue', () => {
    for (const [id, locate] of Object.entries(CIRCLES)) {
        checkDraws(id, (text, answer) => checkCurve(answer, listCirclePoints(...locate(text))));
    }
});

test('centre et rayon : le cercle trouvé vérifie l’équation de l’énoncé', () => {
    for (const id of ['gr-rec-04', 'gr-rec-06', 'gr-rec-08']) {
        checkDraws(id, (text, answer) => {
            const [equation] = listEquations(text);
            // le centre est le minimum : la différence entre deux points opposés y est nulle
            const scale = (measure(equation, [1, 0]) + measure(equation, [-1, 0])) / 2;
            const level = measure(equation, [0, 0]);
            const center = [
                [1, 0],
                [0, 1],
            ].map(([right, up]) => {
                const change = measure(equation, [right, up]) - measure(equation, [-right, -up]);
                return -change / 4 / (scale - level);
            });
            checkCurve(equation, listCirclePoints(center, evaluateText(answer)));
        });
    }
});

test('intersections : le point attendu vérifie les deux équations', () => {
    for (const id of ['gr-sec-02', 'gr-sec-03', 'gr-sec-04', 'gr-sec-05']) {
        checkDraws(id, (text, answer) => {
            const equations = listEquations(text);
            assert.equal(equations.length, 2, text);
            equations.forEach((equation) => checkCurve(equation, [readPair(`I${answer}`, 'I')]));
        });
    }
});

test('projetés et symétriques : sur la droite, et à angle droit', () => {
    for (const id of ['gr-prj-04', 'gr-prj-05', 'gr-prj-09']) {
        checkDraws(id, (text, answer) => {
            const [equation] = listEquations(text);
            const [start, end] = [readPair(text, 'A'), readPair(`H${answer}`, 'H')];
            const [left, top] = add(end, start, -1);
            const normal = findNormal(equation);
            checkCurve(equation, [id === 'gr-prj-09' ? middle(start, end) : end]);
            assert.ok(Math.abs(left * normal[1] - top * normal[0]) < 1e-9, text);
        });
    }
});

test('distances : la formule |ax + by + c| / √(a² + b²) donne la même réponse', () => {
    for (const [id, name] of [
        ['gr-prj-07', 'A'],
        ['gr-tan-07', 'Ω'],
    ]) {
        checkDraws(id, (text, answer) => {
            const [equation] = listEquations(text);
            const distance =
                Math.abs(measure(equation, readPair(text, name))) /
                Math.hypot(...findNormal(equation));
            assert.ok(Math.abs(distance - evaluateText(answer)) < 1e-9, text);
        });
    }
});

test('problème du miroir : le trajet passe par le miroir et a la longueur annoncée', () => {
    for (let seed = 1; seed <= DRAWS; seed++) {
        const { text, questions } = drawExercise(getExercise('gr-prb-8'), seed);
        const [mirror] = listEquations(text);
        const [start, end] = ['A', 'B'].map((name) => readPair(text, name));
        const touch = readPair(`I${questions[3].options[0]}`, 'I');
        checkCurve(mirror, [touch]);
        const length = Math.hypot(...add(touch, start, -1)) + Math.hypot(...add(end, touch, -1));
        assert.ok(Math.abs(length - evaluateText(questions[4].options[0])) < 1e-9, text);
        assert.ok(measure(mirror, start) * measure(mirror, end) > 0, 'même côté du miroir');
    }
});
