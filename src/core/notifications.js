/**
 * @file Courts messages à l’écran.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { store } from './state.js';

/** Durée d'affichage, en millisecondes. */
const DEFAULT_DURATION = 4000;

/**
 * Affiche un court message en bas de l'écran.
 *
 * @param {string} text Message.
 * @param {number} [duration] Durée d'affichage, en millisecondes.
 * @return {void}
 */
export function showToast(text, duration = DEFAULT_DURATION) {
    store.set('toast', { text, duration });
}
