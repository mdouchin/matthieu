/**
 * @file Logique et ensembles : notations, diagrammes, et réponses recalculées à part, en essayant
 *     tous les cas.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { drawExercise, getExercise } from '../../src/content/exercises.js';
import { chooseLetters } from '../../src/content/letters.js';
import { checkAnswer } from '../../src/math/answer.js';
import { renderFormula, writeFormula } from '../../src/math/display.js';
import { renderFigure } from '../../src/math/figure.js';
import { getWorkAnswer } from '../../src/math/work.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';

const DRAWS = 25;

/** Nombres essayés pour x et pour m : de -60 à 260, de 0,5 en 0,5. */
const TRIALS = Array.from({ length: 641 }, (empty, index) => index / 2 - 60);

/** Entiers essayés, de 0 à 200. */
const INTEGERS = Array.from({ length: 201 }, (empty, index) => index);

/**
 * Tire une question plusieurs fois, et relève les nombres de son énoncé.
 *
 * @param {string} id Exercice.
 * @param {number} [rank] Rang de la question, dans un problème.
 * @return {{text: string, numbers: number[], answer: string, figure: string}[]} Tirages.
 */
function drawAll(id, rank = 0) {
    return Array.from({ length: DRAWS }, (empty, seed) => {
        const { questions, text: statement = '' } = drawExercise(getExercise(id), seed);
        const { text, options, figure = '' } = questions[rank];
        const source = (rank ? statement : statement + text).replace(/x\^2|n\^2/g, 'carré');
        const numbers = (source.match(/-?\d+/g) || []).map(Number);
        return { text, numbers, answer: options[0], figure };
    });
}

/**
 * Vérifie une réponse numérique avec un calcul fait à part.
 *
 * @param {string} id Exercice.
 * @param {function(number[], string): number} compute Calcul, à partir des nombres de l'énoncé.
 * @return {void}
 */
function checkNumbers(id, compute) {
    for (const { text, numbers, answer } of drawAll(id)) {
        assert.equal(Number(answer), compute(numbers, text), `${id} : ${text}`);
    }
}

/**
 * Dit si un nombre est dans une réunion d'intervalles.
 *
 * @param {string} text Par exemple « ]-∞ ; 2] ∪ [5 ; +∞[ ».
 * @param {number} value Nombre.
 * @return {boolean} Vrai s'il y est.
 */
function isInside(text, value) {
    return text.split('∪').some((part) => {
        const [, open, start, end, close] = part.trim().match(/^([[\]])(\S+) ; (\S+)([[\]])$/);
        const [low, high] = [start, end].map((bound) => Number(bound.replace('∞', 'Infinity')));
        return (
            (open === '[' ? value >= low : value > low) &&
            (close === ']' ? value <= high : value < high)
        );
    });
}

/**
 * Vérifie un ensemble de valeurs de m, en essayant chacune.
 *
 * @param {{text: string, numbers: number[], answer: string}[]} draws Tirages.
 * @param {function(number, number[], string): boolean} isGood Dit si une valeur convient.
 * @return {void}
 */
function checkIntervals(draws, isGood) {
    for (const { text, numbers, answer } of draws) {
        for (const value of TRIALS) {
            const message = `${text} : m = ${value}, et non ${answer}`;
            assert.equal(isInside(answer, value), isGood(value, numbers, text), message);
        }
    }
}

/**
 * Liste toutes les parties d'un ensemble.
 *
 * @param {number} size Nombre d'éléments, de 1 à size.
 * @return {number[][]} Parties.
 */
function listSubsets(size) {
    return Array.from({ length: 2 ** size }, (empty, code) =>
        INTEGERS.slice(1, size + 1).filter((value) => Math.floor(code / 2 ** (value - 1)) % 2),
    );
}

test('notations : appartenance, inclusion, cardinal et ensembles de nombres', () => {
    const formulas = {
        'A = \\{1 ; 3\\}': 'A = {1 ; 3}',
        'Card(A ∪ B) = Card(A) + Card(B) - Card(A ∩ B)':
            'Card(A ∪ B) = Card(A) + Card(B) - Card(A ∩ B)',
        'ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ': 'ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ',
        'A ⊄ B': 'A ⊄ B',
        'Card(E ∖ A)': 'Card(E ∖ A)',
        '(2 ; 3) ∈ A × B': '(2 ; 3) ∈ A × B',
        '(dy)/(dx)': '(dy)/(dx)',
    };
    for (const [source, expected] of Object.entries(formulas)) {
        assert.equal(writeFormula(source).replace(/\u2009/g, ' '), expected);
    }
    assert.match(renderFormula('E ∖ A'), / \\ /, '« privé de » s’affiche avec une barre');
});

test('réponses : « Card(A) = 12 » et « {1 ; 3} » se tapent comme on les écrit', () => {
    assert.equal(checkAnswer('number', 'Card(A ∪ B) = 12', '12'), ANSWER_STATUS.CORRECT);
    assert.equal(checkAnswer('number', 'Card(A) = 11', '12'), ANSWER_STATUS.WRONG);
    assert.equal(checkAnswer('elements', '{3 ; 1}', '1 ; 3'), ANSWER_STATUS.CORRECT);
    assert.equal(checkAnswer('elements', '3', '1 ; 3'), ANSWER_STATUS.WRONG);
    assert.equal(getWorkAnswer('elements', [], 'A = {1 ; 3}'), '{1 ; 3}');
    assert.equal(getWorkAnswer('elements', [], 'A ∩ B = {1 ; 3}'), '{1 ; 3}');
    assert.equal(getWorkAnswer('elements', [], '1 ; 3'), '1 ; 3');
});

test('clavier : les lettres de « Card » ne sont pas proposées', () => {
    const exercise = drawExercise(getExercise('lo-dia-03'), 1);
    const letters = chooseLetters(exercise.questions[0], exercise);
    assert.ok(!letters.includes('r') && !letters.includes('d'), letters.join());
});

test('diagrammes : les parties à trou ne colorient pas ce qui est couvert deux fois', () => {
    for (const kind of ['not', 'minus', 'either', 'neither', 'notboth']) {
        assert.match(renderFigure(`sets: ${kind}`), /class="part" fill-rule="evenodd"/, kind);
    }
    assert.doesNotMatch(renderFigure('sets: union'), /evenodd/);
});

test('dénombrer : les réponses sont celles que l’on trouve en comptant', () => {
    const count = (isGood) => INTEGERS.slice(1).filter(isGood).length;
    const countPairs = (size, isGood) =>
        INTEGERS.slice(1, size + 1).flatMap((left) =>
            INTEGERS.slice(1, size + 1).filter((right) => isGood(left, right)),
        ).length;
    checkNumbers('lo-ens-02', ([start, end]) => count((whole) => whole >= start && whole <= end));
    checkNumbers('lo-ens-07', ([limit]) => 2 * count((whole) => whole * whole <= limit) + 1);
    checkNumbers('lo-ens-09', ([factor, , end]) =>
        count((whole) => whole % factor === 0 && whole <= end),
    );
    checkNumbers('lo-inc-04', ([size]) => listSubsets(size).length);
    checkNumbers(
        'lo-inc-08',
        ([, , size]) => listSubsets(size).filter((subset) => subset.includes(1)).length,
    );
    checkNumbers(
        'lo-inc-09',
        ([, other, , , size]) =>
            listSubsets(size).filter((subset) => subset.includes(1) && subset.includes(other))
                .length,
    );
    checkNumbers('lo-ope-08', ([, end]) =>
        count((whole) => whole <= end && (whole % 2 === 0 || whole % 3 === 0)),
    );
    checkNumbers('lo-con-09', ([, end]) =>
        count((whole) => whole <= end && whole % 2 === 0 && whole % 3 !== 0),
    );
    checkNumbers('lo-cou-05', ([size]) => countPairs(size, (left, right) => left < right));
    checkNumbers('lo-cou-07', ([, , size]) => countPairs(size, (left, right) => left < right));
    checkNumbers('lo-cou-08', ([sum]) => INTEGERS.filter((left) => sum - left >= 0).length);
});

test('restes des carrés : ceux que l’on trouve en divisant', () => {
    checkNumbers('lo-cop-07', ([divisor, , rest]) => {
        const rests = INTEGERS.map((factor) => (divisor * factor + rest) ** 2 % divisor);
        assert.equal(new Set(rests).size, 1);
        return rests[0];
    });
});

test('tiroirs : une personne de moins ne suffit pas', () => {
    for (const { text, numbers, answer } of drawAll('lo-rai-07')) {
        const places = text.includes('semaine') ? 7 : 12;
        const largest = (people) => Math.ceil(people / places); // en répartissant au mieux
        assert.equal(largest(Number(answer)), numbers[0], text);
        assert.equal(largest(Number(answer) - 1), numbers[0] - 1, text);
    }
});

test('valeurs de m : chacune est essayée', () => {
    const every = TRIALS.every.bind(TRIALS);
    checkIntervals(
        drawAll('lo-inc-07'),
        (param, [length, start, end]) => param >= start && param + length <= end,
    );
    checkIntervals(drawAll('lo-qua-07'), (param, [constant], text) =>
        text.includes('pour tout')
            ? every((real) => real * real + constant >= param)
            : TRIALS.some((real) => real * real + constant <= param),
    );
    checkIntervals(drawAll('lo-imp-06'), (param, [bound], text) =>
        text.includes('≥')
            ? every((real) => real < bound || real >= param)
            : every((real) => real > bound || real <= param),
    );
    checkIntervals(drawAll('lo-imp-07'), (param, [start, end]) =>
        every((real) => real < start || real > end || real * real <= param),
    );
    checkIntervals(drawAll('lo-nec-07'), (param, [start, end]) =>
        every((real) => real < start || real > end || real > param),
    );
    checkIntervals(drawAll('lo-nec-08'), (param, [square]) =>
        every((real) => real < param || real * real >= square),
    );
    checkIntervals(
        drawAll('lo-nec-09'),
        (param, [constant, limit]) =>
            param > 0 && every((real) => Math.abs(real) > param || real * real + constant <= limit),
    );
});

test('intervalle qui glisse : inclusion et intersection, pour chaque m', () => {
    const isIncluded = (param, [length, start, end]) => param >= start && param + length <= end;
    const isApart = (param, [length, start, end]) => param + length < start || param > end;
    checkIntervals(drawAll('lo-prb-8', 0), isIncluded);
    checkIntervals(drawAll('lo-prb-8', 1), isApart);
    checkIntervals(drawAll('lo-prb-8', 2), (param, numbers) => !isApart(param, numbers));
});

/**
 * Vérifie des propositions, en les jugeant à part.
 *
 * @param {string} id Exercice.
 * @param {function(number[], string): boolean} judge Dit si la proposition est vraie.
 * @return {void}
 */
function checkTruth(id, judge) {
    for (const { text, numbers, answer } of drawAll(id)) {
        assert.equal(answer, judge(numbers, text) ? 'vraie' : 'fausse', text);
    }
}

test('vrai ou faux : la réponse est celle que l’on trouve en essayant', () => {
    checkTruth('lo-con-01', ([whole], text) => {
        const facts = [whole % 2 === 0, whole % 3 === 0];
        return text.includes('*et*') ? facts.every(Boolean) : facts.some(Boolean);
    });
    checkTruth('lo-qua-03', ([square]) => INTEGERS.some((whole) => whole * whole === square));
    checkTruth('lo-imp-02', ([bound, limit], text) =>
        TRIALS.every((real) =>
            text.includes('>') ? real <= bound || real > limit : real >= bound || real < limit,
        ),
    );
    checkTruth('lo-cop-09', (numbers, text) => {
        const [square, root] = [Math.max(...numbers), Math.min(...numbers)];
        return text.includes('si $x^2')
            ? TRIALS.every((real) => real * real === square || real !== root)
            : TRIALS.every((real) => real === root || real * real !== square);
    });
});

/**
 * Classe une condition, en essayant des valeurs.
 *
 * @param {number[]} values Valeurs essayées.
 * @param {function(number): boolean} hasCondition Dit si la condition est remplie.
 * @param {function(number): boolean} hasGoal Dit si le but est atteint.
 * @return {string} Réponse attendue.
 */
function classify(values, hasCondition, hasGoal) {
    const isEnough = values.every((value) => !hasCondition(value) || hasGoal(value));
    const isNeeded = values.every((value) => !hasGoal(value) || hasCondition(value));
    if (isEnough) {
        return isNeeded ? 'nécessaire et suffisante' : 'suffisante, mais pas nécessaire';
    }
    return isNeeded ? 'nécessaire, mais pas suffisante' : 'ni nécessaire, ni suffisante';
}

test('nécessaire, suffisant : classés en essayant toutes les valeurs', () => {
    for (const { text, numbers, answer } of drawAll('lo-nec-03')) {
        const [goal, condition] = numbers;
        const found = classify(
            TRIALS,
            (real) => real > condition,
            (real) => real > goal,
        );
        assert.equal(answer, found, text);
    }
    for (const { text, numbers, answer } of drawAll('lo-nec-04')) {
        const [goal, condition] = numbers;
        const found = classify(
            INTEGERS,
            (whole) => whole % condition === 0,
            (whole) => whole % goal === 0,
        );
        assert.equal(answer, found, text);
    }
    for (const { text, numbers, answer } of drawAll('lo-nec-05')) {
        const [square, start, end] = numbers;
        const found = classify(
            TRIALS,
            (real) => real >= start && real <= end,
            (real) => real * real <= square,
        );
        assert.equal(answer, found, text);
    }
});

test('ensembles donnés en extension : réunion, intersection et différence', () => {
    const readSets = (text) =>
        [...text.matchAll(/\\\{([^}]*)\\\}/g)].map(([, list]) => list.split(';').map(Number));
    const write = (values) => values.sort((first, second) => first - second).join(' ; ');
    for (const { text, answer } of drawAll('lo-ope-01')) {
        const [left, right] = readSets(text);
        assert.equal(answer, write(left.filter((value) => right.includes(value))), text);
    }
    for (const { text, answer } of drawAll('lo-ope-02')) {
        const [left, right] = readSets(text);
        assert.equal(answer, write([...new Set([...left, ...right])]), text);
    }
});

test('ile des menteurs : un seul cas ne contredit personne', () => {
    const cases = [true, false].flatMap((first) => [true, false].map((second) => [first, second]));
    const possible = cases.filter(
        ([first, second]) => first === !second && second === (first === second),
    );
    assert.deepEqual(possible, [[true, false]]);
});

test('courbe déplacée : f(x − m) passe par le point décalé de m', () => {
    for (const { text, numbers, answer } of drawAll('sd-exp-07')) {
        const [left, top, shift] = [numbers[0], numbers[1], text.match(/f\(x ([-+]) (\d+)\)/)];
        const move = shift[1] === '-' ? Number(shift[2]) : -Number(shift[2]);
        assert.equal(answer, `$(${left + move} ; ${top})$`, text);
    }
});
