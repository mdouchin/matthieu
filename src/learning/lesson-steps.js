/**
 * @file Étapes de chaque leçon : lire, retenir les formules, s’exercer, résoudre des problèmes.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { FORMULAS, isLong } from '../content/exercises.js';
import { getSheetExercises, SHEETS } from '../content/sheets.js';
import { LEVELS } from '../core/constants.js';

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

/**
 * @typedef {Object} LessonStep Étape d'une leçon.
 * @property {string} key Nom (voir LESSON_STEPS).
 * @property {import('../content/exercises.js').Exercise[]} exercises Exercices, du plus simple au
 *     plus difficile.
 * @property {number} goal Nombre d'exercices à réussir.
 * @property {Object<string, number>} [quotas] Pour « S'exercer », ce nombre par niveau.
 */

/** Problèmes et démonstrations à réussir. Les formules, elles, doivent toutes être sues. */
const SOLVE_GOAL = 2;

/** Exercices à réussir pour « S'exercer », de chaque niveau. */
const TRAIN_QUOTAS = { bases: 2, methodes: 2, defis: 1 };

/** Une leçon où un niveau manque demande au moins ce nombre de réussites, s'il y a de quoi. */
const MIN_TRAIN_GOAL = 3;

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
export function countByLevel(exercises) {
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
export function sumLevels(counts) {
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
