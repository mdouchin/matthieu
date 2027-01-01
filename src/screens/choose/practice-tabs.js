/**
 * @file Onglet « S'entraîner » : choix entre les exercices et les tests.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';
import { isCurrentScreen, navigate } from '../../core/router.js';
import { joinHtml } from '../../core/text.js';

const PAGES = [
    { screen: 'choose', label: 'Exercices' },
    { screen: 'tests', label: 'Tests et devoirs' },
];

/** Deux pages d'un même onglet : <m-practice-tabs></m-practice-tabs>. */
class PracticeTabs extends Component {
    /**
     * Affiche les deux pages.
     *
     * @return {string} HTML.
     */
    render() {
        const buttons = joinHtml(
            PAGES,
            ({ screen, label }) => `
                <button data-action="open" data-screen="${screen}" ${isCurrentScreen(screen) ? 'aria-current="page"' : ''}>${label}</button>`,
        );
        return `<div class="ptabs">${buttons}</div>`;
    }

    /**
     * Ouvre une page.
     *
     * @param {HTMLElement} button Page touchée.
     * @return {void}
     */
    open(button) {
        navigate(button.dataset.screen);
    }
}

defineComponent('m-practice-tabs', PracticeTabs);
