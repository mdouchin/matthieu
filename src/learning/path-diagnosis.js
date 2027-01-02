/**
 * @file Recherche de ce qui manque après une série du parcours.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { LEVELS } from '../core/constants.js';
import { getStepStatus, listSkippedSteps, STATUS } from './path.js';
import { getLessonStep, LESSON_STEPS } from './lesson-steps.js';

/** Buts possibles d'une série du parcours. */
export const PATH_MODES = { STEP: 'step', SKIP: 'skip', CHECK: 'check' };

/**
 * Dit si une étape existe et n'est pas acquise.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Étape.
 * @return {boolean} Vrai s'il faut encore la travailler.
 */
function isMissing(sheetId, key) {
    const step = getLessonStep(sheetId, key);
    return Boolean(step) && getStepStatus(sheetId, step) !== STATUS.DONE;
}

/**
 * Dit si une erreur a été faite dans une étape pendant la série.
 *
 * @param {Object} path But et réponses de la série.
 * @param {string} key Étape.
 * @return {boolean} Vrai si une première réponse était fausse.
 */
function hasFailedIn({ sheetId, firstTries }, key) {
    const step = getLessonStep(sheetId, key);
    return Boolean(step) && step.exercises.some(({ id }) => firstTries[id] === false);
}

/**
 * Dit si un exercice du premier niveau a été raté dans « S'exercer ».
 *
 * @param {Object} path But et réponses de la série.
 * @return {boolean} Vrai si une première réponse était fausse.
 */
function hasFailedBasics({ sheetId, firstTries }) {
    const { exercises } = getLessonStep(sheetId, LESSON_STEPS.TRAIN);
    return exercises.some(({ id, level }) => level === LEVELS[0] && firstTries[id] === false);
}

/**
 * Cherche ce qui manque après une série où l'étape n'est pas validée : la formule, son
 * application, la méthode, ou la leçon elle-même.
 *
 * @param {Object} path But et réponses de la série.
 * @return {{key: string, reason: string}|null} Étape à reprendre et raison, ou null si tout va bien.
 */
export function diagnose(path) {
    const { mode, sheetId, stepKey } = path;
    const { READ, FORMULAS, TRAIN, SOLVE } = LESSON_STEPS;
    if (mode === PATH_MODES.SKIP) {
        const failed = listSkippedSteps(sheetId, stepKey).find(({ key }) => hasFailedIn(path, key));
        return failed ? { key: failed.key, reason: 'skip' } : null;
    }
    if (!isMissing(sheetId, stepKey)) {
        return null;
    }
    if (stepKey === FORMULAS || !hasFailedIn(path, stepKey)) {
        return { key: stepKey, reason: 'again' };
    }
    if (hasFailedIn(path, FORMULAS)) {
        return { key: FORMULAS, reason: 'formulas' };
    }
    if (stepKey === TRAIN && hasFailedBasics(path)) {
        return { key: READ, reason: 'read' };
    }
    if (stepKey === SOLVE && isMissing(sheetId, TRAIN)) {
        return { key: TRAIN, reason: 'train' };
    }
    return { key: stepKey, reason: 'method' };
}
