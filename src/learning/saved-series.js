/**
 * @file Série gardée dans le navigateur : on la retrouve après avoir fermé l'application.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { getExercise } from '../content/exercises.js';
import { getSheet } from '../content/sheets.js';
import { SERIES_KINDS } from '../core/constants.js';
import { navigate } from '../core/router.js';
import { createEmptySeries, store } from '../core/state.js';
import { clearSeries, getSeriesLabel, resumeSeries, showNextQuestion } from './series.js';

/** Séries gardées ici. Un test et les révisions du jour ont leur propre mémoire. */
const SAVED_KINDS = [
    SERIES_KINDS.FREE,
    SERIES_KINDS.PRACTICE,
    SERIES_KINDS.PATH,
    SERIES_KINDS.AUTOMATISM,
];

/** Phases d'une série qui n'a plus de question à poser. */
const FINAL_PHASES = ['corrected', 'finished'];

/** Champs enregistrés tels quels. */
const PLAIN_FIELDS = [
    'kind',
    'phase',
    'steps',
    'position',
    'total',
    'score',
    'recentKeys',
    'startingLevel',
    'practiceLabel',
    'path',
    'drill',
];

/**
 * Donne le repère d'un exercice, avec ses nombres s'ils sont tirés.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {string} Repère.
 */
function getReference(exercise) {
    return exercise.ref || exercise.id;
}

/**
 * Dit si une série de cette mémoire est en cours, avec encore des questions.
 *
 * @return {boolean} Vrai si la quitter interrompt un travail.
 */
export function isSeriesRunning() {
    const { kind, phase, position, total } = store.get('series');
    const isStarted = phase === 'question' || (phase === 'corrected' && position < total);
    return SAVED_KINDS.includes(kind) && isStarted;
}

/**
 * Enregistre la série en cours, ou l'oublie quand elle est finie.
 *
 * @return {void}
 */
function saveSeries() {
    const series = store.get('series');
    if (isSeriesRunning()) {
        store.set('savedSeries', {
            ...Object.fromEntries(PLAIN_FIELDS.map((field) => [field, series[field]])),
            label: getSeriesLabel(),
            exercise: getReference(series.exercise),
            mistakes: series.mistakes.map(getReference),
            practice: series.practiceExercises.map(getReference),
        });
    } else if (SAVED_KINDS.includes(series.kind) && FINAL_PHASES.includes(series.phase)) {
        store.set('savedSeries', null);
    }
}

/**
 * Enregistre la série à chaque changement.
 *
 * @return {void}
 */
export function followSeries() {
    store.subscribe(['series'], saveSeries);
}

/**
 * Donne la série gardée.
 *
 * @return {Object|null} La série, ou null s'il n'y en a pas ou si ses exercices n'existent plus.
 */
export function getSavedSeries() {
    const saved = store.get('savedSeries');
    if (!saved || !SAVED_KINDS.includes(saved.kind)) {
        return null;
    }
    const { path, drill } = saved;
    const references = [saved.exercise, ...saved.mistakes, ...saved.practice];
    const { queue } = path || drill || { queue: [] };
    const hasSheet = !path || !path.sheetId || Boolean(getSheet(path.sheetId));
    return hasSheet && [...references, ...queue].every(getExercise) ? saved : null;
}

/**
 * Reprend la série gardée, à la même question. Rien n'est à recréer si l'application est restée
 * ouverte depuis.
 *
 * @return {void}
 */
export function resumeSavedSeries() {
    if (isSeriesRunning()) {
        resumeSeries();
        return;
    }
    const saved = getSavedSeries();
    const { questionNumber } = store.get('series');
    store.set('series', {
        ...createEmptySeries(),
        ...Object.fromEntries(PLAIN_FIELDS.map((field) => [field, saved[field]])),
        questionNumber: questionNumber + 1,
        exercise: getExercise(saved.exercise),
        mistakes: saved.mistakes.map(getExercise),
        practiceExercises: saved.practice.map(getExercise),
    });
    if (saved.phase === 'corrected') {
        showNextQuestion();
    }
    navigate('training');
}

/**
 * Abandonne la série gardée.
 *
 * @return {void}
 */
export function discardSavedSeries() {
    if (SAVED_KINDS.includes(store.get('series').kind)) {
        clearSeries();
    }
    store.set('savedSeries', null);
}
