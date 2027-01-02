/**
 * @file Parcours : ce qui est acquis dans chaque leçon, et ce qui reste à faire.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ALL_CHAPTERS, isInChapter } from '../content/chapters.js';
import { SHEETS } from '../content/sheets.js';
import { LEVELS } from '../core/constants.js';
import { store } from '../core/state.js';
import {
    countByLevel,
    getLessonSteps,
    LESSON_STEPS,
    OLD_APPLY_STEP,
    sumLevels,
} from './lesson-steps.js';
import { getEntry } from './progress.js';

/** États d'une étape ou d'une leçon. */
export const STATUS = { TODO: 'todo', STARTED: 'started', FRAGILE: 'fragile', DONE: 'done' };

/** Nom affiché de chaque état. */
export const STATUS_NAMES = {
    todo: 'à faire',
    started: 'en cours',
    fragile: 'fragile',
    done: 'terminée',
};

/** Marque des états qui en ont une ; les autres montrent un numéro ou rien. */
export const STATUS_MARKS = { done: '✓', fragile: '!' };

/**
 * Dit si la dernière réponse à un exercice était juste.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Faux aussi s'il n'a jamais été vu.
 */
export function isSucceeded(exercise) {
    const entry = getEntry(exercise);
    return entry !== undefined && entry.box > 0;
}

/**
 * Dit si la dernière réponse à un exercice était fausse.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Faux aussi s'il n'a jamais été vu.
 */
function isFailed(exercise) {
    const entry = getEntry(exercise);
    return entry !== undefined && entry.box === 0;
}

/**
 * Dit si une étape a déjà été validée, par ses exercices ou par un mini-test. Une leçon terminée
 * avant la version 0.14 avait parfois « Appliquer » sans « S'exercer » : elle reste terminée.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Étape.
 * @return {boolean} Vrai même si des erreurs ont suivi.
 */
function wasValidated(sheetId, key) {
    const known = store.get('path')[sheetId] || [];
    const isOldLessonDone = known.includes(OLD_APPLY_STEP) && known.includes(LESSON_STEPS.SOLVE);
    return known.includes(key) || (key === LESSON_STEPS.TRAIN && isOldLessonDone);
}

/**
 * Compte les réussites de « S'exercer », niveau par niveau.
 *
 * @param {LessonStep} step Étape.
 * @return {Object<string, number>} Nombre par niveau, au plus égal à ce qui est demandé.
 */
export function countLevelSuccesses({ exercises, quotas }) {
    const counts = countByLevel(exercises.filter(isSucceeded));
    return Object.fromEntries(
        LEVELS.map((level) => [level, Math.min(quotas[level], counts[level])]),
    );
}

/**
 * Compte les exercices réussis d'une étape.
 *
 * @param {string} sheetId Fiche.
 * @param {LessonStep} step Étape.
 * @return {number} Nombre, au plus égal à l'objectif.
 */
export function countSuccesses(sheetId, step) {
    if (step.key === LESSON_STEPS.READ) {
        return store.get('readSheets')[sheetId] ? 1 : 0;
    }
    if (step.quotas) {
        return sumLevels(countLevelSuccesses(step));
    }
    return Math.min(step.goal, step.exercises.filter(isSucceeded).length);
}

/**
 * Donne l'état d'une étape. Une étape validée devient fragile quand une erreur la fait repasser
 * sous son objectif.
 *
 * @param {string} sheetId Fiche.
 * @param {LessonStep} step Étape.
 * @return {string} État (voir STATUS).
 */
export function getStepStatus(sheetId, step) {
    const count = countSuccesses(sheetId, step);
    if (count >= step.goal) {
        return STATUS.DONE;
    }
    const hasFailures = step.exercises.some(isFailed);
    if (wasValidated(sheetId, step.key)) {
        return hasFailures ? STATUS.FRAGILE : STATUS.DONE;
    }
    return count || hasFailures ? STATUS.STARTED : STATUS.TODO;
}

/**
 * Donne l'état d'une leçon.
 *
 * @param {string} sheetId Fiche.
 * @return {string} État (voir STATUS).
 */
export function getLessonStatus(sheetId) {
    const statuses = getLessonSteps(sheetId).map((step) => getStepStatus(sheetId, step));
    if (statuses.includes(STATUS.FRAGILE)) {
        return STATUS.FRAGILE;
    }
    if (statuses.every((status) => status === STATUS.DONE)) {
        return STATUS.DONE;
    }
    return statuses.every((status) => status === STATUS.TODO) ? STATUS.TODO : STATUS.STARTED;
}

/**
 * Dit si une étape n'a encore jamais été validée. Une étape devenue fragile l'a été : ce sont les
 * révisions qui la consolident, et elle n'empêche pas d'avancer.
 *
 * @param {string} sheetId Fiche.
 * @param {LessonStep} step Étape.
 * @return {boolean} Vrai si elle est à faire ou en cours.
 */
function isStepPending(sheetId, step) {
    return [STATUS.TODO, STATUS.STARTED].includes(getStepStatus(sheetId, step));
}

/**
 * Liste les étapes d'une leçon qui restent à valider.
 *
 * @param {string} sheetId Fiche.
 * @return {LessonStep[]} Étapes, dans l'ordre.
 */
export function listPendingSteps(sheetId) {
    return getLessonSteps(sheetId).filter((step) => isStepPending(sheetId, step));
}

/**
 * Liste les étapes qui manquent avant une autre. Relire une leçon ne se vérifie pas : seules
 * comptent les étapes avec des exercices.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Étape que l'on veut faire.
 * @return {LessonStep[]} Étapes sautées.
 */
export function listSkippedSteps(sheetId, key) {
    const steps = getLessonSteps(sheetId);
    const rank = steps.findIndex((step) => step.key === key);
    return steps
        .slice(0, rank)
        .filter((step) => step.exercises.length > 0 && isStepPending(sheetId, step));
}

/**
 * Trouve la leçon à travailler : la première, dans l'ordre du cours, qui a une étape à valider.
 *
 * @param {string} [chapter] Chapitre, ou ALL_CHAPTERS.
 * @return {import('../content/sheets.js').Sheet|undefined} Fiche, ou rien si tout est validé.
 */
export function findNextLesson(chapter = ALL_CHAPTERS) {
    return SHEETS.find(
        (sheet) => isInChapter(sheet, chapter) && listPendingSteps(sheet.id).length > 0,
    );
}

/**
 * Compte les leçons terminées : toutes leurs étapes ont été validées, même si l'une est devenue
 * fragile depuis.
 *
 * @param {import('../content/sheets.js').Sheet[]} sheets Leçons.
 * @return {number} Nombre.
 */
export function countFinishedLessons(sheets) {
    return sheets.filter(({ id }) => listPendingSteps(id).length === 0).length;
}

/**
 * Retient qu'une étape est validée.
 *
 * @param {string} sheetId Fiche.
 * @param {string[]} keys Étapes.
 * @return {void}
 */
export function validateSteps(sheetId, keys) {
    const known = store.get('path')[sheetId] || [];
    const added = keys.filter((key) => !known.includes(key));
    if (added.length) {
        store.patch('path', { [sheetId]: [...known, ...added] });
    }
}

/**
 * Met le parcours à jour après une réponse, d'où qu'elle vienne.
 *
 * @param {string} sheetId Fiche de l'exercice.
 * @return {void}
 */
export function updateLesson(sheetId) {
    const steps = getLessonSteps(sheetId);
    if (steps) {
        const reached = steps.filter((step) => countSuccesses(sheetId, step) >= step.goal);
        validateSteps(
            sheetId,
            reached.map(({ key }) => key),
        );
    }
}
