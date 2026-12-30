/**
 * @file Thème clair ou sombre.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { store } from './state.js';

const DARK_SCHEME = '(prefers-color-scheme: dark)';

/**
 * Donne le thème de l'appareil : celui du site qui affiche la page, sinon celui du système.
 *
 * @return {string} « dark » ou « light ».
 */
function getDeviceTheme() {
    const { theme } = document.documentElement.dataset;
    if (theme === 'dark' || theme === 'light') {
        return theme;
    }
    return matchMedia(DARK_SCHEME).matches ? 'dark' : 'light';
}

/**
 * Dit si la page est sombre : le choix de l'utilisateur, sinon le thème de l'appareil.
 *
 * @return {boolean} Vrai pour des couleurs sombres.
 */
export function isDark() {
    return (store.get('colorTheme') || getDeviceTheme()) === 'dark';
}

/**
 * Passe du clair au sombre, ou l'inverse. Un choix identique au thème de l'appareil n'est pas
 * retenu : la page recommence alors à suivre l'appareil.
 *
 * @return {void}
 */
export function toggleTheme() {
    const theme = isDark() ? 'light' : 'dark';
    store.set('colorTheme', theme === getDeviceTheme() ? '' : theme);
}

/**
 * Pose ou retire la classe « dark », que suivent les feuilles de style.
 *
 * @return {void}
 */
function applyTheme() {
    document.documentElement.classList.toggle('dark', isDark());
}

/**
 * Applique le thème et suit ses changements.
 *
 * @return {void}
 */
export function followTheme() {
    applyTheme();
    store.subscribe(['colorTheme'], applyTheme);
    matchMedia(DARK_SCHEME).addEventListener('change', applyTheme);
    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
}
