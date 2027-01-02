/**
 * @file Tests du parcours : formules, étapes, mini-test, recherche de ce qui manque.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import './setup.js';
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { drawExercise, EXERCISES, FORMULAS, getExercise } from '../../src/content/exercises.js';
import { listForms } from '../../src/content/formulas.js';
import { SHEETS } from '../../src/content/sheets.js';
import { LEVELS } from '../../src/core/constants.js';
import { store } from '../../src/core/state.js';
import {
    createBackup,
    eraseProgress,
    parseBackup,
    replaceProgress,
} from '../../src/learning/backup.js';
import { canClaim, canClaimAll, claimAll, claimFormula } from '../../src/learning/mastery.js';
import { referToGap } from '../../src/learning/path-plans.js';
import { diagnose } from '../../src/learning/path-diagnosis.js';
import { startCheck, startSkipTest, startStep } from '../../src/learning/path-series.js';
import {
    countFinishedLessons,
    getStepStatus,
    listPendingSteps,
    listSkippedSteps,
    updateLesson,
} from '../../src/learning/path.js';
import { getCheckResults } from '../../src/learning/chapter-check.js';
import { getLessonStep, getLessonSteps, LESSON_STEPS } from '../../src/learning/lesson-steps.js';
import { hasBeenSeen, recordAnswer } from '../../src/learning/progress.js';
import { answerQuestion, showNextQuestion } from '../../src/learning/series.js';
import { checkAnswer } from '../../src/math/answer.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';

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
    while (store.get('series').exercise && asked.length < 200) {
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

test('formules : un entraînement, puis l’écriture, qui seule compte', () => {
    const formula = getExercise('fo-de-14');
    for (let trial = 0; trial < 20; trial++) {
        eraseProgress();
        startStep('produit-derivee', 'formulas');
        assert.equal(hasBeenSeen(formula), false);
        const forms = play(() => true).map(({ form }) => form);
        assert.deepEqual(forms, [2, 3]);
        assert.equal(getStatus('produit-derivee', 'formulas'), 'done');
    }
});

test('formules : une erreur ramène le trou, puis l’écriture', () => {
    startStep('produit-derivee', 'formulas');
    let writeCount = 0;
    const asked = play(({ form }) => form !== 3 || writeCount++ > 0);
    assert.deepEqual(
        asked.map(({ form }) => form),
        [2, 3, 2, 3],
    );
    assert.notEqual(asked[0].ref, undefined);
    startStep('intersection', 'formulas');
    const first = store.get('series').exercise;
    answerQuestion({ isCorrect: false });
    showNextQuestion();
    const nextForm = store.get('series').exercise.form;
    assert.equal(nextForm === 3, true, `${first.ref} : la formule est d’abord réécrite`);
});

test('« Je la connais » : une seule écriture, et l’entraînement seulement si elle est fausse', () => {
    startStep('conditionnelle', 'formulas');
    assert.ok(canClaim() && canClaimAll());
    claimAll();
    const asked = play(() => true);
    assert.deepEqual(
        asked.map(({ form }) => form),
        [3, 3],
    );
    assert.equal(getStatus('conditionnelle', 'formulas'), 'done');
    eraseProgress();
    startStep('conditionnelle', 'formulas');
    const { id } = store.get('series').exercise;
    claimFormula();
    assert.equal(store.get('series').exercise.form, 3);
    assert.equal(canClaim(), false);
    let failureCount = 0;
    const others = play((exercise) => exercise.id !== id || failureCount++ > 0);
    assert.ok(others.length > 3, 'la formule ratée revient');
});

test('formules : un rappel d’une leçon précédente, jamais des trous répétés', () => {
    succeed('conditionnelle', 'formulas');
    startStep('intersection', 'formulas');
    const sheets = play(() => true).map(({ sheet }) => sheet);
    assert.deepEqual(sheets, ['intersection', 'conditionnelle', 'intersection']);
    const formula = drawExercise(getExercise('fo-pb-02'), 2);
    for (let trial = 0; trial < 20; trial++) {
        assert.notEqual(referToGap(formula), formula.ref);
    }
});

test('mini-test : sans faute il valide les étapes sautées, sinon il dit laquelle manque', () => {
    startSkipTest('delta', 'solve');
    const asked = play(({ type }) => type !== 'formula');
    assert.equal(asked.length, 3);
    assert.deepEqual(diagnose(store.get('series').path), { key: 'formulas', reason: 'skip' });
    assert.equal(listSkippedSteps('delta', 'solve').length, 2);
    startSkipTest('delta', 'solve');
    play(() => true);
    assert.equal(listSkippedSteps('delta', 'solve').length, 0);
    assert.equal(diagnose(store.get('series').path), null);
});

test('après deux erreurs, on vérifie les formules et on dit quoi reprendre', () => {
    succeed('delta', 'formulas');
    startStep('delta', 'train');
    const asked = play(() => false);
    assert.deepEqual(
        asked.slice(0, 4).map(({ type }) => type),
        ['question', 'question', 'formula', 'formula'],
    );
    assert.equal(diagnose(store.get('series').path).key, 'formulas');
    assert.equal(getStatus('delta', 'formulas'), 'fragile');
    startStep('delta', 'train');
    play(({ type }) => type === 'formula');
    assert.equal(diagnose(store.get('series').path).key, 'read');
});

test('chaque repère de formule est stable : sinon une vérification reviendrait sans fin', () => {
    for (const formula of FORMULAS) {
        for (const form of listForms(formula)) {
            const reference = `${formula.id}#${form}`;
            assert.equal(getExercise(reference).ref, reference);
        }
    }
    for (let trial = 0; trial < 20; trial++) {
        eraseProgress();
        startStep('delta', 'train');
        assert.ok(play(() => false).length < 20, 'une série entièrement fausse se termine');
    }
});

test('une étape validée devient fragile après une erreur, sans bloquer la suite', () => {
    succeed('taux', 'formulas');
    recordAnswer(getLessonStep('taux', 'formulas').exercises[0], false);
    assert.equal(getStatus('taux', 'formulas'), 'fragile');
    assert.deepEqual(listSkippedSteps('taux', 'train'), []);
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
    startSkipTest('delta', 'solve');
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

test('s’exercer : 2 ★, 2 ★★ et 1 ★★★ valident l’étape, dans cet ordre', () => {
    const step = getLessonStep('delta', 'train');
    assert.deepEqual(step.quotas, { bases: 2, methodes: 2, defis: 1 });
    startStep('delta', 'train');
    const levels = play(({ level }) => level !== 'defis').map(({ level }) => level);
    assert.deepEqual(levels.slice(0, 5), ['bases', 'bases', 'methodes', 'methodes', 'defis']);
    assert.equal(getStatus('delta', 'train'), 'started');
    startStep('delta', 'train');
    const others = play(() => true).map(({ level }) => level);
    assert.deepEqual([...new Set(others)], ['defis'], 'les niveaux acquis ne reviennent pas');
    assert.equal(getStatus('delta', 'train'), 'done');
});

test('chaque leçon qui a des exercices courts en a au moins trois à chaque niveau', () => {
    for (const { id } of SHEETS) {
        const step = getLessonStep(id, 'train');
        for (const wanted of step ? LEVELS : []) {
            const count = step.exercises.filter(({ level }) => level === wanted).length;
            assert.ok(count >= 3, `${id} ${wanted} : ${count}`);
        }
    }
});

test('ancien parcours : « Appliquer » validé reste enregistré, une leçon finie reste finie', () => {
    store.patch('path', { 'quotient-derivee': ['read', 'formulas', 'apply', 'solve'] });
    assert.equal(getStatus('quotient-derivee', 'train'), 'done');
    store.patch('path', { 'produit-derivee': ['read', 'formulas', 'apply'] });
    assert.equal(getStatus('produit-derivee', 'train'), 'todo');
    const text = createBackup();
    eraseProgress();
    replaceProgress(parseBackup(text));
    assert.ok(store.get('path')['produit-derivee'].includes('apply'));
});

test('problèmes d’une leçon : deux réussis suffisent, un seul non', () => {
    const isRich = ({ id }) => (getLessonStep(id, LESSON_STEPS.SOLVE) || { goal: 0 }).goal === 2;
    const { id } = SHEETS.find(isRich);
    const step = getLessonStep(id, LESSON_STEPS.SOLVE);
    const isPending = () => listPendingSteps(id).some(({ key }) => key === LESSON_STEPS.SOLVE);
    recordAnswer(step.exercises[0], true);
    updateLesson(id);
    assert.ok(isPending());
    recordAnswer(step.exercises[1], true);
    updateLesson(id);
    assert.ok(!isPending());
});

test('leçons terminées : toutes les étapes validées, même devenues fragiles', () => {
    const [first, second] = SHEETS;
    const keys = getLessonSteps(first.id).map(({ key }) => key);
    assert.equal(countFinishedLessons(SHEETS), 0);
    store.patch('path', { [first.id]: keys.slice(0, -1), [second.id]: [LESSON_STEPS.READ] });
    assert.equal(countFinishedLessons(SHEETS), 0, 'il manque une étape');
    store.patch('path', { [first.id]: keys });
    assert.equal(countFinishedLessons(SHEETS), 1);
    const step = getLessonStep(first.id, LESSON_STEPS.TRAIN);
    step.exercises.forEach((exercise) => {
        recordAnswer(exercise, true);
        recordAnswer(exercise, false);
    });
    assert.equal(getStatus(first.id, LESSON_STEPS.TRAIN), 'fragile');
    assert.equal(countFinishedLessons(SHEETS), 1, 'une étape fragile compte encore');
});
