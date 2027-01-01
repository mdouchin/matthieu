/**
 * @file Démarrage de l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import './components/index.js';
import './exercises/index.js';
import './layout/index.js';
import './screens/index.js';
import { followKeyboardChoice } from './core/keyboard-choice.js';
import { enableKeyboardShortcuts } from './core/keyboard.js';
import { showToast } from './core/notifications.js';
import { findSliceByKey, loadSlice, persistChanges } from './core/persistence.js';
import { keepOffline } from './core/offline.js';
import { navigate } from './core/router.js';
import { store } from './core/state.js';
import { followTheme } from './core/theme.js';
import { followSeries } from './learning/saved-series.js';
import { exposeForTests } from './debug.js';
import { getPageFamily } from './screens/registry.js';
import { isNewcomer } from './screens/help/welcome.js';

/** Tranches relues quand un autre onglet les change. */
const SHARED_SLICES = ['progress', 'journal', 'tests'];

/**
 * Donne à la page la couleur de l'exercice ou de l'écran.
 *
 * @return {void}
 */
function applyPageColor() {
    document.body.className = `f-${getPageFamily()}`;
}

/**
 * Reprend ce que l'application vient d'enregistrer dans un autre onglet.
 *
 * @param {StorageEvent} event Changement dans la mémoire du navigateur.
 * @return {void}
 */
function followOtherTabs(event) {
    const slice = findSliceByKey(event.key);
    if (SHARED_SLICES.includes(slice)) {
        store.set(slice, loadSlice(slice));
    }
}

/**
 * Ouvre le premier écran.
 *
 * @return {void}
 */
function openFirstScreen() {
    if (location.hash === '#test') {
        navigate('dataCheck');
    } else if (isNewcomer()) {
        navigate('welcome', { step: 0 });
    } else {
        navigate('home');
    }
}

/**
 * Démarre l'application.
 *
 * @return {void}
 */
function startApplication() {
    persistChanges(store, () => {
        showToast(
            'Votre progression ne peut pas être enregistrée : mémoire du navigateur pleine ou navigation privée.',
            9000,
        );
    });
    followTheme();
    followKeyboardChoice();
    followSeries();
    enableKeyboardShortcuts();
    store.subscribe(['route', 'series'], applyPageColor);
    window.addEventListener('storage', followOtherTabs);
    document.querySelector('main').innerHTML = `
        <m-navigation></m-navigation>
        <m-page-header></m-page-header>
        <m-screen-outlet class="card"></m-screen-outlet>
        <m-hint></m-hint>
        <m-toast></m-toast>
        <m-math-keyboard></m-math-keyboard>
        <m-writing-demo></m-writing-demo>
        <m-dialog></m-dialog>`;
    openFirstScreen();
    keepOffline();
    exposeForTests();
}

startApplication();
