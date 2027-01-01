/**
 * @file Séries libres, révisions et entraînements ciblés.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { SERIES_KINDS } from '../core/constants.js';
import { store } from '../core/state.js';
import { EXERCISES, isLong } from '../content/exercises.js';
import { createFilters, describeFilters, matchesFilters } from '../content/filters.js';
import { getSheetExercises, SHEETS } from '../content/sheets.js';
import { listFamilySkills } from '../content/skills.js';
import { isWithinLevel } from './level.js';
import { pickExercise, rememberExercise } from './question-picker.js';
import { beginSeries, leaveQuestions, registerSeriesKind, showExercise } from './series.js';
import { getSuggestedLevel } from './suggested-level.js';

/** Questions d'une série, et d'une série faite seulement d'exercices longs. */
const DEFAULT_LENGTH = 10;
const LONG_LENGTH = 2;

/** Temps moyen d'un exercice court, et d'un problème ou d'une démonstration, en minutes. */
const SHORT_MINUTES = 1.5;
const LONG_MINUTES = 8;

/** Un exercice revient au plus ce nombre de fois dans une séance, avec d'autres nombres. */
const MAX_REPEATS = 2;

/**
 * Donne le choix d'exercices enregistré.
 *
 * @return {import('../content/filters.js').Filters} Critères complets et valides.
 */
export function getFilters() {
    return createFilters(store.get('filters'));
}

/**
 * Liste les exercices possibles pour la série en cours.
 *
 * @return {import('../content/exercises.js').Exercise[]} Exercices.
 */
export function getPool() {
    const { kind, practiceExercises } = store.get('series');
    if (kind === SERIES_KINDS.PRACTICE) {
        return practiceExercises;
    }
    const filters = getFilters();
    return EXERCISES.filter((exercise) => matchesFilters(exercise, filters));
}

/**
 * Calcule la longueur d'une série : courte si les exercices sont longs.
 *
 * @param {import('../content/exercises.js').Exercise[]} pool Exercices possibles.
 * @return {number} Nombre de questions.
 */
function computeLength(pool) {
    const length = pool.every(isLong) ? LONG_LENGTH : DEFAULT_LENGTH;
    return Math.min(length, pool.length);
}

/**
 * Répartit une séance selon sa durée : des exercices courts, puis un long s'il est demandé. Une
 * leçon qui n'a que des exercices longs en pose autant que le temps le permet.
 *
 * @param {import('../content/filters.js').Filters} filters Choix, avec sa durée.
 * @return {{shortCount: number, longCount: number}} Nombre d'exercices de chaque sorte.
 */
export function planSession(filters) {
    const pool = EXERCISES.filter((exercise) => matchesFilters(exercise, filters));
    const longPool = pool.filter(isLong);
    const shortTotal = pool.length - longPool.length;
    const fitting = Math.max(1, Math.floor(filters.minutes / LONG_MINUTES));
    const longCount = Math.min(longPool.length, shortTotal ? 1 : fitting);
    const minutes = filters.minutes - longCount * LONG_MINUTES;
    const wanted = Math.max(1, Math.round(minutes / SHORT_MINUTES));
    return { shortCount: Math.min(shortTotal * MAX_REPEATS, wanted), longCount };
}

/**
 * Prépare la question suivante : la longueur de la série, et les exercices où choisir.
 *
 * @param {{kind: string, position: number}} series Série en cours.
 * @return {{total: number, pool: import('../content/exercises.js').Exercise[]}} Longueur et choix.
 */
function planQuestion({ kind, position }) {
    const pool = getPool();
    const filters = getFilters();
    if (kind !== SERIES_KINDS.FREE || !filters.minutes) {
        return { total: computeLength(pool), pool };
    }
    const { shortCount, longCount } = planSession(filters);
    const isShortTurn = position < shortCount;
    return {
        total: shortCount + longCount,
        pool: pool.filter((exercise) => isLong(exercise) !== isShortTurn),
    };
}

/**
 * Démarre une série au choix.
 *
 * @param {string} kind Sorte de série.
 * @param {Object} [settings] Valeurs de départ propres à cette sorte.
 * @return {void}
 */
function startSeries(kind, settings = {}) {
    beginSeries({ kind, total: null, ...settings });
}

/**
 * Démarre une série selon le choix enregistré.
 *
 * @return {void}
 */
export function startFreeSeries() {
    startSeries(SERIES_KINDS.FREE);
}

/**
 * Enregistre un choix d'exercices et démarre une série.
 *
 * @param {Object} filters Critères, même incomplets.
 * @return {void}
 */
export function startFilteredSeries(filters) {
    store.set('filters', createFilters(filters));
    startFreeSeries();
}

/**
 * Démarre une série sur des exercices précis.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices.
 * @param {string} label Nom de la fiche ou de l'activité.
 * @return {void}
 */
export function startPractice(exercises, label) {
    startSeries(SERIES_KINDS.PRACTICE, { practiceExercises: exercises, practiceLabel: label });
}

/**
 * Démarre une activité, par exemple des problèmes, au niveau de l'utilisateur ou en dessous.
 *
 * @param {string} family Activité (voir skills.js).
 * @param {string} label Nom affiché.
 * @param {function(import('../content/exercises.js').Exercise): boolean} [isWanted] Tri
 *     supplémentaire.
 * @return {void}
 */
export function startActivity(family, label, isWanted = () => true) {
    const level = getSuggestedLevel();
    const skills = listFamilySkills(family);
    const exercises = EXERCISES.filter(
        (exercise) => skills.includes(exercise.skill) && isWanted(exercise),
    );
    const suitable = exercises.filter((exercise) => isWithinLevel(exercise, level));
    startPractice(suitable.length ? suitable : exercises, label);
}

/**
 * Démarre les exercices d'une fiche de cours.
 *
 * @param {import('../content/sheets.js').Sheet} sheet Fiche.
 * @return {void}
 */
export function startSheetPractice(sheet) {
    startPractice(getSheetExercises(sheet), sheet.title);
}

/**
 * Recommence une série de même sorte que la dernière.
 *
 * @return {void}
 */
export function restartSeries() {
    const { kind, practiceExercises, practiceLabel } = store.get('series');
    startSeries(kind, { practiceExercises, practiceLabel });
}

/**
 * Affiche la question suivante, ou le bilan si la série est finie.
 *
 * @return {void}
 */
function showNext() {
    const series = store.get('series');
    const { total: plannedTotal, pool } = planQuestion(series);
    const total = series.total === null ? plannedTotal : series.total;
    if (!total) {
        leaveQuestions('empty', { total });
    } else if (series.position >= total) {
        leaveQuestions('finished', { total });
    } else {
        const exercise = pickExercise(pool, series.recentKeys);
        const recentKeys = rememberExercise(series.recentKeys, exercise);
        showExercise(exercise, { total, recentKeys });
    }
}

/**
 * Nomme un entraînement ciblé.
 *
 * @return {string} Par exemple « Fiche · La parabole ».
 */
function getPracticeLabel() {
    const { practiceLabel } = store.get('series');
    const isSheet = SHEETS.some((sheet) => sheet.title === practiceLabel);
    return isSheet ? `Fiche · ${practiceLabel}` : practiceLabel;
}

registerSeriesKind(SERIES_KINDS.FREE, {
    showNext,
    getLabel: () => describeFilters(getFilters()),
});
registerSeriesKind(SERIES_KINDS.PRACTICE, { showNext, getLabel: getPracticeLabel });
