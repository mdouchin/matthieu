/**
 * @file Épreuve blanche : composition, chapitres, note et enregistrement.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getAutomatismTheme } from '../../src/content/automatisms.js';
import { READY_CHAPTERS } from '../../src/content/chapters.js';
import { getExercise, getExerciseId } from '../../src/content/exercises.js';
import { isTypedQuestion } from '../../src/content/questions.js';
import { formatDuration } from '../../src/core/dates.js';
import { store } from '../../src/core/state.js';
import { cleanTests } from '../../src/core/test-history.js';
import { EXAM_KINDS, getExamDuration, MOCK_PARTS } from '../../src/learning/exam-parts.js';
import { getRunningExam } from '../../src/learning/exam.js';
import { drawMockExam, getMockChapters, toggleMockChapter } from '../../src/learning/mock-exam.js';
import { getMark, getShortName, getVerdict } from '../../src/learning/test-results.js';

/** Épreuves composées pour chaque contrôle. */
const DRAW_COUNT = 40;

const ALL_IDS = READY_CHAPTERS.map(({ id }) => id);

/**
 * Crée une épreuve terminée.
 *
 * @param {Object<string, number[]>} parts Points par partie.
 * @return {Object} Épreuve.
 */
function createResult(parts) {
    return {
        date: 1,
        level: 'all',
        chapter: 'tous',
        parts,
        exerciseIds: [],
        results: '',
        answers: {},
        estimate: null,
    };
}

test('format officiel : 2 heures, 6 points d’automatismes, 14 pour le reste, dont 2 de langue', () => {
    assert.equal(getExamDuration(EXAM_KINDS.MOCK), 120);
    assert.deepEqual(
        MOCK_PARTS.map(({ points }) => points),
        [6, 12, 2],
    );
});

test('automatismes : 12 réponses à taper, tous les thèmes, jamais deux fois le même savoir-faire', () => {
    for (let count = 0; count < DRAW_COUNT; count++) {
        const exercises = drawMockExam(ALL_IDS, []).automatismes.map(getExercise);
        assert.equal(exercises.length, 12);
        assert.ok(exercises.every(({ questions }) => questions.every(isTypedQuestion)));
        assert.equal(new Set(exercises.map(({ skill }) => skill)).size, 12);
        assert.equal(new Set(exercises.map(({ chapter }) => chapter)).size, 7);
        assert.ok(exercises.every(({ chapter }) => getAutomatismTheme(chapter).group === 'bac'));
    }
});

test('exercices : 3 problèmes du programme, de chapitres différents et cochés', () => {
    for (let count = 0; count < DRAW_COUNT; count++) {
        const exercises = drawMockExam(ALL_IDS, []).exercices.map(getExercise);
        assert.equal(new Set(exercises.map(({ chapter }) => chapter)).size, 3);
        assert.ok(exercises.every(({ type, isExtra }) => type === 'problem' && !isExtra));
        const few = drawMockExam(['suites', 'derivation'], []).exercices.map(getExercise);
        assert.equal(new Set(few.map(({ id }) => id)).size, 3);
        assert.deepEqual([...new Set(few.map(({ chapter }) => chapter))].sort(), [
            'derivation',
            'suites',
        ]);
    }
});

test('épreuve suivante : d’autres problèmes que la précédente', () => {
    const first = drawMockExam(['suites'], []);
    const second = drawMockExam(['suites'], [{ exerciseIds: Object.values(first).flat() }]);
    const ids = first.exercices.map(getExerciseId);
    assert.ok(second.exercices.map(getExerciseId).every((id) => !ids.includes(id)));
});

test('chapitres cochés : gardés, jamais aucun, et un nouveau chapitre compte si tous l’étaient', () => {
    store.set('mockChapters', null);
    assert.deepEqual(getMockChapters(), ALL_IDS);
    toggleMockChapter('suites');
    assert.ok(!getMockChapters().includes('suites'));
    toggleMockChapter('suites');
    assert.equal(store.get('mockChapters'), null);
    store.set('mockChapters', ['derivation']);
    toggleMockChapter('derivation');
    assert.deepEqual(getMockChapters(), ['derivation']);
    store.set('mockChapters', null);
});

test('note : provisoire sans la langue, complète avec elle, gardée après enregistrement', () => {
    const before = createResult({ automatismes: [6, 12], exercices: [6, 12] });
    assert.equal(getMark(before), 10);
    const after = createResult({ ...before.parts, langue: [12, 12] });
    assert.equal(getMark(after), 11);
    assert.equal(getVerdict(after), 'Réussi');
    assert.equal(getShortName(after), 'Épreuve');
    assert.deepEqual(cleanTests([before, after]), [before, after]);
    assert.deepEqual(cleanTests([createResult({ automatismes: [6, 12] })]), []);
});

test('devoir de chapitre : note inchangée, et devoir commencé avant cette version repris', () => {
    const exam = createResult({ flash: [5, 10], problemes: [5, 10] });
    assert.equal(getMark(exam), 10);
    assert.equal(getShortName(exam), 'Devoir');
    assert.equal(getVerdict(exam), 'Réussi');
    store.set('exam', {
        chapter: 'suites',
        partIndex: 1,
        stage: 'run',
        secondsLeft: 60,
        exerciseIndex: 0,
        exerciseIds: { flash: ['su-ter-01#1'], problemes: ['su-prb-1#1'] },
        answers: {},
        seed: 1,
    });
    assert.ok(getRunningExam());
    store.patch('exam', { kind: 'inconnue' });
    assert.equal(getRunningExam(), null);
    store.set('exam', null);
});

test('chronomètre : les heures ne s’affichent que s’il y en a', () => {
    assert.deepEqual([7200, 3599, 65, 0].map(formatDuration), ['2:00:00', '59:59', '1:05', '0:00']);
});
