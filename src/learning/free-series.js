/**
 * @file Séries libres, révisions et entraînements ciblés.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { SERIES_KINDS } from '../core/constants.js';
import { store } from '../core/state.js';
import { EXERCISES, FORMULAS, isLong } from '../content/exercises.js';
import { createFilters, describeFilters, matchesFilters } from '../content/filters.js';
import { getSheetExercises, SHEETS } from '../content/sheets.js';
import { listFamilySkills } from '../content/skills.js';
import { getDailyLevel } from './daily-settings.js';
import { isWithinLevel } from './level.js';
import { isDue } from './progress.js';
import { pickExercise, rememberExercise } from './question-picker.js';
import {
    beginSeries,
    hasSeries,
    leaveQuestions,
    registerSeriesKind,
    showExercise,
} from './series.js';

const DEFAULT_LENGTH = 10;
const LONG_LENGTH = 2;

/**
 * Donne le choix d'exercices enregistré.
 *
 * @return {Object} Critères complets et valides.
 */
export function getFilters() {
    return createFilters(store.get('filters'));
}

/**
 * Liste ce qui est à revoir, formules comprises.
 *
 * @return {import('../content/exercises.js').Exercise[]} Exercices.
 */
export function listDueExercises() {
    return [...EXERCISES, ...FORMULAS].filter(isDue);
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
    if (kind === SERIES_KINDS.REVIEW) {
        return listDueExercises();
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
 * Démarre une série avec les exercices à revoir.
 *
 * @return {void}
 */
export function startReviewSeries() {
    startSeries(SERIES_KINDS.REVIEW);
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
    const level = getDailyLevel();
    const skills = listFamilySkills(family);
    const exercises = EXERCISES.filter(
        (exercise) => skills.includes(exercise.skill) && isWanted(exercise),
    );
    const suitable = exercises.filter((exercise) => isWithinLevel(exercise, level));
    startPractice(suitable.length ? suitable : exercises, label);
}

/**
 * Dit si une série au choix attend d'être finie.
 *
 * @return {boolean} Vrai si l'on peut la reprendre.
 */
export function hasFreeSeries() {
    const { kind, position, total } = store.get('series');
    return (
        position < total && hasSeries() && ![SERIES_KINDS.DAILY, SERIES_KINDS.TEST].includes(kind)
    );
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
    const pool = getPool();
    let total = series.total === null ? computeLength(pool) : series.total;
    if (!pool.length) {
        total = series.position; // plus rien à revoir : la série s'arrête là
    }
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
registerSeriesKind(SERIES_KINDS.REVIEW, { showNext, getLabel: () => 'À revoir' });
registerSeriesKind(SERIES_KINDS.PRACTICE, { showNext, getLabel: getPracticeLabel });
