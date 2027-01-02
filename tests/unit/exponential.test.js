/**
 * @file Exponentielle : lecture, forme des réponses, et réponses du chapitre recalculées.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getKeyRows, renderKeyLabel } from '../../src/components/keyboard-keys.js';
import { drawExercise, EXERCISES } from '../../src/content/exercises.js';
import { chooseLetters, readLetters } from '../../src/content/letters.js';
import { isTypedQuestion } from '../../src/content/questions.js';
import { checkAnswer } from '../../src/math/answer.js';
import { renderFormula, writeFormula } from '../../src/math/display.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';
import { checkLines, getWorkAnswer } from '../../src/math/work.js';

test('exp et e : lecture et affichage', () => {
    assert.ok(Math.abs(evaluateText('exp(2)') - Math.E ** 2) < 1e-12);
    assert.equal(writeFormula('e^(1x) + exp(-x)'), 'e^x + exp(-x)');
    assert.match(renderFormula('exp(x)'), /class="expr">exp<span class="par">/);
    assert.deepEqual(readLetters('xe^(2x) + exp(x) + e^x'), [
        'x',
        'e^(',
        'x',
        'exp(',
        'x',
        'e^(',
        'x',
    ]);
    assert.equal(renderKeyLabel('e^('), 'e<sup>(…)</sup>');
    assert.ok(getKeyRows('table', ['e^(', 'e']).main.flat().includes('e'));
});

test('réponses : formes demandées, et exposant sans parenthèses signalé', () => {
    const { CORRECT, WRONG, OTHER_FORM, EXPONENT, APPROXIMATE } = ANSWER_STATUS;
    const cases = [
        ['expo', 'e^8', 'e^8', CORRECT],
        ['expo', 'exp(8)', 'e^8', CORRECT],
        ['expo', 'e^3 × e^5', 'e^8', OTHER_FORM],
        ['expo', 'e^(3+5)', 'e^8', OTHER_FORM],
        ['expo', '(e^2)^4', 'e^8', OTHER_FORM],
        ['expo', '1/e^3', 'e^(-3)', CORRECT],
        ['expo', 'e^(3x+2)', 'e^(3x + 2)', CORRECT],
        ['expo', 'e^(2x+x+2)', 'e^(3x + 2)', OTHER_FORM],
        ['expo', 'e^3x+2', 'e^(3x + 2)', EXPONENT],
        ['expo', 'e^2x', 'e^(2x)', EXPONENT],
        ['expo', 'e^3x', 'e^(2x)', WRONG],
        ['expo', '(x-3)e^x', '(x - 3)e^x', CORRECT],
        ['expo', 'e^x(x-3)', '(x - 3)e^x', CORRECT],
        ['expo', 'xe^x - 3e^x', '(x - 3)e^x', OTHER_FORM],
        ['expo', '(e^x+1)^2', 'e^(2x) + 2e^x + 1', OTHER_FORM],
        ['expo', '(e^x+2)(e^x+3)', 'e^(2x) + 5e^x + 6', OTHER_FORM],
        ['expo', 'e^x(e^x+5)+6', 'e^(2x) + 5e^x + 6', OTHER_FORM],
        ['expo', 'e^(2x)+5e^x+6', 'e^(2x) + 5e^x + 6', CORRECT],
        ['expo', '(e^(3x)+e^x)/e^x', 'e^(2x) + 1', OTHER_FORM],
        ['function', '2e^2x', '2e^(2x)', EXPONENT],
        ['function', '(x+1)e^x', '(x + 1)e^x', CORRECT],
        ['number', '3e^2', '3e^2', CORRECT],
        ['number', 'e^(1+1)', 'e^2', OTHER_FORM],
        ['number', 'e × e', 'e^2', CORRECT],
        ['number', '7,39', 'e^2', APPROXIMATE],
        ['number', '3^2', '9', OTHER_FORM],
        ['line', 'y = 2ex - e', '2ex - e', CORRECT],
        ['formula', 'exp(x+y)', 'e^(x + y)', CORRECT],
        ['formula', 'e^x+y', 'e^(x + y)', EXPONENT],
        [
            'table',
            'table: -∞ ; 1 ; +∞ | - + | ↘ -e ↗',
            'table: -∞ ; 1 ; +∞ | - + | ↘ -e ↗',
            CORRECT,
        ],
    ];
    for (const [kind, given, expected, status] of cases) {
        assert.equal(checkAnswer(kind, given, expected), status, `${given} pour ${expected}`);
    }
});

test('calcul écrit : e^x est vérifié, exp n’est pas un mot', () => {
    const context = { kind: 'expo' };
    assert.deepEqual(checkLines(['e^x × e^2 = e^(x+2)', 'e^x × e^2 = e^(2x)'], context), [
        true,
        false,
    ]);
    assert.deepEqual(checkLines(['exp(2) = 7'], { kind: 'number', expected: '1' }), [false]);
    assert.equal(getWorkAnswer('number', [], 'donc exp(0) = 1'), '1');
});

/** Tirages recalculés pour chaque exercice. */
const DRAW_COUNT = 60;

/** Valeurs de x où l'on compare deux expressions. */
const VALUES = [-1.7, -0.4, 0.3, 1.2];

/**
 * Tire de nombreuses fois chaque question d'une compétence, avec les formules de son énoncé.
 *
 * @param {RegExp} pattern Identifiants voulus.
 * @return {{id: string, text: string, figure: string, expect: string, answer: string, formulas: string[]}[]}
 *     Questions.
 */
function drawAll(pattern) {
    const exercises = EXERCISES.filter(({ id, questions }) => pattern.test(id) && questions);
    assert.ok(exercises.length > 0, String(pattern));
    return exercises.flatMap((exercise) =>
        Array.from({ length: DRAW_COUNT }, (empty, seed) => drawExercise(exercise, seed))
            .flatMap(({ questions }) => questions)
            .map(({ text, figure, expect, options }) => ({
                id: exercise.id,
                text,
                figure,
                expect,
                answer: options[0],
                formulas: [...text.matchAll(/\$([^$]+)\$/g)].map(([, formula]) => formula),
            })),
    );
}

/**
 * Vérifie que deux expressions en x sont égales.
 *
 * @param {function(number): number} compute Calcul indépendant.
 * @param {{id: string, text: string, answer: string}} question Question.
 * @param {number} tolerance Écart relatif permis.
 * @return {void}
 */
function assertSame(compute, { id, text, answer }, tolerance) {
    for (const value of VALUES) {
        const [found, expected] = [compute(value), evaluateText(answer, { x: value })];
        const gap = Math.abs(found - expected);
        const message = `${id} : ${text} → ${answer}, en ${value} : ${found}`;
        assert.ok(gap <= tolerance * Math.max(1, Math.abs(expected)), message);
    }
}

test('règles de calcul : la réponse est égale à l’énoncé, qui recopié ne suffit pas', () => {
    for (const question of drawAll(/^ex-(reg-0[1-79]|tra-0[1-8])/)) {
        const [source] = question.formulas;
        assertSame((value) => evaluateText(source, { x: value }), question, 1e-9);
        const status = checkAnswer(question.expect, source, question.answer);
        assert.equal(status, ANSWER_STATUS.OTHER_FORM, `${question.id} : ${source}`);
    }
});

test('dérivées : égales à la pente, calculée avec un très petit écart', () => {
    const step = 1e-5;
    for (const question of drawAll(/^ex-der-/)) {
        const source = question.formulas[0].split(' = ')[1];
        const image = (value) => evaluateText(source, { x: value });
        const slope = (value) => (image(value + step) - image(value - step)) / (2 * step);
        assertSame(slope, question, 1e-4);
    }
});

test('équations : les solutions conviennent, et il n’y en a pas d’autre', () => {
    for (const { id, text, answer, formulas } of drawAll(/^ex-equ-0[124578]/)) {
        const [left, right] = formulas[0].split(' = ');
        const measure = (value) =>
            evaluateText(left, { x: value }) - evaluateText(right, { x: value });
        const solutions = answer.split(' ; ').map((part) => evaluateText(part));
        for (const solution of solutions) {
            const size = Math.max(1, Math.abs(evaluateText(right, { x: solution })));
            assert.ok(Math.abs(measure(solution)) < 1e-6 * size, `${id} : ${text} → ${solution}`);
        }
        const grid = Array.from({ length: 1600 }, (empty, rank) => (rank - 800) / 50 + 0.0037);
        const changes = grid.filter(
            (value, rank) => rank && measure(value) * measure(grid[rank - 1]) < 0,
        );
        assert.equal(changes.length, solutions.length, `${id} : ${text} → ${answer}`);
    }
});

test('inéquations et signes : la réponse contient les bonnes valeurs', () => {
    const grid = Array.from({ length: 400 }, (empty, rank) => (rank - 200) / 16 + 0.0037);
    for (const { id, text, answer, formulas } of drawAll(/^ex-(equ-0[69]|sig-0[49])/)) {
        const intervals = answer.split(' ∪ ').map((part) =>
            part
                .slice(1, -1)
                .split(';')
                .map((bound) => evaluateText(bound.trim())),
        );
        const isInside = (value) => intervals.some(([low, high]) => low < value && value < high);
        const [left, sign, right] = formulas[0].split(/ ([<>≤≥]) /);
        for (const value of grid) {
            const [low, high] = [left, right].map((side) => evaluateText(side, { x: value }));
            const isRight = '<≤'.includes(sign) ? low < high : low > high;
            assert.equal(isInside(value), isRight, `${id} : ${text} → ${answer}, ${value}`);
        }
    }
});

test('extremums : cherchés en essayant beaucoup de valeurs', () => {
    const grid = Array.from({ length: 24001 }, (empty, rank) => (rank - 12000) / 1000);
    /**
     * Cherche le maximum ou le minimum d'une fonction.
     *
     * @param {string} source Expression.
     * @param {number} sign 1 pour un maximum, -1 pour un minimum.
     * @return {{place: number, value: number}} Abscisse et valeur.
     */
    const findBest = (source, sign) => {
        const images = grid.map((value) => sign * evaluateText(source, { x: value }));
        const best = Math.max(...images);
        return { place: grid[images.indexOf(best)], value: sign * best };
    };
    for (const id of ['ex-etu-07', 'ex-etu-08', 'ex-etu-09']) {
        const isPlace = id === 'ex-etu-07';
        for (const { text, answer, formulas } of drawAll(new RegExp(id)).slice(0, 8)) {
            const { place, value } = findBest(formulas[0].split(' = ')[1], isPlace ? 1 : -1);
            const gap = Math.abs((isPlace ? place : value) - evaluateText(answer));
            assert.ok(gap < 2e-3, `${id} : ${text} → ${answer}`);
        }
    }
});

test('programmes : exécutés pas à pas', () => {
    for (const { answer, figure } of drawAll(/^ex-alg-09/)) {
        const limit = Number(figure.match(/y < (\d)/)[1]);
        let [height, count] = [1, 0];
        while (height < limit) {
            height += 0.5 * height;
            count += 1;
        }
        assert.equal(Number(answer), count, figure);
    }
    for (const { answer, text } of drawAll(/^ex-alg-02/)) {
        const count = Number(text.match(/1\/(\d)/)[1]);
        assert.ok(Math.abs(evaluateText(answer) - (1 + 1 / count) ** count) < 1e-9, text);
    }
});

test('les touches e^( et e sont là quand la réponse en a besoin', () => {
    const exercises = EXERCISES.filter(
        ({ chapter, questions }) => chapter === 'exponentielle' && questions,
    );
    for (const exercise of exercises) {
        const drawn = drawExercise(exercise, 4);
        for (const question of drawn.questions.filter(isTypedQuestion)) {
            const keys = Object.values(getKeyRows(question.expect, chooseLetters(question, drawn)));
            const wanted = question.options[0].replace('table', '').match(/e\^|e/g) || [];
            const missing = wanted
                .map((key) => key.replace('^', '^('))
                .filter((key) => !keys.flat(2).includes(key));
            assert.deepEqual(missing, [], exercise.id);
        }
    }
});

test('une réponse minuscule n’est ni zéro, ni une autre valeur minuscule', () => {
    for (const given of ['0', '-e^(-24)', 'e^(-26)', 'e^(-22)']) {
        for (const kind of ['expo', 'number', 'function']) {
            assert.equal(checkAnswer(kind, given, 'e^(-24)'), ANSWER_STATUS.WRONG, given);
        }
    }
    assert.equal(checkAnswer('number', '1/e^24', 'e^(-24)'), ANSWER_STATUS.CORRECT);
});
