/**
 * @file Suites : écriture et comparaison des termes, et réponses du chapitre recalculées une à une.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawExercise, getExercise } from '../../src/content/exercises.js';
import { checkAnswer } from '../../src/math/answer.js';
import { writeFormula } from '../../src/math/display.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { splitExample } from '../../src/math/example.js';
import { isFigure, renderFigure } from '../../src/math/figure.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';
import { isProse } from '../../src/math/prose.js';
import { checkLines, getWorkAnswer } from '../../src/math/work.js';

/** Tirages recalculés pour chaque exercice. */
const DRAW_COUNT = 60;

/** Rang au-delà duquel un seuil n'est plus cherché. */
const MAX_RANK = 500;

/**
 * Tire de nombreuses fois un exercice à une question.
 *
 * @param {string} id Identifiant.
 * @return {{text: string, answer: string, formulas: string[]}[]} Énoncé, réponse et formules de
 *     l'énoncé.
 */
function drawMany(id) {
    return Array.from({ length: DRAW_COUNT }, (empty, seed) => {
        const { text, options } = drawExercise(getExercise(id), seed).questions[0];
        const formulas = [...text.matchAll(/\$([^$]+)\$/g)].map(([, formula]) => formula);
        return { text, answer: options[0], formulas };
    });
}

/**
 * Vérifie que deux nombres sont égaux.
 *
 * @param {number} given Nombre calculé.
 * @param {string} answer Réponse des données.
 * @param {string} text Énoncé, pour le message.
 * @return {void}
 */
function assertClose(given, answer, text) {
    const expected = evaluateText(answer);
    assert.ok(
        Math.abs(given - expected) <= 1e-7 * Math.max(1, Math.abs(given)),
        `${text} ${answer}`,
    );
}

/**
 * Lit la valeur d'une égalité de l'énoncé, comme « u_0 = 5 ».
 *
 * @param {string[]} formulas Formules de l'énoncé.
 * @param {RegExp} left Membre de gauche.
 * @return {string} Membre de droite.
 */
function readRight(formulas, left) {
    return formulas.find((formula) => left.test(formula)).split(' = ')[1];
}

/**
 * Ajoute des termes un par un.
 *
 * @param {number} first Premier rang.
 * @param {number} last Dernier rang.
 * @param {function(number): number} compute Calcul d'un terme.
 * @return {number} Somme.
 */
function add(first, last, compute) {
    let total = 0;
    for (let rank = first; rank <= last; rank++) {
        total += compute(rank);
    }
    return total;
}

/**
 * Cherche le premier rang qui convient, en les essayant tous.
 *
 * @param {function(number): boolean} isPassed Condition.
 * @return {number} Rang.
 */
function findRank(isPassed) {
    let rank = 0;
    while (!isPassed(rank) && rank < MAX_RANK) {
        rank++;
    }
    return rank;
}

test('écriture : uₙ₊₁ se lit et s’écrit de plusieurs façons', () => {
    assert.equal(writeFormula('u_(n+1) = 2u_n + 3'), 'uₙ₊₁ = 2uₙ + 3');
    assert.equal(writeFormula(writeFormula('u_(n+1) = u_12')), 'uₙ₊₁ = u₁₂');
    for (const given of [
        '2un+3',
        '3+2×u(n)',
        'u_(n+1) = 2u_n+3',
        'un+1 = 2un+3',
        'uₙ₊₁ = 2uₙ + 3',
    ]) {
        assert.equal(checkAnswer('sequence', given, '2u_n + 3'), ANSWER_STATUS.CORRECT, given);
    }
    for (const given of ['2u_n', 'u_n + 3', '2n + 3', '2v_n + 3']) {
        assert.equal(checkAnswer('sequence', given, '2u_n + 3'), ANSWER_STATUS.WRONG, given);
    }
});

test('expressions en n : toute écriture égale convient', () => {
    for (const given of ['u_n = 5 + 3n', '3n+5', '5+3×n', '8 + 3(n-1)']) {
        assert.equal(checkAnswer('sequence', given, '5 + 3n'), ANSWER_STATUS.CORRECT, given);
    }
    assert.equal(checkAnswer('sequence', '6×3^(n-1)', '2 × 3^n'), ANSWER_STATUS.CORRECT);
    assert.equal(checkAnswer('sequence', '6^n', '2 × 3^n'), ANSWER_STATUS.WRONG);
    assert.equal(checkAnswer('number', 'u10 = 43', '43'), ANSWER_STATUS.CORRECT);
});

test('lignes de calcul : une relation entre deux suites ne se tranche pas', () => {
    const lines = [
        'u_0 = 3',
        'u_1 = u_0 + 4 = 7',
        'u_1 = u_0 + 4 = 8',
        'un = 3 + 4n',
        'u_(n+1) - u_n = 3 + 4(n+1) - (3 + 4n) = 4',
        'v_(n+1) = 3u_n - 6 = 3(u_n - 2) = 3v_n',
        '2n + 3n = 6n',
    ];
    const results = checkLines(lines, { kind: 'sequence', expected: '3 + 4n' });
    assert.deepEqual(results, [null, true, false, null, true, true, false]);
    assert.equal(getWorkAnswer('sequence', [], 'donc un = 3 + 4n'), '3 + 4n');
});

test('phrases : « un = » est un terme, « un réel » est un article', () => {
    assert.ok(!isProse('un = 3n + 2'));
    assert.ok(isProse('un réel'));
    assert.ok(isProse('il y a un terme'));
});

test('figures : nuage de points et programme', () => {
    assert.equal(renderFigure('cloud: 1 ; 2 ; 3.5').match(/<circle/g).length, 3);
    const program = 'code: n = 0 | while n < 5: | → n = n + 1,5';
    assert.ok(isFigure(program));
    assert.ok(renderFigure(program).includes('while n &lt; 5:\n    n = n + 1.5'));
});

test('termes : recalculés un par un', () => {
    for (const id of ['su-ter-01', 'su-ter-04']) {
        for (const { text, answer, formulas } of drawMany(id)) {
            const rank = Number(text.match(/Calculez \$u_(\d+)\$/)[1]);
            assertClose(evaluateText(readRight(formulas, /^u_n/), { n: rank }), answer, text);
        }
    }
    const targets = {
        'su-ter-02': [0, 2],
        'su-ter-06': [0, 3],
        'su-ter-08': [1, 0],
        'su-ter-09': [0, 2],
    };
    for (const [id, [first, last]] of Object.entries(targets)) {
        for (const { text, answer, formulas } of drawMany(id)) {
            const end = last || Number(text.match(/son (\d)e terme/)[1]);
            let term = evaluateText(readRight(formulas, /^u_[01] =/));
            for (let rank = first; rank < end; rank++) {
                term = evaluateText(readRight(formulas, /^u_\(n/), { n: rank, u_n: term });
            }
            assertClose(term, answer, text);
        }
    }
});

test('terme général : il redonne les termes calculés de proche en proche', () => {
    const steps = {
        'su-ari-02': (term, reason) => term + reason,
        'su-ari-05': (term, reason) => term + reason,
        'su-geo-02': (term, reason) => term * reason,
        'su-geo-06': (term, reason) => term * reason,
    };
    for (const [id, step] of Object.entries(steps)) {
        for (const { text, answer, formulas } of drawMany(id)) {
            const [, first, start] = text.match(/\$u_(\d) = ([^$]+)\$/);
            const reason = evaluateText(readRight(formulas, /^[qr] =/));
            let term = evaluateText(start);
            for (let rank = Number(first); rank < 9; rank++) {
                const given = evaluateText(answer, { n: rank });
                assert.ok(Math.abs(given - term) <= 1e-7 * Math.max(1, Math.abs(term)), text);
                term = step(term, reason);
            }
        }
    }
});

test('sommes : ajoutées terme à terme', () => {
    const readNumbers = (text) => text.match(/-?\d+/g).map(Number);
    const sums = {
        'su-sar-01': ([, , end]) => add(1, end, (rank) => rank),
        'su-sar-05': ([start, , end]) => add(start, end, (rank) => rank),
        'su-sar-06': ([step, , , end]) => add(1, end / step, (rank) => rank * step),
        'su-sge-01': ([, base, , , , end]) => add(0, end, (rank) => base ** rank),
        'su-sge-05': ([base, start, , , , end]) => add(start, end, (rank) => base ** rank),
    };
    for (const [id, compute] of Object.entries(sums)) {
        for (const { text, answer } of drawMany(id)) {
            assertClose(compute(readNumbers(text)), answer, text);
        }
    }
    const steps = {
        'su-sar-04': (start, reason, rank) => start + rank * reason,
        'su-sge-03': (start, reason, rank) => start * reason ** rank,
        'su-sge-06': (start, reason, rank) => start * reason ** (rank - 1),
    };
    for (const [id, compute] of Object.entries(steps)) {
        for (const { text, answer, formulas } of drawMany(id)) {
            const [, first, start] = text.match(/\$u_(\d) = ([^$]+)\$/);
            const reason = evaluateText(readRight(formulas, /^[qr] =/));
            const last = Number(text.match(/⋯ \+ u_(\d+)/)[1]);
            const total = add(Number(first), last, (rank) => compute(Number(start), reason, rank));
            assertClose(total, answer, text);
        }
    }
});

test('seuils : premier rang trouvé en essayant tous les entiers', () => {
    for (const id of ['su-seu-01', 'su-seu-02', 'su-seu-03']) {
        for (const { text, answer, formulas } of drawMany(id)) {
            const right = readRight(formulas, /^u_n =/);
            const [, sign, limit] = text.match(/\$u_n ([<>]) (\d+)\$/);
            const direction = sign === '>' ? 1 : -1;
            const rank = findRank(
                (rank) => direction * (evaluateText(right, { n: rank }) - limit) > 0,
            );
            assertClose(rank, answer, text);
        }
    }
    for (const { text, answer } of drawMany('su-seu-04')) {
        const [, rate, limit] = text.match(/de (\d+)\s% .* dépasse (\d+)/);
        const isPassed = (rank) => 1000 * (1 + rate / 100) ** rank > limit;
        assertClose(findRank(isPassed), answer, text);
    }
    for (const { text, answer, formulas } of drawMany('su-seu-05')) {
        const [first, second] = [/^u_n =/, /^v_n =/].map((left) => readRight(formulas, left));
        const isPassed = (rank) =>
            evaluateText(first, { n: rank }) > evaluateText(second, { n: rank });
        assertClose(findRank(isPassed), answer, text);
    }
});

test('exemples : une ligne par égalité, sans couper une phrase ni un point', () => {
    const cases = {
        '$u_0 = 1$, $u_1 = 2$': ['$u_0 = 1$', '$u_1 = 2$'],
        '$u_1 = 5$, puis $u_2 = 13$': ['$u_1 = 5$', 'puis $u_2 = 13$'],
        '$a = 2$ et $b = 3$': ['$a = 2$', '$b = 3$'],
        'avec $a = 2$ et $b = 3$': ['avec $a = 2$ et $b = 3$'],
        '$x = 0$ ou $x = 7$': ['$x = 0$ ou $x = 7$'],
        'points $(0 ; 1)$, $(1 ; 3)$': ['points $(0 ; 1)$, $(1 ; 3)$'],
    };
    for (const [text, lines] of Object.entries(cases)) {
        assert.deepEqual(splitExample(text), lines);
    }
});

/**
 * Ajoute les cubes d'entiers qui se suivent, un par un.
 *
 * @param {number} first Premier entier.
 * @param {number} last Dernier entier.
 * @return {number} Somme.
 */
function addCubes(first, last) {
    let sum = 0;
    for (let edge = first; edge <= last; edge += 1) {
        sum += edge ** 3;
    }
    return sum;
}

test('pile de cubes : volumes recomptés un cube à la fois', () => {
    const exercise = getExercise('su-prb-9');
    for (let seed = 0; seed < 30; seed += 1) {
        const { introduction = '', questions, ...rest } = drawExercise(exercise, seed);
        const answers = questions.map(({ options }) => Number(options[0]));
        const text = JSON.stringify([introduction, rest, questions.map((item) => item.text)]);
        const count = Number(text.match(/On empile (\d+)/)[1]);
        const removed = Number(text.match(/les (\d+) plus petits/)[1]);
        const volume = Number(text.match(/volume de (\d+)/)[1]);
        assert.equal(answers[2], addCubes(1, count));
        assert.equal(answers[3], addCubes(removed + 1, count));
        assert.equal(addCubes(1, answers[4]), volume);
    }
});
