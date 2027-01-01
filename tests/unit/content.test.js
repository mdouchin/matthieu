/**
 * @file Tests du contenu : exercices, fiches et familles.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { READY_CHAPTERS } from '../../src/content/chapters.js';
import {
    createReference,
    drawExercise,
    EXERCISES,
    getExercise,
    isLong,
} from '../../src/content/exercises.js';
import { getFamily, NEUTRAL_FAMILY } from '../../src/content/families.js';
import { getSheetExercises, sheetContains, SHEETS } from '../../src/content/sheets.js';
import { SKILL_NAMES } from '../../src/content/skills.js';
import { LEVELS } from '../../src/core/constants.js';
import { checkExercise } from '../../src/learning/content-check.js';
import { evaluateText } from '../../src/math/evaluate.js';

/** Tirages vérifiés par un calcul indépendant. */
const DRAW_COUNT = 60;

/**
 * Tire de nombreuses fois un exercice à une question.
 *
 * @param {string} id Identifiant.
 * @return {import('../../src/content/questions.js').Question[]} Questions.
 */
function drawMany(id) {
    return Array.from({ length: DRAW_COUNT }, (empty, seed) => {
        return drawExercise(getExercise(id), seed).questions[0];
    });
}

test('contrôle du contenu : un exercice fautif est signalé', () => {
    const question = {
        question: 'Combien font $2 + 3$ ?',
        expect: 'number',
        answer: '5',
        wrong: ['6', '1'],
        solution: '$2 + 3 = 5$',
        hint: 'Ajoutez.',
    };
    const check = (changes, exercise = {}) =>
        checkExercise({
            id: 'essai',
            type: 'question',
            skill: 'sd-equ',
            sheet: 'delta',
            questions: [{ ...question, ...changes }],
            ...exercise,
        }).join();
    assert.equal(check({}), '');
    assert.match(check({ solution: '$2 + 3 = 6$' }), /égalité fausse/);
    assert.match(check({ answer: '5 +' }), /essai : ./);
    assert.notEqual(check({ wrong: ['5', '1'] }), '', 'deux bonnes réponses');
    assert.match(check({ expect: 'inconnu' }), /inconnue/);
    assert.match(check({ question: 'Combien ? undefined' }), /mal rempli/);
    assert.match(check({}, { sheet: 'inconnue' }), /fiche inconnue/);
    assert.match(check({}, { skill: 'inconnue' }), /compétence inconnue/);
});

test('équations : les solutions annulent la différence des deux membres', () => {
    const ids = ['sd-rac-02', 'sd-rac-03', 'sd-rac-04', 'sd-rac-08', 'sd-equ-04', 'sd-equ-05'];
    const products = ['01', '02', '03', '05', '06', '07', '08', '09', '11', '12'].map(
        (rank) => `sd-nul-${rank}`,
    );
    for (const id of [...ids, ...products, 'sd-equ-07', 'sd-equ-08', 'sd-equ-10']) {
        for (const { text, options } of drawMany(id)) {
            const [left, right] = text.match(/\$([^$]+)\$/)[1].split('=');
            for (const root of options[0].split(' ; ')) {
                const value = { x: evaluateText(root) };
                const gap = evaluateText(left, value) - evaluateText(right, value);
                assert.ok(Math.abs(gap) < 1e-9, `${id} : ${text} → ${root}`);
            }
        }
    }
});

test('identités remarquables : les deux membres sont égaux pour tout x', () => {
    for (const rank of ['02', '03', '04', '06', '07', '08', '09', '12', '13']) {
        for (const { text, options } of drawMany(`sd-ide-${rank}`)) {
            const [, source] = text.match(/\$([^$]+)\$/);
            for (const value of [-2.3, 0.7, 4.1]) {
                const gap =
                    evaluateText(source, { x: value }) - evaluateText(options[0], { x: value });
                assert.ok(Math.abs(gap) < 1e-8, `${rank} : ${text} → ${options[0]}`);
            }
        }
    }
});

test('transformations : la réponse est égale à l’énoncé pour tout x', () => {
    const ids = ['sd-for-02', 'sd-for-04', 'sd-can-03', 'sd-can-05', 'sd-can-06', 'sd-fac-01'];
    const others = ['02', '03', '04', '05', '06', '07', '08'].map((rank) => `sd-fac-${rank}`);
    for (const id of [...ids, ...others]) {
        for (const { text, options } of drawMany(id)) {
            const source = text.match(/\$f\(x\) = ([^$]+)\$/)[1];
            for (const value of [-2.3, 0.7, 4.1]) {
                const gap =
                    evaluateText(source, { x: value }) - evaluateText(options[0], { x: value });
                assert.ok(Math.abs(gap) < 1e-8, `${id} : ${text} → ${options[0]}`);
            }
        }
    }
});

test('dérivées : égales à la pente de la fonction, calculée avec un très petit écart', () => {
    const step = 1e-5;
    const exercises = EXERCISES.filter(
        ({ skill, questions }) => /^de-(fon|som|pro|quo)$/.test(skill) && questions,
    );
    let checkCount = 0;
    for (const { id } of exercises) {
        for (const { text, expect, options } of drawMany(id)) {
            const [, source] = text.match(/\$f\(x\) = ([^$]+)\$/) || [];
            if (expect !== 'function' || !source) {
                continue;
            }
            for (const value of [0.37, 1.62, 4.3]) {
                const compute = (abscissa) => evaluateText(source, { x: abscissa });
                const slope = (compute(value + step) - compute(value - step)) / (2 * step);
                const gap = Math.abs(evaluateText(options[0], { x: value }) - slope);
                assert.ok(gap <= 1e-3 * Math.max(1, Math.abs(slope)), `${id} : ${text}`);
                checkCount++;
            }
        }
    }
    assert.ok(checkCount > 3000, `${checkCount} contrôles`);
});

test('repère d’un exercice : il redonne les mêmes nombres', () => {
    for (const exercise of EXERCISES) {
        const reference = createReference(exercise);
        assert.deepEqual(getExercise(reference), getExercise(reference));
        assert.equal(getExercise(reference).ref, reference);
    }
    assert.equal(getExercise('inconnu#3'), undefined);
});

test('chaque question varie d’un tirage à l’autre, sauf celles de cours', () => {
    const isCourse = ({ questions }) => questions.every(({ expect }) => expect === 'choice');
    const fixed = EXERCISES.filter(
        (exercise) => exercise.type !== 'proof' && !exercise.draw && !isCourse(exercise),
    );
    assert.ok(fixed.length <= 2, fixed.map(({ id }) => id).join());
});

test('chapitre complet : fiches, exercices de chaque sorte et de chaque niveau', () => {
    for (const { id } of READY_CHAPTERS) {
        const exercises = EXERCISES.filter(({ chapter }) => chapter === id);
        assert.ok(SHEETS.filter(({ chapter }) => chapter === id).length >= 8);
        for (const type of ['question', 'proof', 'problem']) {
            for (const level of LEVELS) {
                assert.ok(exercises.some((item) => item.type === type && item.level === level));
            }
        }
    }
});

test('chaque compétence a des exercices, et chaque exercice une couleur', () => {
    for (const skill of Object.keys(SKILL_NAMES)) {
        assert.ok(EXERCISES.filter((item) => item.skill === skill).length >= 5, skill);
    }
    assert.ok(EXERCISES.every(({ skill }) => getFamily(skill) !== NEUTRAL_FAMILY));
});

test('recherche dans les fiches : sans accents, formules comprises', () => {
    const find = (query) => SHEETS.filter((sheet) => sheetContains(sheet, query));
    assert.ok(find('resoudre').length > 0);
    assert.ok(find('Δ = b² - 4ac').some(({ id }) => id === 'delta'));
    assert.equal(find('zzz').length, 0);
    assert.ok(SHEETS.some((sheet) => !getSheetExercises(sheet).every(isLong)));
});
