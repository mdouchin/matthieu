/**
 * @file Tests des automatismes : choix des questions, séance, temps, reprise.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { AUTOMATISM_THEMES } from '../../src/content/automatism-themes.js';
import { AUTOMATISM_SKILLS, listAutomatisms } from '../../src/content/automatisms.js';
import { EXERCISES, getExercise, getExerciseId } from '../../src/content/exercises.js';
import { DAY } from '../../src/core/constants.js';
import { createEmptySeries, store } from '../../src/core/state.js';
import { pickAutomatisms } from '../../src/learning/automatism-picker.js';
import {
    countAcquired,
    getTodayDrill,
    listDrills,
    SESSION_LENGTH,
    startAutomatisms,
} from '../../src/learning/automatism-series.js';
import { createBackup, eraseProgress, parseBackup } from '../../src/learning/backup.js';
import { recordAnswer } from '../../src/learning/progress.js';
import { getRunningWork, WORK_KINDS } from '../../src/learning/running-work.js';
import { followSeries } from '../../src/learning/saved-series.js';
import { answerQuestion, showNextQuestion } from '../../src/learning/series.js';
import { checkAnswer } from '../../src/math/answer.js';
import { renderFigure } from '../../src/math/figure.js';
import { ANSWER_STATUS } from '../../src/math/number-sets.js';

mock.timers.enable({ apis: ['Date'], now: new Date(2026, 0, 5, 9) });
followSeries();
beforeEach(eraseProgress);

/**
 * Répond à la question affichée après un temps de réflexion, puis passe à la suivante.
 *
 * @param {boolean} [isCorrect] Résultat.
 * @param {number} [seconds] Réflexion.
 * @return {void}
 */
function play(isCorrect = true, seconds = 10) {
    mock.timers.tick(seconds * 1000);
    answerQuestion({ isCorrect });
    showNextQuestion();
}

/**
 * Donne les questions de la séance.
 *
 * @return {import('../../src/content/exercises.js').Exercise[]} Questions.
 */
function listQueue() {
    return store.get('series').drill.queue.map(getExerciseId).map(getExercise);
}

test('chaque savoir-faire a un thème et une progression, sans se mêler aux exercices', () => {
    assert.ok(AUTOMATISM_SKILLS.length > 45);
    for (const { id } of AUTOMATISM_THEMES) {
        assert.ok(countAcquired({ theme: id }).total > 1, id);
    }
    assert.ok(EXERCISES.every(({ type }) => type !== 'automatism'));
});

test('séance du jour : des thèmes tous différents, et seulement ceux du bac', () => {
    startAutomatisms();
    const queue = listQueue();
    assert.equal(queue.length, SESSION_LENGTH);
    assert.equal(new Set(queue.map(({ chapter }) => chapter)).size, SESSION_LENGTH);
    const extra = AUTOMATISM_THEMES.filter(({ group }) => group !== 'bac').map(({ id }) => id);
    assert.ok(queue.every(({ chapter }) => !extra.includes(chapter)));
});

test('séance du jour : la dernière question vient du chapitre en cours', () => {
    const lesson = EXERCISES.filter(({ skill, level }) => skill === 'de-tau' && level === 'bases');
    lesson.forEach((exercise) => recordAnswer(exercise, true));
    startAutomatisms();
    const queue = listQueue();
    assert.equal(queue.length, SESSION_LENGTH);
    assert.ok(lesson.includes(queue.pop()));
    assert.ok(queue.every(({ type }) => type === 'automatism'));
});

test('un savoir-faire à peu de questions les repose avec d’autres nombres', () => {
    startAutomatisms({ skill: 'au-tou' });
    const { queue } = store.get('series').drill;
    assert.equal(new Set(queue).size, SESSION_LENGTH);
    assert.ok(listQueue().every(({ skill }) => skill === 'au-tou'));
});

test('ce qui est à revoir passe avant ce qui est su', () => {
    const pool = listAutomatisms({ theme: 'statistiques' });
    const [missed, ...others] = pool;
    others.forEach((item) => recordAnswer(item, true));
    recordAnswer(missed, false);
    mock.timers.tick(5 * 60 * 1000);
    for (let count = 0; count < 20; count++) {
        assert.ok(pickAutomatisms(pool, 3).includes(missed));
    }
});

test('une erreur revient à la fin, sans compter dans le résultat ni dans le temps', () => {
    startAutomatisms({ theme: 'calcul' });
    const [first] = store.get('series').drill.queue;
    play(false, 20);
    for (let count = 1; count < SESSION_LENGTH; count++) {
        play();
    }
    const { exercise, phase } = store.get('series');
    assert.equal(phase, 'question');
    assert.equal(exercise.id, getExerciseId(first));
    play(true, 100);
    assert.equal(store.get('series').phase, 'finished');
    const [{ correct, count, seconds }] = listDrills('calcul');
    assert.deepEqual([correct, count, seconds], [5, 6, 70]);
    assert.equal(getTodayDrill(), null, 'un thème ne remplace pas la séance du jour');
});

test('le temps d’une question oubliée est limité, et la séance du jour se refait demain', () => {
    startAutomatisms();
    play(true, 3600);
    for (let count = 1; count < SESSION_LENGTH; count++) {
        play();
    }
    assert.equal(getTodayDrill().seconds, 120 + 50);
    mock.timers.tick(DAY);
    assert.equal(getTodayDrill(), null);
});

test('séance reprise après fermeture, et progrès dans la sauvegarde', () => {
    startAutomatisms({ theme: 'evolutions' });
    play(false);
    const { exercise, drill } = store.get('series');
    const saved = JSON.parse(JSON.stringify(store.get('savedSeries')));
    store.set('series', createEmptySeries());
    store.set('savedSeries', saved);
    const work = getRunningWork(WORK_KINDS.SERIES);
    assert.match(work.details, /^Évolutions/);
    work.resume();
    assert.equal(store.get('series').exercise.ref, exercise.ref);
    assert.deepEqual(store.get('series').drill, drill);
    while (store.get('series').phase === 'question') {
        play();
    }
    const log = store.get('automatismLog');
    assert.equal(log.length, 1);
    assert.deepEqual(parseBackup(createBackup()).automatismLog, log);
});

test('un pourcentage s’écrit avec ou sans son signe', () => {
    const { CORRECT, WRONG } = ANSWER_STATUS;
    const cases = { '-20 %': CORRECT, '-20': CORRECT, '−20%': CORRECT, 20: WRONG, '-0,2': WRONG };
    for (const [given, status] of Object.entries(cases)) {
        assert.equal(checkAnswer('percent', given, '-20 %'), status, given);
    }
});

test('dessins : ce qui est à trouver n’est pas écrit', () => {
    const pie = renderFigure('pie: Pour 65 ; Sans avis 35?');
    assert.match(pie, /Sans avis : \? %/);
    assert.ok(!pie.includes('35'));
    const scale = />3</;
    assert.match(renderFigure('histo: 0 ; 20 ; 40 | 2 ; 4'), scale);
    assert.doesNotMatch(renderFigure('histo: 0 ; 20 ; 40 | 2 ; 4 | blank'), scale);
});

test('dessins : tableau de signes et courbe limitée à un intervalle', () => {
    const table = renderFigure('signs: -6 ; 5/2 | x + 6: - 0 + . + | f(x): + 0 - 0 +');
    const readTexts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)</g)].map(([, text]) => text);
    const texts = readTexts(table);
    assert.equal(texts.filter((text) => text === '0').length, 3);
    assert.ok(texts.includes('−6') && texts.includes('5/2'));
    const readStart = (options) =>
        renderFigure(`curve: x | x: -5..5 | y: -5..5${options}`).match(/curve c0" d="M([\d.]+)/)[1];
    assert.ok(Number(readStart(' | on: -2..3')) > Number(readStart('')));
});
