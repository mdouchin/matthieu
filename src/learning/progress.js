/**
 * @file Progression : répétition espacée de Leitner.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { COLD_DELAY, LEARNED_BOX, MINUTE, REVIEW_DELAYS } from '../core/constants.js';
import { store } from '../core/state.js';
import { isLong } from '../content/exercises.js';
import { logAnswer } from './journal.js';

/**
 * @typedef {Object} ProgressEntry État d'un exercice déjà vu.
 * @property {number} box Boîte de Leitner, de 0 (raté) à 6.
 * @property {number} dueAt Date de la prochaine révision.
 * @property {number} seenAt Date de la dernière réponse.
 * @property {number} cold Réussite « à froid » : 1 ou 0.
 */

/**
 * Lit l'état d'un exercice.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {ProgressEntry|undefined} Son état, ou undefined s'il n'a jamais été vu.
 */
export function getEntry(exercise) {
    return store.get('progress')[exercise.id];
}

/**
 * Dit si un exercice a déjà été vu.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Vrai s'il a déjà reçu une réponse.
 */
export function hasBeenSeen(exercise) {
    return getEntry(exercise) !== undefined;
}

/**
 * Dit si un exercice est acquis.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Vrai après deux ou trois bonnes réponses espacées.
 */
export function isAcquired(exercise) {
    const entry = getEntry(exercise);
    return entry !== undefined && entry.box >= LEARNED_BOX;
}

/**
 * Dit si la date de révision d'un exercice est passée.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Vrai s'il faut le revoir.
 */
export function isRipe(exercise) {
    const entry = getEntry(exercise);
    return entry !== undefined && entry.dueAt <= Date.now();
}

/**
 * Dit si un exercice entre dans les révisions générales.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Vrai s'il faut le revoir et qu'il n'est pas long.
 */
export function isDue(exercise) {
    return !isLong(exercise) && isRipe(exercise);
}

/**
 * Crée l'état d'un exercice. La date de révision découle toujours de la boîte.
 *
 * @param {number} box Boîte.
 * @param {number} cold Réussite « à froid ».
 * @return {ProgressEntry} L'état.
 */
function createEntry(box, cold) {
    const now = Date.now();
    return { box, dueAt: now + REVIEW_DELAYS[box] * MINUTE, seenAt: now, cold };
}

/**
 * Calcule la réussite « à froid » après une réponse.
 * Un rattrapage immédiat ne compte pas : seule compte une réponse après 12 heures.
 *
 * @param {ProgressEntry|undefined} entry État précédent.
 * @param {boolean} isCorrect Vrai si la réponse est juste.
 * @return {number} Nouvelle réussite « à froid ».
 */
function computeColdResult(entry, isCorrect) {
    if (!isCorrect) {
        return 0;
    }
    if (!entry || Date.now() - (entry.seenAt || 0) > COLD_DELAY) {
        return 1;
    }
    return entry.cold;
}

/**
 * Enregistre une réponse dans la progression et dans le journal.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @param {boolean} isCorrect Vrai si la réponse est juste.
 * @param {number} [startingBox] Boîte de départ d'un exercice jamais vu ; 0 juste après la
 *     lecture du cours, car réussir aussitôt prouve moins.
 * @return {void}
 */
export function recordAnswer(exercise, isCorrect, startingBox = 1) {
    const entry = getEntry(exercise);
    const previousBox = entry ? entry.box : startingBox;
    const box = isCorrect ? Math.min(previousBox + 1, REVIEW_DELAYS.length - 1) : 0;
    const cold = computeColdResult(entry, isCorrect);
    store.update('progress', (progress) => {
        progress[exercise.id] = createEntry(box, cold);
    });
    logAnswer(isCorrect);
}
