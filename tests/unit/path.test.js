/**
 * @file Tests du parcours : formules, étapes, mini-test, recherche de ce qui manque.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { EXERCISES, FORMULAS, getExercise } from '../../src/content/exercises.js';
import { SHEETS } from '../../src/content/sheets.js';
import { store } from '../../src/core/state.js';
import {
    createBackup,
    eraseProgress,
    parseBackup,
    replaceProgress,
} from '../../src/learning/backup.js';
import { diagnose, startCheck, startSkipTest, startStep } from '../../src/learning/path-series.js';
import {
    getCheckResults,
    getLessonStep,
    getLessonSteps,
    getStepStatus,
    listSkippedSteps,
} from '../../src/learning/path.js';
import { hasBeenSeen, recordAnswer } from '../../src/learning/progress.js';
import { answerQuestion, showNextQuestion } from '../../src/learning/series.js';
import { ANSWER_STATUS, checkAnswer } from '../../src/math/answer.js';

beforeEach(() => eraseProgress());

/**
 * Joue la série en cours jusqu'au bout.
 *
 * @param {function(import('../../src/content/exercises.js').Exercise): boolean} isCorrect Décide
 *     de chaque réponse.
 * @return {Object[]} Exercices posés.
 */
function play(isCorrect) {
    const asked = [];
    while (store.get('series').exercise) {
        const { exercise } = store.get('series');
        asked.push(exercise);
        answerQuestion({ isCorrect: isCorrect(exercise) });
        showNextQuestion();
    }
    return asked;
}

/**
 * Donne l'état d'une étape.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Étape.
 * @return {string} État.
 */
function getStatus(sheetId, key) {
    return getStepStatus(sheetId, getLessonStep(sheetId, key));
}

/**
 * Valide une étape en réussissant tous ses exercices.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Étape.
 * @return {void}
 */
function succeed(sheetId, key) {
    startStep(sheetId, key);
    play(() => true);
}

test('formule tapée : toute écriture égale est juste', () => {
    const product = "u'v + uv'";
    const cases = [
        ["uv' + vu'", product, ANSWER_STATUS.CORRECT],
        ["(uv)' = u’v + uv’", product, ANSWER_STATUS.CORRECT],
        ["u'v'", product, ANSWER_STATUS.WRONG],
        ["u'v - uv'", product, ANSWER_STATUS.WRONG],
        ['a×(x-x1)×(x-x2)', 'a(x - x_1)(x - x_2)', ANSWER_STATUS.CORRECT],
        ["y = f'(a)(x-a) + f(a)", "f(a) + f'(a)(x - a)", ANSWER_STATUS.CORRECT],
        ["f'(a) + f(a)(x-a)", "f(a) + f'(a)(x - a)", ANSWER_STATUS.WRONG],
        ['-b/2a', '-b/(2a)', ANSWER_STATUS.PARENTHESES],
        ['(-b-√Δ)/2a', '(-b - √Δ)/(2a)', ANSWER_STATUS.PARENTHESES],
        ['b/2a', '-b/(2a)', ANSWER_STATUS.WRONG],
        ['u+', product, ANSWER_STATUS.UNREADABLE],
    ];
    for (const [given, expected, status] of cases) {
        assert.equal(checkAnswer('formula', given, expected), status, given);
    }
});

test('chaque exercice d’une fiche est dans une seule étape, et chaque but est atteignable', () => {
    for (const { id } of SHEETS) {
        const steps = getLessonSteps(id).slice(1);
        const ids = steps.flatMap(({ exercises }) => exercises.map((exercise) => exercise.id));
        const wanted = [...EXERCISES, ...FORMULAS].filter(({ sheet }) => sheet === id);
        assert.equal(new Set(ids).size, ids.length, id);
        assert.equal(ids.length, wanted.length, id);
        assert.ok(steps.every(({ goal, exercises }) => goal > 0 && goal <= exercises.length));
    }
});

test('formules : reconnaître ou compléter ne suffit pas, il faut écrire', () => {
    const formula = getExercise('fo-de-14');
    startStep('produit-derivee', 'formulas');
    const forms = [];
    while (store.get('series').exercise) {
        assert.equal(getStatus('produit-derivee', 'formulas') === 'done', false);
        forms.push(store.get('series').exercise.form);
        assert.equal(hasBeenSeen(formula), false);
        answerQuestion({ isCorrect: true });
        showNextQuestion();
    }
    assert.deepEqual(forms, [1, 2, 3]);
    assert.equal(getStatus('produit-derivee', 'formulas'), 'done');
});

test('mini-test : sans faute il valide les étapes sautées, sinon il dit laquelle manque', () => {
    startSkipTest('delta', 'train');
    const asked = play(({ type }) => type !== 'formula');
    assert.equal(asked.length, 3);
    assert.deepEqual(diagnose(store.get('series').path), { key: 'formulas', reason: 'skip' });
    assert.equal(listSkippedSteps('delta', 'train').length, 2);
    startSkipTest('delta', 'train');
    play(() => true);
    assert.equal(listSkippedSteps('delta', 'train').length, 0);
    assert.equal(diagnose(store.get('series').path), null);
});

test('après deux erreurs, on vérifie les formules et on dit quoi reprendre', () => {
    succeed('delta', 'formulas');
    startStep('delta', 'apply');
    const asked = play(() => false);
    assert.deepEqual(
        asked.slice(0, 4).map(({ type }) => type),
        ['question', 'question', 'formula', 'formula'],
    );
    assert.equal(diagnose(store.get('series').path).key, 'formulas');
    assert.equal(getStatus('delta', 'formulas'), 'fragile');
    startStep('delta', 'apply');
    play(({ type }) => type === 'formula');
    assert.equal(diagnose(store.get('series').path).key, 'read');
});

test('une étape validée devient fragile après une erreur, sans bloquer la suite', () => {
    succeed('taux', 'formulas');
    recordAnswer(getLessonStep('taux', 'formulas').exercises[0], false);
    assert.equal(getStatus('taux', 'formulas'), 'fragile');
    assert.deepEqual(listSkippedSteps('taux', 'apply'), []);
});

test('bilan de départ : retenu, sans compter dans la progression', () => {
    startCheck('derivation');
    let count = 0;
    play(() => count++ > 0);
    const { known, missing } = getCheckResults('derivation');
    assert.deepEqual([known.length, missing.length], [5, 1]);
    assert.deepEqual(store.get('progress'), {});
});

test('sauvegarde : le parcours et les fiches lues reviennent, une ancienne se relit', () => {
    startSkipTest('delta', 'train');
    play(() => true);
    const { path } = store.state;
    const text = createBackup();
    eraseProgress();
    assert.deepEqual(store.get('path'), {});
    replaceProgress(parseBackup(text));
    assert.deepEqual(store.get('path'), path);
    assert.equal(store.get('readSheets').delta, 1);
    const old = JSON.parse(text);
    delete old.path;
    delete old.lus;
    assert.deepEqual(parseBackup(JSON.stringify(old)).path, {});
});
