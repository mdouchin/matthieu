/**
 * @file Parcours : les étapes de chaque leçon, et ce qui est acquis.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ALL_CHAPTERS, isInChapter } from '../content/chapters.js';
import { CHECKS, FORMULAS, isLong } from '../content/exercises.js';
import { getSheetExercises, SHEETS } from '../content/sheets.js';
import { LEVELS } from '../core/constants.js';
import { store } from '../core/state.js';
import { getEntry } from './progress.js';

/**
 * Étapes d'une leçon, dans l'ordre. Ces noms sont enregistrés : ne pas les changer.
 */
export const LESSON_STEPS = {
    READ: 'read',
    FORMULAS: 'formulas',
    TRAIN: 'train',
    SOLVE: 'solve',
};

/**
 * Ancienne étape, réunie à TRAIN depuis la version 0.14. Son nom reste dans les parcours enregistrés
 * et ne doit pas resservir.
 */
export const OLD_APPLY_STEP = 'apply';

/** Nom de chaque étape, et ce que l'on y fait. */
export const STEP_TEXTS = {
    read: { name: 'Lire', task: 'La leçon et ses exemples' },
    formulas: { name: 'Formules', task: 'À retrouver par cœur, sans la fiche' },
    train: { name: 'S’exercer', task: 'Du plus simple au plus dur' },
    solve: { name: 'Problèmes', task: 'Des situations guidées, et des démonstrations' },
};

/** États d'une étape ou d'une leçon. */
export const STATUS = { TODO: 'todo', STARTED: 'started', FRAGILE: 'fragile', DONE: 'done' };

/** Nom affiché de chaque état. */
export const STATUS_NAMES = {
    todo: 'à faire',
    started: 'en cours',
    fragile: 'fragile',
    done: 'acquis',
};

/** Marque des états qui en ont une ; les autres montrent un numéro ou rien. */
export const STATUS_MARKS = { done: '✓', fragile: '!' };

/** Problèmes et démonstrations à réussir. Les formules, elles, doivent toutes être sues. */
const SOLVE_GOAL = 2;

/** Exercices à réussir pour « S'exercer », de chaque niveau. */
const TRAIN_QUOTAS = { bases: 2, methodes: 2, defis: 1 };

/** Une leçon où un niveau manque demande au moins ce nombre de réussites, s'il y a de quoi. */
const MIN_TRAIN_GOAL = 3;

/**
 * @typedef {Object} LessonStep Étape d'une leçon.
 * @property {string} key Nom (voir LESSON_STEPS).
 * @property {import('../content/exercises.js').Exercise[]} exercises Exercices, du plus simple au
 *     plus difficile.
 * @property {number} goal Nombre d'exercices à réussir.
 * @property {Object<string, number>} [quotas] Pour « S'exercer », ce nombre par niveau.
 */

/**
 * Répartit les exercices d'une fiche : les courts, du plus simple au plus dur, puis les longs.
 *
 * @param {import('../content/sheets.js').Sheet} sheet Fiche.
 * @return {Object<string, import('../content/exercises.js').Exercise[]>} Exercices par étape.
 */
function splitExercises(sheet) {
    const exercises = getSheetExercises(sheet);
    const long = exercises.filter(isLong);
    return {
        formulas: FORMULAS.filter((formula) => formula.sheet === sheet.id),
        train: LEVELS.flatMap((level) =>
            exercises.filter((item) => item.level === level && !isLong(item)),
        ),
        solve: ['problem', 'proof'].flatMap((type) => long.filter((item) => item.type === type)),
    };
}

/**
 * Compte ce qu'il faut réussir à chaque niveau. Si un niveau manque d'exercices, les autres
 * complètent jusqu'au minimum, en commençant par le plus simple.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices courts d'une leçon.
 * @return {Object<string, number>} Nombre par niveau.
 */
function computeQuotas(exercises) {
    const available = countByLevel(exercises);
    const quotas = {};
    for (const level of LEVELS) {
        quotas[level] = Math.min(TRAIN_QUOTAS[level], available[level]);
    }
    let missing = MIN_TRAIN_GOAL - sumLevels(quotas);
    for (const level of LEVELS) {
        const added = Math.max(0, Math.min(missing, available[level] - quotas[level]));
        quotas[level] += added;
        missing -= added;
    }
    return quotas;
}

/**
 * Compte des exercices par niveau.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices.
 * @return {Object<string, number>} Nombre par niveau.
 */
function countByLevel(exercises) {
    return Object.fromEntries(
        LEVELS.map((level) => [level, exercises.filter((item) => item.level === level).length]),
    );
}

/**
 * Ajoute les nombres de chaque niveau.
 *
 * @param {Object<string, number>} counts Nombre par niveau.
 * @return {number} Total.
 */
function sumLevels(counts) {
    return LEVELS.reduce((total, level) => total + counts[level], 0);
}

/**
 * Crée une étape avec des exercices.
 *
 * @param {string} key Nom.
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices.
 * @return {LessonStep} Étape.
 */
function createStep(key, exercises) {
    if (key === LESSON_STEPS.TRAIN) {
        const quotas = computeQuotas(exercises);
        return { key, exercises, goal: sumLevels(quotas), quotas };
    }
    const maximum = key === LESSON_STEPS.SOLVE ? SOLVE_GOAL : Infinity;
    return { key, exercises, goal: Math.min(maximum, exercises.length) };
}

/**
 * Compose les étapes d'une leçon. Une étape sans exercice n'existe pas.
 *
 * @param {import('../content/sheets.js').Sheet} sheet Fiche.
 * @return {LessonStep[]} Étapes, dans l'ordre.
 */
function createSteps(sheet) {
    const steps = Object.entries(splitExercises(sheet))
        .filter(([, exercises]) => exercises.length > 0)
        .map(([key, exercises]) => createStep(key, exercises));
    return [{ key: LESSON_STEPS.READ, exercises: [], goal: 1 }, ...steps];
}

/** Étapes de chaque leçon, calculées une seule fois. */
const STEPS_BY_SHEET = new Map(SHEETS.map((sheet) => [sheet.id, createSteps(sheet)]));

/**
 * Donne les étapes d'une leçon.
 *
 * @param {string} sheetId Fiche.
 * @return {LessonStep[]} Étapes.
 */
export function getLessonSteps(sheetId) {
    return STEPS_BY_SHEET.get(sheetId);
}

/**
 * Trouve une étape.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Nom de l'étape.
 * @return {LessonStep|undefined} Étape, si la leçon en a une de ce nom.
 */
export function getLessonStep(sheetId, key) {
    return getLessonSteps(sheetId).find((step) => step.key === key);
}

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

/**
 * Liste les questions du bilan de départ d'un chapitre.
 *
 * @param {string} chapter Chapitre.
 * @return {import('../content/exercises.js').Exercise[]} Questions.
 */
export function listChecks(chapter) {
    return CHECKS.filter((check) => check.chapter === chapter);
}

/**
 * Donne les résultats du bilan de départ.
 *
 * @param {string} chapter Chapitre.
 * @return {{known: Object[], missing: Object[]}|null} Notions sues et à revoir, ou null si le bilan
 *     n'est pas fait.
 */
export function getCheckResults(chapter) {
    const checks = listChecks(chapter);
    const results = store.get('checks');
    if (!checks.length || !checks.every(({ id }) => id in results)) {
        return null;
    }
    return {
        known: checks.filter(({ id }) => results[id]),
        missing: checks.filter(({ id }) => !results[id]),
    };
}
