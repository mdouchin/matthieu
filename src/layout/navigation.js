/**
 * @file Barre de navigation.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { SERIES_KINDS } from '../core/constants.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { joinHtml } from '../core/text.js';
import { leaveTo } from '../learning/running-work.js';
import { SCREENS } from '../screens/registry.js';

/** Onglet d'une série selon sa sorte ; les autres séries sont sous « S'entraîner ». */
const SERIES_TABS = {
    [SERIES_KINDS.DAILY]: 'home',
    [SERIES_KINDS.PATH]: 'home',
    [SERIES_KINDS.AUTOMATISM]: 'automatisms',
};

/** Onglets, avec le tracé de leur icône dans un carré de 24. */
const TABS = [
    {
        name: 'home',
        label: 'Chapitres',
        icon: 'M4.500 6h.01M4.500 12h.01M4.500 18h.01M9.500 6H20M9.500 12H20M9.500 18H20',
        open: () => navigate('home'),
    },
    {
        name: 'choose',
        label: 'S’entraîner',
        icon: 'M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5l3.5 3.5',
        open: () => navigate('choose'),
    },
    {
        name: 'automatisms',
        label: 'Automatismes',
        icon: 'M13 3L5 13.500h6L10 21l9-11.500h-6.500z',
        open: () => navigate('automatisms'),
    },
    {
        name: 'progress',
        label: 'Progrès',
        icon: 'M5 20v-6M12 20V5M19 20v-10',
        open: () => navigate('progress'),
    },
];

/**
 * Trouve l'onglet de l'écran affiché.
 *
 * @return {string} Nom de l'onglet, ou une chaîne vide.
 */
function getCurrentTab() {
    const { screen } = store.get('route');
    if (screen === 'training') {
        return SERIES_TABS[store.get('series').kind] || 'choose';
    }
    return SCREENS[screen] ? SCREENS[screen].tab : '';
}

/** Barre de navigation, en bas sur un téléphone : <m-navigation></m-navigation>. */
class NavigationBar extends Component {
    static slices = ['route'];

    /**
     * Affiche les onglets.
     *
     * @return {string} HTML.
     */
    render() {
        const currentTab = getCurrentTab();
        const tabs = joinHtml(
            TABS,
            ({ name, label, icon }) => `
                <button data-action="openTab" data-tab="${name}" ${name === currentTab ? 'aria-current="page"' : ''}>
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
                        stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="${icon}"/>
                    </svg>
                    ${label}
                </button>`,
        );
        return `<nav class="nav" aria-label="Écrans">${tabs}</nav>`;
    }

    /**
     * Ouvre un onglet.
     *
     * @param {HTMLElement} button Onglet touché.
     * @return {void}
     */
    openTab(button) {
        leaveTo(TABS.find((tab) => tab.name === button.dataset.tab).open);
    }
}

defineComponent('m-navigation', NavigationBar);
