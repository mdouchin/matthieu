/**
 * @file Tests des tests de niveau et du devoir : composition et note.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { createReference, getExercise } from '../../src/content/exercises.js';
import { ALL_LEVELS, LEVELS } from '../../src/core/constants.js';
import { store } from '../../src/core/state.js';
import { cleanTests } from '../../src/core/test-history.js';
import { eraseProgress } from '../../src/learning/backup.js';
import { finishExam, startExam } from '../../src/learning/exam.js';
import { getOptionOrder } from '../../src/learning/scoring.js';
import { buildTest, getTestLength } from '../../src/learning/test-builder.js';
import {
    computeTestRates,
    estimateFromTest,
    getMark,
    isPassed,
} from '../../src/learning/test-results.js';

beforeEach(eraseProgress);

/**
 * Crée un test terminé.
 *
 * @param {string} level Niveau, ou ALL_LEVELS.
 * @param {function(Object): boolean} isCorrect Décide de chaque réponse.
 * @return {Object} Test, comme dans la tranche « tests ».
 */
function createFinishedTest(level, isCorrect) {
    const questions = buildTest(level);
    const results = questions.map((item) => (isCorrect(item) ? '1' : '0')).join('');
    return { date: 1, level, exerciseIds: questions.map(createReference), results, answers: {} };
}

test('deux tests de suite sans question répétée', () => {
    for (const level of LEVELS) {
        const first = createFinishedTest(level, () => true);
        assert.equal(first.exerciseIds.length, getTestLength(level));
        store.set('tests', [first]);
        const usedIds = first.exerciseIds.map((reference) => getExercise(reference).id);
        const calculations = buildTest(level).filter(({ skill }) => !skill.endsWith('-log'));
        const repeated = calculations.filter(({ id }) => usedIds.includes(id));
        assert.ok(repeated.length <= 1, `${level} : ${repeated.map(({ id }) => id)}`);
    }
});

test('test d’un seul chapitre', () => {
    for (const level of [...LEVELS, ALL_LEVELS]) {
        const questions = buildTest(level, 'derivation');
        assert.equal(questions.length, getTestLength(level));
        assert.ok(questions.every(({ chapter }) => chapter === 'derivation'));
    }
});

test('approfondissements : signalés, et jamais dans un test ni dans un devoir', () => {
    const isExtra = (reference) => Boolean(getExercise(reference).isExtra);
    for (const id of ['tr-equ-01', 'tr-fon-04', 'tr-log-04', 'sd-som-04', 'su-prb-6']) {
        assert.ok(isExtra(id), `${id} : un approfondissement`);
    }
    for (const id of ['tr-ass-04', 'tr-alg-01', 'va-prb-7', 'de-dem-4']) {
        assert.ok(!isExtra(id), `${id} : au programme`);
    }
    for (let count = 0; count < 30; count++) {
        for (const chapter of ['trigonometrie', 'suites', 'second-degre', 'probabilites']) {
            const questions = [...LEVELS, ALL_LEVELS].flatMap((level) => buildTest(level, chapter));
            startExam(chapter);
            const inExam = Object.values(store.get('exam').exerciseIds).flat();
            const extras = [...questions.map(({ id }) => id), ...inExam].filter(isExtra);
            assert.deepEqual(extras, [], chapter);
        }
    }
    store.set('exam', null);
});

test('note sur 20 et détail par groupe', () => {
    let position = 0;
    const finished = createFinishedTest('methodes', () => position++ > 0);
    assert.equal(getMark(finished), 18);
    const { byGroup, byLevel } = computeTestRates(finished);
    assert.deepEqual(byLevel, { methodes: [11, 12] });
    const total = Object.values(byGroup).reduce((sum, [, count]) => sum + count, 0);
    assert.equal(total, 12);
});

test('un test est réussi à partir de 70 % de bonnes réponses', () => {
    const finished = createFinishedTest('bases', () => true);
    assert.ok(isPassed({ ...finished, results: '111111111000' })); // 9 sur 12 : 75 %
    assert.ok(!isPassed({ ...finished, results: '111111110000' })); // 8 sur 12 : 67 %
});

test('test général : dernier niveau réussi sans interruption', () => {
    const estimate = (...levels) =>
        estimateFromTest(createFinishedTest(ALL_LEVELS, (item) => levels.includes(item.level)));
    assert.equal(estimate('bases', 'methodes'), 'methodes');
    assert.equal(estimate('bases', 'defis'), 'bases');
    assert.equal(estimate('methodes', 'defis'), null);
});

test('devoir : réponses choisies et tapées, barème de 6 et 14 points', () => {
    startExam('second-degre');
    const { exerciseIds } = store.get('exam');
    const answers = {};
    for (const reference of exerciseIds.flash) {
        answers[reference] = [0];
    }
    const [problem] = exerciseIds.problemes;
    answers[problem] = getExercise(problem).questions.map(({ expect, options }) =>
        expect === 'choice' ? 0 : options[0],
    );
    store.patch('exam', { answers });
    finishExam();
    const [exam] = store.get('tests');
    const { flash, problemes } = exam.parts;
    assert.deepEqual(flash, [10, 10]);
    assert.equal(problemes[0], getExercise(problem).questions.length);
    assert.equal(getMark(exam), Math.round(6 + (14 * problemes[0]) / problemes[1]));
    assert.ok(isPassed(exam));
    assert.deepEqual(cleanTests([exam]), [exam]);
});

test('propositions : ordre stable, et « Vrai » avant « Faux »', () => {
    const question = { text: 'a', options: ['1', '2', '3', '4'] };
    assert.deepEqual(getOptionOrder(question, 5), getOptionOrder(question, 5));
    const orders = new Set(
        Array.from({ length: 50 }, (empty, seed) => getOptionOrder(question, seed)[0]),
    );
    assert.equal(orders.size, 4);
    assert.deepEqual(getOptionOrder({ text: 'a', options: ['Faux', 'Vrai'] }, 3), [1, 0]);
});
