/**
 * @file Tests des travaux en cours : gardés, repris après fermeture, abandonnés, remplacés.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { ALL_CHAPTERS } from '../../src/content/chapters.js';
import { getSheet } from '../../src/content/sheets.js';
import { createEmptySeries, store } from '../../src/core/state.js';
import { eraseProgress } from '../../src/learning/backup.js';
import { startExam } from '../../src/learning/exam.js';
import { startFilteredSeries, startSheetPractice } from '../../src/learning/free-series.js';
import { LESSON_STEPS } from '../../src/learning/lesson-steps.js';
import { startCheck, startStep } from '../../src/learning/path-series.js';
import { startReviews } from '../../src/learning/reviews.js';
import {
    getRunningWork,
    leaveTo,
    openStep,
    startInstead,
    WORK_KINDS,
} from '../../src/learning/running-work.js';
import { followSeries, getSavedSeries } from '../../src/learning/saved-series.js';
import { answerQuestion, showNextQuestion } from '../../src/learning/series.js';
import { startTest } from '../../src/learning/test-series.js';

followSeries();

beforeEach(() => {
    eraseProgress();
    store.set('dialog', null);
});

/**
 * Répond à la question, puis passe à la suivante.
 *
 * @param {boolean} [isCorrect] Résultat.
 * @return {void}
 */
function play(isCorrect = true) {
    answerQuestion({ isCorrect });
    showNextQuestion();
}

/**
 * Ferme et rouvre l'application : il ne reste que ce qui est enregistré, en texte.
 *
 * @return {void}
 */
function reopen() {
    const saved = JSON.parse(JSON.stringify(store.get('savedSeries')));
    store.set('series', createEmptySeries());
    store.set('route', { screen: 'home', options: {} });
    store.set('savedSeries', saved);
}

/**
 * Touche une réponse de la question posée.
 *
 * @param {number} index Rang de la réponse.
 * @return {void}
 */
function choose(index) {
    const { run } = store.get('dialog').buttons[index];
    store.set('dialog', null);
    run();
}

/** Départs d'une série qui se garde. */
const STARTS = {
    libre: () => startFilteredSeries({ skill: ['sd-can', 'sd-equ'] }),
    'd’une fiche': () => startSheetPractice(getSheet('canonique')),
    étape: () => startStep('canonique', LESSON_STEPS.TRAIN),
    formules: () => startStep('canonique', LESSON_STEPS.FORMULAS),
    bilan: () => startCheck('second-degre'),
};

for (const [name, start] of Object.entries(STARTS)) {
    test(`série ${name} : reprise après fermeture, à la même question, jusqu’au bout`, () => {
        start();
        play(false);
        const before = store.get('series');
        reopen();
        getRunningWork(WORK_KINDS.SERIES).resume();
        const after = store.get('series');
        assert.equal(after.exercise.ref, before.exercise.ref);
        for (const field of ['kind', 'phase', 'position', 'total', 'score', 'path']) {
            assert.deepEqual(after[field], before[field], field);
        }
        assert.equal(after.mistakes.length, before.mistakes.length);
        assert.equal(store.get('route').screen, 'training');
        for (let count = 0; count < 100 && store.get('series').phase === 'question'; count += 1) {
            play();
        }
        assert.equal(store.get('series').phase, 'finished');
        assert.equal(getSavedSeries(), null);
    });
}

test('fermée sur une correction, la série reprend à la question suivante', () => {
    STARTS.libre();
    answerQuestion({ isCorrect: true });
    reopen();
    getRunningWork(WORK_KINDS.SERIES).resume();
    const { phase, position, score } = store.get('series');
    assert.deepEqual([phase, position, score], ['question', 1, 1]);
});

test('une série dont un exercice a disparu n’est plus proposée', () => {
    STARTS.libre();
    reopen();
    store.patch('savedSeries', { exercise: 'sd-disparu-99#1' });
    assert.equal(getRunningWork(WORK_KINDS.SERIES), null);
});

test('un test et des révisions ne remplacent pas la série gardée', () => {
    STARTS.libre();
    play();
    const { exercise } = getSavedSeries();
    startTest('bases', ALL_CHAPTERS);
    play();
    startReviews();
    assert.equal(getSavedSeries().exercise, exercise);
    assert.ok(getRunningWork(WORK_KINDS.TEST));
});

test('quitter une série demande quoi en faire', () => {
    const open = mock.fn();
    leaveTo(open);
    assert.equal(open.mock.callCount(), 1, 'sans travail en cours, aucune question');
    STARTS.libre();
    leaveTo(open);
    assert.equal(open.mock.callCount(), 1);
    choose(2);
    assert.equal(open.mock.callCount(), 1, 'Continuer reste sur la série');
    leaveTo(open);
    choose(0);
    assert.ok(getRunningWork(WORK_KINDS.SERIES), 'gardée');
    leaveTo(open);
    choose(1);
    assert.equal(open.mock.callCount(), 3);
    assert.equal(getRunningWork(WORK_KINDS.SERIES), null, 'abandonnée');
    assert.equal(store.get('series').phase, 'idle');
});

test('un devoir et un test s’abandonnent sans note', () => {
    startExam('second-degre');
    startTest('bases', ALL_CHAPTERS);
    getRunningWork(WORK_KINDS.EXAM).discard();
    getRunningWork(WORK_KINDS.TEST).discard();
    assert.equal(getRunningWork(WORK_KINDS.EXAM), null);
    assert.equal(getRunningWork(WORK_KINDS.TEST), null);
    assert.equal(store.get('tests').length, 0);
});

test('commencer une autre série demande confirmation, sauf sans réponse', () => {
    STARTS.libre();
    startInstead(WORK_KINDS.SERIES, STARTS.étape);
    assert.equal(store.get('dialog'), null);
    play();
    startInstead(WORK_KINDS.SERIES, STARTS.libre);
    assert.ok(store.get('series').path, 'rien ne change avant la réponse');
    choose(1);
    assert.equal(store.get('series').path, null);
});

test('toucher une étape déjà commencée la reprend', () => {
    STARTS.étape();
    play();
    const { ref } = store.get('series').exercise;
    reopen();
    openStep('canonique', LESSON_STEPS.TRAIN);
    assert.equal(store.get('dialog'), null);
    assert.equal(store.get('series').exercise.ref, ref);
});

test('effacer la progression, ou restaurer une sauvegarde, oublie la série gardée', () => {
    STARTS.libre();
    assert.ok(store.get('savedSeries'));
    eraseProgress();
    assert.equal(store.get('savedSeries'), null);
});
