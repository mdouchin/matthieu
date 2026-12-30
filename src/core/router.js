/**
 * @file Passage d’un écran à l’autre.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { store } from './state.js';

/** Écrans regroupés sous l'onglet « Parcours ». */
const PATH_SCREENS = ['path', 'summary', 'sheets', 'sheet'];

/** Menu où revient chaque écran quand on touche de nouveau l'onglet. */
const PARENT_SCREENS = { summary: 'path', sheet: 'path', sheets: 'path' };

/**
 * Affiche un écran.
 *
 * @param {string} screen Nom de l'écran (voir screens/registry.js).
 * @param {Object} [options] Valeurs utiles à l'écran, par exemple l'identifiant d'une fiche.
 * @return {void}
 */
export function navigate(screen, options = {}) {
    if (PATH_SCREENS.includes(screen)) {
        store.set('pathRoute', { screen, options });
    }
    store.set('hint', '');
    store.set('route', { screen, options });
    scrollTo(0, options.scroll || 0);
}

/**
 * Dit si un écran est affiché.
 *
 * @param {string} screen Nom de l'écran.
 * @return {boolean} Vrai si c'est l'écran actuel.
 */
export function isCurrentScreen(screen) {
    return store.get('route').screen === screen;
}

/**
 * Ouvre l'onglet « Parcours » : au dernier endroit consulté, ou au menu si l'on y est déjà.
 *
 * @return {void}
 */
export function openPathTab() {
    const { screen } = store.get('route');
    if (!PATH_SCREENS.includes(screen)) {
        const { screen: lastScreen, options } = store.get('pathRoute');
        navigate(lastScreen, options);
        return;
    }
    navigate(PARENT_SCREENS[screen] || screen);
}
