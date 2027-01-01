/**
 * @file Tests du chapitre Probabilités : réponses recalculées par énumération des cas.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawExercise, getExercise } from '../../src/content/exercises.js';
import { checkAnswer } from '../../src/math/answer.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { readBranches, renderTree } from '../../src/math/tree.js';

const DRAW_COUNT = 60;

const DICE = [1, 2, 3, 4, 5, 6];

/**
 * Compare la réponse de nombreux tirages à un calcul indépendant.
 *
 * @param {string} id Exercice.
 * @param {function(Object, number[]): number} compute Calcul, à partir de l'exercice tiré et des
 *     nombres de l'énoncé.
 * @param {number} [rank] Rang de la question.
 * @return {void}
 */
function verify(id, compute, rank = 0) {
    for (let seed = 1; seed <= DRAW_COUNT; seed++) {
        const exercise = drawExercise(getExercise(id), seed);
        const question = exercise.questions[rank];
        const source = exercise.text || question.text;
        const numbers = (source.match(/\d+(?:,\d+)?/g) || []).map((text) =>
            Number(text.replace(',', '.')),
        );
        const figure = question.figure || exercise.figure;
        const expected = compute(figure, numbers);
        const given = evaluateText(question.options[0]);
        assert.ok(Math.abs(given - expected) < 1e-9, `${id}#${seed} : ${given} ≠ ${expected}`);
    }
}

/**
 * Liste les chemins d'un arbre, avec leur probabilité. Un poids absent se déduit des autres.
 *
 * @param {import('../../src/math/tree.js').Branch[]} branches Branches.
 * @param {string} [start] Événements déjà traversés.
 * @param {number} [probability] Probabilité du début du chemin.
 * @return {Array<{path: string, probability: number}>} Chemins.
 */
function listPaths(branches, start = '', probability = 1) {
    const known = branches.map(({ weight }) => (/\d/.test(weight) ? evaluateText(weight) : null));
    const rest = 1 - known.reduce((total, weight) => total + (weight || 0), 0);
    return branches.flatMap(({ name, isOpposite, branches: next }, index) => {
        const path = `${start}${isOpposite ? '-' : '+'}${name}`;
        const own = probability * (known[index] === null ? rest : known[index]);
        return next.length ? listPaths(next, path, own) : [{ path, probability: own }];
    });
}

/**
 * Additionne les chemins d'une figure qui contiennent tous les événements donnés.
 *
 * @param {string} figure Description « tree: … ».
 * @param {...string} events Événements, comme « +A » ou « -B ».
 * @return {number} Probabilité.
 */
function measure(figure, ...events) {
    return listPaths(readBranches(figure.replace('tree:', '')))
        .filter(({ path }) => events.every((event) => path.includes(event)))
        .reduce((total, { probability }) => total + probability, 0);
}

/**
 * Énumère toutes les suites d'épreuves de Bernoulli et additionne celles qui conviennent.
 *
 * @param {number} count Nombre d'épreuves.
 * @param {number} success Probabilité d'un succès.
 * @param {function(number): boolean} isWanted Tri selon le nombre de succès.
 * @return {number} Probabilité.
 */
function repeat(count, success, isWanted) {
    let total = 0;
    for (let code = 0; code < 2 ** count; code++) {
        const trials = Array.from({ length: count }, (empty, rank) => (code >> rank) % 2);
        const successCount = trials.filter(Boolean).length;
        const probability = trials.reduce(
            (product, isSuccess) => product * (isSuccess ? success : 1 - success),
            1,
        );
        total += isWanted(successCount) ? probability : 0;
    }
    return total;
}

/**
 * Compte les couples de deux dés qui conviennent.
 *
 * @param {function(number, number): boolean} isWanted Tri.
 * @return {number} Probabilité.
 */
function rollDice(isWanted) {
    const pairs = DICE.flatMap((first) => DICE.map((second) => [first, second]));
    return pairs.filter(([first, second]) => isWanted(first, second)).length / pairs.length;
}

test('arbres : intersections, probabilités totales et conditionnelles', () => {
    verify('pb-arb-04', (figure) => measure(figure, '+A', '+B'));
    verify('pb-arb-05', (figure) => measure(figure, '-A', '-B'));
    verify('pb-tot-01', (figure) => measure(figure, '+B'));
    verify('pb-tot-05', (figure) => measure(figure, '-B'));
    verify('pb-tot-06', (figure) => measure(figure, '+D'));
    verify('pb-lec-07', (figure) => {
        const paths = listPaths(readBranches(figure.replace('tree:', '')));
        const wanted = paths.filter(({ path }) => path.endsWith('+R'));
        return wanted.reduce((total, { probability }) => total + probability, 0);
    });
    for (const id of ['pb-inv-03', 'pb-inv-04']) {
        verify(id, (figure) => measure(figure, '+A', '+B') / measure(figure, '+B'));
    }
    verify('pb-inv-07', (figure) => measure(figure, '+A', '-B') / measure(figure, '-B'));
});

test('problèmes avec un arbre : vélos, machines et dépistage', () => {
    verify('pb-prb-1', (figure) => measure(figure, '+R'), 2);
    verify('pb-prb-1', (figure) => measure(figure, '+E', '+R') / measure(figure, '+R'), 3);
    verify('pb-prb-3', (figure) => measure(figure, '+D'), 1);
    verify('pb-prb-3', (figure) => measure(figure, '+C', '+D') / measure(figure, '+D'), 2);
    verify('pb-prb-4', (figure) => measure(figure, '+M', '+T') / measure(figure, '+T'), 2);
    verify('pb-prb-4', (figure) => measure(figure, '-T'), 4);
    verify('pb-prb-5', (figure) => 1 - measure(figure, '+V+V'), 1);
    verify('pb-prb-5', (figure) => measure(figure, '+V+R') + measure(figure, '+R+V'), 2);
});

test('épreuves répétées : toutes les suites énumérées', () => {
    const exactly = (wanted) => (count) => count === wanted;
    verify('pb-rep-06', (figure, [success]) => repeat(3, success, exactly(3)));
    verify('pb-rep-08', (figure, [, success]) => repeat(3, success, exactly(1)));
    verify('pb-rep-09', (figure, [count, success]) => repeat(count, success, exactly(0)));
    verify('pb-rep-10', (figure, [count, success]) => repeat(count, success, (wins) => wins > 0));
    verify('pb-rep-11', (figure, [, success]) => repeat(4, success, exactly(2)));
    verify('pb-rep-12', (figure, [, success]) => repeat(3, success, (wins) => wins >= 2));
    verify('pb-prb-6', (figure, [, choices]) => repeat(3, 1 / choices, exactly(1)), 3);
    verify('pb-prb-6', (figure, [, choices]) => repeat(3, 1 / choices, (wins) => wins >= 2), 4);
    verify('pb-prb-7', (figure) => repeat(4, measure(figure, '+D+'), exactly(2)), 4);
});

test('dés, cartes et urnes : cas comptés un par un', () => {
    verify('pb-rep-03', (figure, [sum]) => rollDice((first, second) => first + second === sum));
    verify('pb-rep-05', (figure, [max]) => rollDice((...dice) => Math.max(...dice) === max));
    verify('pb-con-06', (figure, [minimum]) => {
        const even = DICE.filter((value) => value % 2 === 0);
        return even.filter((value) => value >= minimum).length / even.length;
    });
    verify('pb-arb-09', (figure, [red, blue]) => {
        const balls = Array.from({ length: red + blue }, (empty, rank) => rank < red);
        const pairs = balls.flatMap((first, rank) =>
            balls.filter((second, other) => other !== rank).map((second) => first && second),
        );
        return pairs.filter(Boolean).length / pairs.length;
    });
});

test('arbre : branches lues, sommes égales à 1, erreurs signalées', () => {
    const [first, second] = readBranches('A* (1/3) [B 0,8 ; ~B ?] ; ~A 2/3');
    assert.deepEqual([first.name, first.weight, first.isMarked], ['A', '1/3', true]);
    assert.equal(first.branches[1].isOpposite, true);
    assert.equal(second.branches.length, 0);
    assert.match(renderTree('tree: A 0,3 ; ~A 0,7'), /aria-label="Arbre : A 0,3, non A 0,7"/);
    assert.throws(() => readBranches('A 0,3 [B ; ~B'), /mal écrite/);
});

test('réponses tapées : pourcentages et notations des probabilités', () => {
    const cases = [
        ['number', '15 %', '0,15', ANSWER_STATUS.CORRECT],
        ['number', '15', '0,15', ANSWER_STATUS.WRONG],
        ['formula', 'PA(B) × P(A)', 'P(A) × P_A(B)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(B ∩ A)/P(A)', 'P(A ∩ B)/P(A)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(A ∪ B)/P(A)', 'P(A ∩ B)/P(A)', ANSWER_STATUS.WRONG],
        ['formula', 'P(AUB)', 'P(A ∪ B)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(non A U B)', 'P(~A ∪ B)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(A U B)', 'P(A ∩ B)', ANSWER_STATUS.WRONG],
        ['interval', ']-∞;2]U[3;+∞[', ']-∞ ; 2] ∪ [3 ; +∞[', ANSWER_STATUS.CORRECT],
        ['formula', 'P(A inter B)/P(A)', 'P(A ∩ B)/P(A)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(non AinterB)', 'P(~A ∩ B)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(A inter B)', 'P(A ∪ B)', ANSWER_STATUS.WRONG],
        ['formula', '1 - p(A)', '1 - P(A)', ANSWER_STATUS.CORRECT],
        ['formula', 'P(B ∩ non A)', 'P(~A ∩ B)', ANSWER_STATUS.CORRECT],
        ['formula', '1 - (1-p)^n', '1 - (1 - p)^n', ANSWER_STATUS.CORRECT],
        ['formula', '1 - p^n', '1 - (1 - p)^n', ANSWER_STATUS.WRONG],
    ];
    for (const [kind, given, expected, status] of cases) {
        assert.equal(checkAnswer(kind, given, expected), status, given);
    }
});
