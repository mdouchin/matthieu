/**
 * @file Tests du moteur de maths : lecture, écriture, correction et tirages.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRandom } from '../../src/core/random.js';
import { isRightAnswer } from '../../src/learning/scoring.js';
import { checkAnswer } from '../../src/math/answer.js';
import { renderFormula, writeFormula } from '../../src/math/display.js';
import { renderText } from '../../src/math/rich-text.js';
import { evaluateText, isTrue } from '../../src/math/evaluate.js';
import { readCurves } from '../../src/math/curve.js';
import { renderFigure } from '../../src/math/figure.js';
import { formatNumber, formatQuadraticRoot, formatRoot } from '../../src/math/numbers.js';
import { createTable, readTable, writeTable } from '../../src/math/table.js';
import { drawTemplate, fillTemplate, TemplateError } from '../../src/math/template.js';
import { FormulaError } from '../../src/math/tokenizer.js';

/**
 * Vérifie des corrections.
 *
 * @param {string} kind Sorte de réponse.
 * @param {string} expected Réponse attendue.
 * @param {Object<string, string[]>} answersByStatus Réponses données, par résultat voulu.
 * @return {void}
 */
function assertAnswers(kind, expected, answersByStatus) {
    for (const [status, answers] of Object.entries(answersByStatus)) {
        for (const answer of answers) {
            assert.equal(checkAnswer(kind, answer, expected), status, `${kind} : « ${answer} »`);
        }
    }
}

test('écriture : pas de 1x, pas de + −3, pas de 0', () => {
    const cases = {
        '1x^2 + -3x + 0': 'x² - 3x',
        '-1(x - -3)(x - 2)': '-(x + 3)(x - 2)',
        '2(x - 0)(x + 1)': '2x(x + 1)',
        '(-5)^2 - 4 × 1 × -3': '(-5)² - 4 × 1 × (-3)',
        '0x^2 + 0': '0',
        '(x + (7/2))^2 - (1/4)': '(x + 7/2)² - 1/4',
        '(1/2)x^2': '(1/2)x²',
        '(3/2)^2': '(3/2)²',
        '(√2)^2': '(√2)²',
        'S(-1 ; 2)': 'S(-1 ; 2)',
        ']-∞ ; 2] ∪ [3 ; +∞[': ']-∞ ; 2] ∪ [3 ; +∞[',
    };
    for (const [source, expected] of Object.entries(cases)) {
        assert.equal(writeFormula(source).replace(/\u2009/g, ' '), expected);
    }
});

test('l’écriture simplifiée garde la même valeur', () => {
    const random = createRandom(3);
    const pick = () => Math.floor(random() * 11) - 5;
    for (let count = 0; count < 200; count++) {
        const source = `${pick()}(x - ${pick()})(x + ${pick()}) + ${pick()}x^2 - ${pick()} × ${pick()}`;
        const values = { x: 1.7 };
        const difference =
            evaluateText(source, values) - evaluateText(writeFormula(source), values);
        assert.ok(Math.abs(difference) < 1e-9, source);
    }
});

test('affichage : quotient, racine, et texte pour les lecteurs d’écran', () => {
    const html = renderFormula('x = (1 + √5)/2');
    assert.match(html, /class="frac"/);
    assert.match(html, /class="root"/);
    assert.match(html, /class="sr">x = \(1 \+ √5\)\/2</);
    assert.equal(renderText('un *mot* simple'), 'un <b>mot</b> simple');
});

test('une saisie ne peut pas injecter de HTML', () => {
    for (const text of ['1 < 2', '<img src=x onerror=alert(1)>']) {
        assert.doesNotMatch(renderFormula(text), /<(?!\/?(?:span|i|sup|sub)\b)/);
    }
    assert.throws(() => renderFormula('<a href="x">'), FormulaError);
});

test('nombres exacts', () => {
    assert.deepEqual([3, -0.75, 1 / 3, 0].map(formatNumber), ['3', '-(3/4)', '(1/3)', '0']);
    assert.deepEqual([12, 25, 7, 72].map(formatRoot), ['2√3', '5', '√7', '6√2']);
    assert.equal(formatQuadraticRoot(1, 1, 5, 2), '(1 + √5)/2');
    assert.equal(formatQuadraticRoot(4, -1, 8, 2), '2 - √2');
    assert.equal(formatQuadraticRoot(-3, 1, 25, 4), '(1/2)');
});

test('racines d’un trinôme : écriture exacte égale à la valeur calculée', () => {
    for (let radicand = 1; radicand <= 60; radicand++) {
        for (const [part, sign, bottom] of [
            [3, 1, 2],
            [-4, -1, 4],
            [0, 1, -2],
            [6, -1, -4],
        ]) {
            const value = (part + sign * Math.sqrt(radicand)) / bottom;
            const text = formatQuadraticRoot(part, sign, radicand, bottom);
            assert.ok(Math.abs(evaluateText(text) - value) < 1e-9, text);
        }
    }
});

test('réponse : nombre', () => {
    assertAnswers('number', '1/2', {
        correct: ['0,5', '0.5', '2/4', 'x = 1/2', ' 1/2 '],
        wrong: ['2', '-1/2'],
        unreadable: ['1/', 'abc', '1//2'],
    });
    assertAnswers('number', '864', { correct: ['864'], otherForm: ['24 × 36', '(30-6)(30+6)'] });
    assertAnswers('number', '7 + 2√6', { correct: ['2√6+7'], otherForm: ['(√6+1)²'] });
    assertAnswers('number', '2 + 2√3', { correct: ['2(1+√3)', '(4+4√3)/2'] });
    assertAnswers('number', '1/3', { approximate: ['0,33'], wrong: ['0,3'] });
    assertAnswers('number', '√2', { correct: ['sqrt(2)', '√2'], approximate: ['1,41'] });
});

test('réponse : ensemble de solutions', () => {
    assertAnswers('set', '2 ; 3', {
        correct: ['3;2', 'x=2 ou x=3', '{2;3}', 'S = {2 ; 3}', 'x1 = 2 et x2 = 3'],
        wrong: ['2', '2;3;4', '∅'],
    });
    assertAnswers('set', '∅', { correct: ['∅', 'aucune', 'pas de solution'], wrong: ['0'] });
    assertAnswers('set', '(1 - √5)/2 ; (1 + √5)/2', { approximate: ['1,62 ; -0,62'] });
});

test('réponse : intervalles', () => {
    assertAnswers('interval', ']-∞ ; 2] ∪ [3 ; +∞[', {
        correct: [']-inf;2]U[3;+inf[', '[3;+∞[ ∪ ]-∞;2]'],
        wrong: [']-∞;2[ ∪ ]3;+∞[', '[2;3]', ']-∞ ; +∞['],
        unreadable: ['(2;3)', ']-∞ ; 2'],
    });
    assertAnswers('interval', ']1 ; +∞[', { wrong: [']2 ; +∞[', ']-∞ ; 1['] });
    assertAnswers('interval', 'ℝ', { correct: ['R', ']-∞ ; +∞['], wrong: ['∅'] });
});

test('réponse : la forme demandée est contrôlée, sans compter d’erreur', () => {
    assertAnswers('factored', '2(x - 1)(x - 3)', {
        correct: ['2(x-3)(x-1)', '(2x-2)(x-3)'],
        otherForm: ['2x²-8x+6', '2(x²-4x+3)', '2x(x-4)+6'],
        wrong: ['(x-1)(x-3)', '2(x+1)(x+3)'],
    });
    assertAnswers('expanded', 'x^2 - 5x + 6', {
        correct: ['6-5x+x²', 'x*x-5x+6'],
        otherForm: ['(x-2)(x-3)', 'x²-2x-3x+6'],
    });
    assertAnswers('expanded', 'x^2 + 6x + 9', {
        correct: ['x²+6x+9', '9+6x+x²', 'x²+x*6+9'],
        otherForm: ['(x+3)²', '(x+3)^2', '(-x-3)²', 'x²+2*x*3+9', 'x²+6x+3²', 'x(x+6)+9'],
    });
    assertAnswers('expanded', '-3/2x^2 + √2x', { correct: ['-(3/2)x²+√2x', '-3x²/2+x√2'] });
    assertAnswers('canonical', '2(x - 1)^2 + 6', {
        correct: ['2(x-1)²+6', '6+2(x-1)^2'],
        otherForm: ['2x²-4x+8', '2((x-1)²+3)'],
        wrong: ['2(x+1)²+6'],
    });
});

test('devoir : un calcul non terminé est accepté, une forme non développée ne l’est pas', () => {
    assert.ok(isRightAnswer({ expect: 'number', options: ['0,15'] }, '0,3 × 0,5'));
    assert.ok(!isRightAnswer({ expect: 'expanded', options: ['x^2 + 6x + 9'] }, '(x+3)^2'));
});

test('tirage : la même graine donne les mêmes nombres, et les conditions sont tenues', () => {
    const template = { draw: 'a = -3..3 ; r = 1 | 5', let: 'b = 2*a', where: 'a ≠ 0 ; b < r' };
    for (let seed = 0; seed < 50; seed++) {
        const draw = () => drawTemplate(template, createRandom(seed), (values) => values);
        const values = draw();
        assert.deepEqual(draw(), values);
        assert.ok(values.a !== 0 && values.b === 2 * values.a && values.b < values.r);
    }
    const impossible = { draw: 'a = 1..2', where: 'a > 5' };
    assert.throws(() => drawTemplate(impossible, createRandom(1), () => true), TemplateError);
});

test('énoncé : calculs, conditions et accolades', () => {
    const values = { a: -2, b: 3 };
    assert.equal(fillTemplate('{a*b} et {b/a}', values), '-6 et -(3/2)');
    assert.equal(fillTemplate('{if: a > 0 | haut | bas {b}}', values), 'bas 3');
    assert.equal(fillTemplate('\\{{b}\\} {root: 12} {dec: b/4}', values), '\\{3\\} 2√3 0,75');
    assert.ok(isTrue('-3 < a ≤ -2', values));
});

test('figure : fenêtre, points et courbes', () => {
    const text = 'curve: x^2 - 1 & 2x | x: -3..3 | y: -2..4 | points: (1 ; 0) (-1 ; 0)';
    const figure = readCurves(text);
    assert.deepEqual(
        [figure.x, figure.y],
        [
            [-3, 3],
            [-2, 4],
        ],
    );
    assert.deepEqual(figure.points, [
        [1, 0],
        [-1, 0],
    ]);
    assert.equal(renderFigure(text).match(/class="curve/g).length, 2);
});

test('tableau de variations : lecture, affichage et correction', () => {
    const expected = 'table: 0 ; 2 ; 4 | 24 ↗ 32 ↘ 24';
    const check = (text) => checkAnswer('table', text, expected);
    assert.equal(writeTable(readTable(expected)), expected);
    assert.equal(renderFigure(expected).match(/<svg/g).length, 2);
    assert.equal(check('table: 0 ; 4/2 ; 4 | 24 ↗ 32 ↘ 24'), 'correct');
    assert.equal(check('table: 0 ; 2 ; 4 | 24 ↘ 32 ↗ 24'), 'wrong');
    assert.equal(check('table: 0 ; 4 | 24 ↗ 24'), 'wrong');
    assert.equal(check('table: 0 ; 2 ; 4 | 24 ↗ 32 ? 24'), 'unreadable');
    assert.equal(check('table: 0 ; 2 ; 4 | 24 ↗ ↘ 24'), 'unreadable');
    const infinite = 'table: -∞ ; 1 ; +∞ | ↘ -3 ↗';
    assert.equal(checkAnswer('table', infinite, infinite), 'correct');
    assert.equal(checkAnswer('table', 'table: 0 ; 1 ; 5 | 1 ↘ -3 ↗ 2', infinite), 'wrong');
});

test('tableau avec le signe de la dérivée et une valeur interdite', () => {
    const expected = 'table: 0 ; 2 ; +∞ | - + | ↘ 4 ↗';
    const check = (text) => checkAnswer('table', text, expected);
    assert.equal(writeTable(readTable(expected)), expected);
    assert.match(renderFigure(expected), /<em><\/em>/);
    assert.equal(check(expected), 'correct');
    assert.equal(check('table: 0 ; 2 ; +∞ | + + | ↘ 4 ↗'), 'wrong');
    assert.equal(check('table: 0 ; 2 ; +∞ | - ? | ↘ 4 ↗'), 'unreadable');
    assert.equal(check('table: 0 ; 2 ; +∞ | - + | 0 ↘ 4 ↗'), 'wrong');
    assert.equal(check('table: 0 ; 2 ; +∞ | - + | ↘ ↗'), 'unreadable');
    assert.deepEqual(createTable(3, true).signs, ['?', '?']);
});

test('une borne finie à la place de l’infini est une erreur', () => {
    assert.equal(checkAnswer('interval', ']1 ; 2]', ']-∞ ; 2]'), 'wrong');
});

test('plan : zones et noms, élément inconnu refusé', () => {
    const plan = 'plan: 4 2 | shape: 0,0 4,0 4,2 0,2 | zone: 0,0 1/2,0 0,1 | label: 0,0 nw A';
    assert.match(renderFigure(plan), /class="zone".*>A<\/text>/s);
    assert.throws(() => renderFigure('plan: 4 2 | rond: 1,1'));
});

test('fonctions et droites : toute écriture d’une dérivée, équation réduite d’une tangente', () => {
    assert.equal(checkAnswer('function', "f'(x) = √x/(2x)", '1/(2√x)'), 'correct');
    assert.equal(checkAnswer('function', '2x', '1/(2√x)'), 'wrong');
    assert.equal(checkAnswer('function', '-1/(3(3 + h))', '-1/(9 + 3h)'), 'correct');
    assert.equal(checkAnswer('line', 'y = 6x - 9', '6x - 9'), 'correct');
    assert.equal(checkAnswer('line', 'y = 9 + 6(x - 3)', '6x - 9'), 'otherForm');
    assert.equal(writeFormula("(uv)' = u'v + uv'"), "(uv)' = u'v + uv'");
    assert.equal(writeFormula('x^(n-1)'), 'x^(n - 1)');
});

test('condition rarement remplie : un tirage est toujours trouvé', () => {
    const template = { draw: 'a = 1..40 ; b = 1..40', where: 'a = 7 ; b = 9' };
    for (let seed = 1; seed <= 5; seed++) {
        const values = drawTemplate(template, createRandom(seed), (drawn) => drawn);
        assert.deepEqual(values, { a: 7, b: 9 });
    }
});

test('signe prime : écrit à part, hors de l’italique, une seule fois', () => {
    for (const text of ["f'(x)", "(uv)'", "u'v", "vec(u')"]) {
        const html = renderFormula(text);
        assert.equal(html.match(/<span class="prime">′<\/span>/g).length, 1, text);
        assert.doesNotMatch(html, /<i>[^<]*′/, text);
    }
});
