/**
 * @file Barre de navigation.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { SERIES_KINDS } from '../core/constants.js';
import { navigate, openSheetsTab } from '../core/router.js';
import { store } from '../core/state.js';
import { joinHtml } from '../core/text.js';
import { SCREENS } from '../screens/registry.js';

/** Onglet d'une série selon sa sorte ; les autres séries sont sous « S'exercer ». */
const SERIES_TABS = { [SERIES_KINDS.DAILY]: 'home', [SERIES_KINDS.TEST]: 'tests' };

/** Onglets, avec le tracé de leur icône dans un carré de 24. */
const TABS = [
    {
        name: 'home',
        label: 'Accueil',
        icon: 'M3.5 11.5L12 4l8.5 7.5M6 9.5V20h12V9.5M10 20v-5.5h4V20',
        open: () => navigate('home'),
    },
    {
        name: 'choose',
        label: 'S’exercer',
        icon: 'M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5l3.5 3.5',
        open: () => navigate('choose'),
    },
    {
        name: 'sheets',
        label: 'Apprendre',
        icon: 'M12 6.5c-3-2-6-2-9-1v13c3-1 6-1 9 1c3-2 6-2 9-1v-13c-3-1-6-1-9 1zM12 6.5v13',
        open: openSheetsTab,
    },
    {
        name: 'tests',
        label: 'Tests',
        icon: 'M12 3a9 9 0 1 0 .01 0M8 12.5l3 3l5.5-6.5',
        open: () => navigate('tests'),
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
        TABS.find((tab) => tab.name === button.dataset.tab).open();
    }
}

defineComponent('m-navigation', NavigationBar);
