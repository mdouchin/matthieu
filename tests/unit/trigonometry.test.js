/**
 * @file Trigonométrie : lecture de cos et sin, angles, cercle, et réponses du chapitre recalculées.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getKeyRows } from '../../src/components/keyboard-keys.js';
import { drawExercise, EXERCISES } from '../../src/content/exercises.js';
import { chooseLetters } from '../../src/content/letters.js';
import { isTypedQuestion } from '../../src/content/questions.js';
import { checkAnswer } from '../../src/math/answer.js';
import { renderFormula, writeFormula } from '../../src/math/display.js';
import { areEqual, evaluateText, isTrue } from '../../src/math/evaluate.js';
import { renderFigure } from '../../src/math/figure.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';
import { fillTemplate } from '../../src/math/template.js';
import { placeReal } from '../../src/math/winding.js';
import { checkLines, getWorkAnswer } from '../../src/math/work.js';

test('cos et sin : lecture, affichage droit, carré avant l’angle', () => {
    const close = (text, value) =>
        assert.ok(Math.abs(evaluateText(text, { x: 1.2 }) - value) < 1e-12, text);
    close('cos(π/3)', 0.5);
    close('2sin(pi/6)', 1);
    close('cos(2pi/3)', -0.5);
    close('cos²(x) + sin^2(x)', 1);
    close('cos x sin x', Math.cos(1.2) * Math.sin(1.2));
    assert.equal(writeFormula('cos(x)^2 + 1sin(x)'), 'cos²(x) + sin(x)');
    assert.match(renderFormula('cos^2(x)'), /cos<sup>2<\/sup><span class="par">/);
    assert.match(renderFormula('sin(π/3)'), /sin<span class="par tall">/);
    const long = renderFormula('4sin(π - x) + 2sin(-x) + 4cos^2(π/2 - x)');
    assert.equal(long.match(/class="expr">(?:cos|sin)/g).length, 3, 'un angle ne se coupe pas');
    assert.throws(() => evaluateText('cos π/3'), /il manque/);
});

test('angles et valeurs exactes dans un énoncé', () => {
    const cases = [
        ['{pi: 2/3}', '2π/3'],
        ['{pi: -1/4}', '-π/4'],
        ['{pi: 1}', 'π'],
        ['{pi: 0}', '0'],
        ['{pi: -5}', '-5π'],
        ['{cos: 3/4}', '-√2/2'],
        ['{sin: -1/3}', '-√3/2'],
        ['{cos: 1/2}', '0'],
        ['{sin: a/6}', '1/2'],
    ];
    for (const [text, expected] of cases) {
        assert.equal(fillTemplate(text, { a: 5 }), expected, text);
    }
    assert.throws(() => fillTemplate('{cos: 1/5}', {}), /non remarquable/);
});

test('réponses : la valeur exacte, jamais l’énoncé recopié', () => {
    const { CORRECT, WRONG, NOT_COMPUTED, OTHER_FORM, APPROXIMATE, UNREADABLE } = ANSWER_STATUS;
    const cases = [
        ['number', '-√3/2', '-√3/2', CORRECT],
        ['number', 'racine(3)/2', '√3/2', CORRECT],
        ['number', 'cos(π/6)', '√3/2', NOT_COMPUTED],
        ['number', 'cos(π/3)', '√3/2', WRONG],
        ['number', '0,866', '√3/2', APPROXIMATE],
        ['number', '2pi/3', '2π/3', CORRECT],
        ['number', '2/3π', '2π/3', CORRECT],
        ['number', '8π/3 - 2π', '2π/3', OTHER_FORM],
        ['number', 'cos π/3', '1/2', UNREADABLE],
        ['set', 'x = -pi/3 ou x = pi/3', '-π/3 ; π/3', CORRECT],
        ['interval', '[0 ; pi/3] U [5pi/3 ; 2pi[', '[0 ; π/3] ∪ [5π/3 ; 2π[', CORRECT],
        ['trigo', '-cos x', '-cos(x)', CORRECT],
        ['trigo', 'cos(π - x)', '-cos(x)', OTHER_FORM],
        ['trigo', 'cos(x)', '-cos(x)', WRONG],
        ['trigo', 'cos²(x) + sin²(x)', '1', OTHER_FORM],
        ['trigo', '1 + 2cos(x)sin(x)', '1 + 2sin(x)cos(x)', CORRECT],
    ];
    for (const [kind, given, expected, status] of cases) {
        assert.equal(checkAnswer(kind, given, expected), status, given);
    }
});

test('calcul écrit : le n de sin n’est pas une inconnue, « cos » suivi d’un mot est un mot', () => {
    const number = { kind: 'number', expected: '√3/2' };
    assert.deepEqual(checkLines(['sin(π/3) = √3/2', 'sin(π/3) = 1/2', 'cos(x) = 1/2'], number), [
        true,
        false,
        null,
    ]);
    assert.deepEqual(checkLines(['cos(-x) = cos(x)', 'sin(-x) = sin(x)'], { kind: 'trigo' }), [
        true,
        false,
    ]);
    assert.equal(getWorkAnswer('number', [], 'sin x = -4/5'), '-4/5');
    assert.equal(getWorkAnswer('number', [], 'le cos est négatif donc cos(x) = -4/5'), '-4/5');
    assert.equal(getWorkAnswer('number', [], 'cos π/3'), 'cos π/3');
});

test('cercle : points, droites, arcs, option inconnue refusée', () => {
    const html = renderFigure('circle: M 2π/3 ; -π/4 | parts: 12 | zone: 0 ; π/3 | x: -1/2 | drop');
    assert.match(html, /aria-label="Cercle trigonométrique : M, −π\/4"/);
    assert.match(html, /<circle cx="96" cy="39.3" r="4.5"\/>/);
    assert.equal(html.match(/class="cosine"/g).length, 2);
    assert.throws(() => renderFigure('circle: M 0 | couleur: rouge'), /option inconnue/);
});

test('courbe graduée en multiples de π', () => {
    const html = renderFigure('curve: sin(x) | x: -2..4 | y: -2..2 | unit: π/2 | numbers');
    for (const label of ['−π/2', 'π/2', 'π', '3π/2']) {
        assert.ok(html.includes(`>${label}</text>`), label);
    }
});

/** Tirages recalculés pour chaque exercice. */
const DRAW_COUNT = 60;

/** Points essayés sur un tour, pour résoudre une équation sans la théorie : 720, tous les demi-degrés. */
const STEP_COUNT = 720;

/** Questions à réponse tapée du chapitre, avec l'exercice dont elles viennent. */
const TYPED_QUESTIONS = EXERCISES.filter(
    ({ chapter, questions }) => chapter === 'trigonometrie' && questions,
).flatMap((exercise) =>
    Array.from({ length: DRAW_COUNT }, (empty, seed) => drawExercise(exercise, seed))
        .flatMap(({ questions }) => questions)
        .filter(isTypedQuestion)
        .map((question) => ({ ...question, id: exercise.id, exercise })),
);

/**
 * Recalcule la réponse d'un exercice, pour tous ses tirages.
 *
 * @param {string} id Identifiant.
 * @param {function(string[], string): (number|number[])} compute Donne la réponse, à partir des
 *     formules de l'énoncé et de son texte.
 * @return {void}
 */
function verify(id, compute) {
    const questions = TYPED_QUESTIONS.filter((question) => question.id === id);
    assert.ok(questions.length > 0, id);
    for (const { text, options } of questions) {
        const formulas = [...text.matchAll(/\$([^$]+)\$/g)].map(([, formula]) => formula);
        const expected = options[0].split(' ; ').map((part) => evaluateText(part));
        const values = [compute(formulas, text)].flat();
        assert.equal(values.length, expected.length, `${id} : ${text} → ${options[0]}`);
        values.forEach((value, index) => {
            const isClose = Math.abs(value - expected[index]) < 1e-9;
            assert.ok(isClose, `${id} : ${text} → ${options[0]}, calculé ${values}`);
        });
    }
}

/**
 * Ramène un réel dans un tour.
 *
 * @param {number} value Réel.
 * @param {number} start Début du tour. Un réel égal au début passe à la fin du tour si `isOpen`.
 * @param {boolean} [isOpen] Vrai si l'intervalle exclut son début, comme ]-π ; π].
 * @return {number} Réel du même point.
 */
function reduce(value, start, isOpen = false) {
    const turn = 2 * Math.PI;
    const shift = (((value - start) % turn) + turn) % turn;
    const isAtStart = shift < 1e-9 || turn - shift < 1e-9;
    if (isAtStart) {
        return isOpen ? start + turn : start;
    }
    return start + shift;
}

/**
 * Cherche les solutions d'une équation ou d'une inéquation, en essayant tous les demi-degrés.
 *
 * @param {string} relation Par exemple « 2cos(x) + 1 = 0 ».
 * @param {string} place Intervalle, par exemple « ]-π ; π] ».
 * @return {number[]} Solutions.
 */
function searchCircle(relation, place) {
    const [start, end] = place
        .slice(1, -1)
        .split(';')
        .map((bound) => evaluateText(bound));
    const count = Math.round(((end - start) * STEP_COUNT) / (2 * Math.PI));
    const candidates = Array.from(
        { length: count + 1 },
        (empty, index) => start + ((end - start) * index) / count,
    );
    return candidates.filter((value, index) => {
        const isOut = (index === 0 && place[0] === ']') || (index === count && place.endsWith('['));
        return !isOut && isTrue(relation, { x: value });
    });
}

test('conversions et arcs : recalculés', () => {
    const readCount = (text) => Number(text.match(/\d+/)[0]);
    verify('tr-rad-01', (formulas, text) => (readCount(text) * Math.PI) / 180);
    verify('tr-rad-02', ([angle]) => (evaluateText(angle) * 180) / Math.PI);
    verify('tr-rad-03', ([angle], text) => readCount(text) * evaluateText(angle));
    verify('tr-rad-06', (formulas, text) => {
        const [radius, minutes] = text.match(/\d+/g).map(Number);
        return 2 * Math.PI * radius * (minutes / 60);
    });
    verify(
        'tr-rad-07',
        ([length], text) => evaluateText(length) / ((readCount(text) * Math.PI) / 180),
    );
    verify('tr-rad-09', ([angle], text) => readCount(text) * (2 + evaluateText(angle)));
});

test('roue : « plusieurs tours » est vrai, et la réponse les compte tous', () => {
    const exercise = EXERCISES.find(({ id }) => id === 'tr-rad-08');
    for (let seed = 1; seed <= 40; seed++) {
        const [{ text, options }] = drawExercise(exercise, seed).questions;
        const [radius, distance] = text.match(/\d+/g).map(Number);
        const angle = evaluateText(options[0]);
        assert.ok(areEqual((angle * radius) / 100, distance), text);
        assert.ok(angle > 4 * Math.PI, `${text} : moins de deux tours`);
    }
});

test('réels d’un même point : ramenés dans l’intervalle demandé', () => {
    for (const id of ['tr-mes-02', 'tr-mes-04']) {
        verify(id, (formulas) => reduce(evaluateText(formulas[1]), -Math.PI, true));
    }
    verify('tr-mes-03', (formulas) => reduce(evaluateText(formulas[1]), 0));
    verify('tr-mes-07', (formulas, text) => {
        const [period, time] = text.match(/\d+(?= minutes)/g).map(Number);
        return reduce((2 * Math.PI * time) / period, -Math.PI, true);
    });
    verify('tr-mes-09', ([place, angle]) =>
        reduce(evaluateText(angle), evaluateText(place.slice(1).split(';')[0])),
    );
});

test('valeurs de cos et de sin : recalculées', () => {
    const ids = ['tr-cer-11', 'tr-val-01', 'tr-val-04', 'tr-val-05', 'tr-val-06'];
    for (const id of [...ids, 'tr-ass-01', 'tr-ass-04', 'tr-ass-05', 'tr-ass-10']) {
        verify(id, ([formula]) => evaluateText(formula));
    }
    verify('tr-ass-09', (formulas) => evaluateText(formulas[1]));
});

/**
 * Passe d'un cosinus connu à l'autre coordonnée, ou l'inverse, avec l'angle aigu de la calculatrice.
 *
 * @param {string} known Par exemple « cos(x) = 3/5 ».
 * @param {string} wanted Fonction cherchée : cos ou sin.
 * @return {number} Valeur, au signe près.
 */
function deduce(known, wanted) {
    const [, name, value] = known.match(/^(cos|sin)\(x\) = (.+)$/);
    return Math[wanted](Math[`a${name}`](evaluateText(value)));
}

test('relation et simplifications : vraies pour plusieurs valeurs de x', () => {
    const simplified = [
        'tr-ass-02',
        'tr-ass-06',
        'tr-ass-07',
        'tr-rel-02',
        'tr-rel-06',
        'tr-rel-07',
    ];
    for (const { id, text, options } of TYPED_QUESTIONS.filter((item) =>
        simplified.includes(item.id),
    )) {
        const source = text
            .match(/\$([^$]+)\$/)[1]
            .split(' = ')
            .pop();
        for (const value of [-2.3, 0.7, 4.1]) {
            const gap = evaluateText(source, { x: value }) - evaluateText(options[0], { x: value });
            assert.ok(Math.abs(gap) < 1e-9, `${id} : ${text} → ${options[0]}`);
        }
    }
    verify('tr-rel-01', ([known, wanted]) => deduce(known, wanted.slice(0, 3)) ** 2);
    verify('tr-rel-03', (formulas) => deduce(formulas[3], formulas[4].slice(0, 3)));
    verify('tr-rel-04', (formulas) => {
        const [low, high] = [formulas[1], formulas[2]].map((bound) => evaluateText(bound));
        const middle = (low + high) / 2;
        const wanted = formulas[4].slice(0, 3);
        return deduce(formulas[3], wanted) * Math.sign(Math[wanted](middle));
    });
});

test('équations et inéquations : solutions cherchées tous les demi-degrés', () => {
    for (const id of ['tr-equ-01', 'tr-equ-02', 'tr-equ-04', 'tr-equ-07', 'tr-equ-08']) {
        verify(id, ([relation, place]) => searchCircle(relation, place));
    }
    verify('tr-cou-02', ([relation, place]) => searchCircle(relation, place));
    for (const id of ['tr-equ-05', 'tr-equ-06']) {
        for (const { text, options } of TYPED_QUESTIONS.filter((question) => question.id === id)) {
            const [relation, place] = [...text.matchAll(/\$([^$]+)\$/g)].map(
                ([, formula]) => formula,
            );
            const found = searchCircle(relation, place);
            const inAnswer = searchCircle('0 = 0', place).filter((value) =>
                options[0].split(' ∪ ').some((part) => {
                    const [low, high] = part
                        .slice(1, -1)
                        .split(';')
                        .map((bound) => evaluateText(bound));
                    return (
                        isTrue(part[0] === '[' ? 'a ≤ x' : 'a < x', { a: low, x: value }) &&
                        isTrue(part.endsWith(']') ? 'x ≤ b' : 'x < b', { b: high, x: value })
                    );
                }),
            );
            assert.deepEqual(found, inAnswer, `${id} : ${text} → ${options[0]}`);
        }
    }
});

/**
 * Construit des polygones comme Archimède, et donne leur côté.
 *
 * @param {number} count Nombre de côtés.
 * @return {number} Longueur du côté, dans un cercle de rayon 1, mesurée entre deux sommets.
 */
function measureSide(count) {
    const angle = (2 * Math.PI) / count;
    return Math.hypot(1 - Math.cos(angle), Math.sin(angle));
}

test('Archimède : côtés mesurés, et programme exécuté', () => {
    const counts = { hexagone: 6, carré: 4, triangle: 3 };
    const findCount = (text) => counts[text.match(/hexagone|carré|triangle/)[0]];
    verify('tr-alg-02', (formulas, text) => {
        const count = Number(text.match(/\d+/)[0]);
        return (count * Number(measureSide(count).toFixed(4))) / 2;
    });
    verify('tr-alg-05', (formulas, text) => measureSide(2 * findCount(text)));
    verify('tr-alg-09', (formulas, text) => {
        const count = findCount(text);
        const half = measureSide(count) / 2;
        return (count * half) / Math.sqrt(1 - half ** 2);
    });
    for (const { figure, options } of TYPED_QUESTIONS.filter(({ id }) => id === 'tr-alg-07')) {
        const limit = Number(figure.match(/ecart > ([\d,]+)/)[1].replace(',', '.'));
        let [count, side, gap] = [6, 1, 1];
        while (gap > limit) {
            side = Math.sqrt(2 - Math.sqrt(4 - side ** 2));
            count *= 2;
            gap = (count * side) / Math.sqrt(4 - side ** 2) - (count * side) / 2;
        }
        assert.equal(Number(options[0]), count, figure);
    }
});

test('période : la plus petite qui redonne la même valeur partout', () => {
    verify('tr-fon-04', ([formula]) => {
        const isPeriod = (period) =>
            [0.3, 1.1, 2.9].every((value) =>
                areEqual(
                    evaluateText(formula, { x: value + period }),
                    evaluateText(formula, { x: value }),
                ),
            );
        return Array.from({ length: 480 }, (empty, rank) => ((rank + 1) * Math.PI) / 60).find(
            isPeriod,
        );
    });
});

test('recopier une formule de l’énoncé ne suffit jamais', () => {
    for (const { id, text, expect, options } of TYPED_QUESTIONS) {
        for (const [, formula] of text.matchAll(/\$([^$]*(?:cos|sin)[^$]*)\$/g)) {
            const copied = formula.split(' = ').pop();
            const isGiven = !/cos|sin/.test(copied); // une valeur donnée peut être la réponse
            const status = isGiven ? '' : checkAnswer(expect, copied, options[0]);
            assert.notEqual(status, ANSWER_STATUS.CORRECT, `${id} : ${copied}`);
        }
    }
});

test('les touches π, cos( et sin( sont là quand la réponse en a besoin', () => {
    for (const { id, options, expect, exercise, ...question } of TYPED_QUESTIONS) {
        const letters = chooseLetters({ ...question, expect }, exercise);
        const keys = Object.values(getKeyRows(expect, letters)).flat(2);
        for (const key of ['π', 'cos(', 'sin(']) {
            const isNeeded = options[0].includes(key.replace('(', ''));
            assert.ok(!isNeeded || keys.includes(key), `${id} : ${key}`);
        }
    }
});

test('droite enroulée : rien ne s’étire, et le réel x arrive à l’angle x', () => {
    const start = placeReal(2, 0);
    assert.deepEqual(start, [1, 2], 'encore droite');
    const end = placeReal(2, 3);
    assert.ok(Math.hypot(end[0] - Math.cos(2), end[1] - Math.sin(2)) < 1e-9);
    const [left, top] = placeReal(3, 1.5);
    const contact = [Math.cos(1.5), Math.sin(1.5)];
    assert.ok(Math.abs(Math.hypot(left - contact[0], top - contact[1]) - 1.5) < 1e-9);
    assert.ok(Math.abs((left - contact[0]) * contact[0] + (top - contact[1]) * contact[1]) < 1e-9);
});
