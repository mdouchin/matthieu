/**
 * @file Bouton qui passe du thème clair au thème sombre.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { toggleTheme } from '../core/theme.js';

const MOON = '<path d="M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>';

const SUN = `
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>`;

/**
 * Bouton qui passe du thème clair au thème sombre : <m-theme-button></m-theme-button>. La
 * feuille de style montre la lune ou le soleil selon le thème affiché.
 */
class ThemeButton extends Component {
    /**
     * Affiche le bouton.
     *
     * @return {string} HTML.
     */
    render() {
        const icons = [
            ['to-dark', MOON],
            ['to-light', SUN],
        ].map(
            ([name, content]) => `
                <svg class="${name}" viewBox="0 0 24 24" width="22" height="22" fill="none"
                    stroke="currentColor" stroke-width="2.4" stroke-linecap="round"
                    stroke-linejoin="round" aria-hidden="true">${content}</svg>`,
        );
        const label = 'Thème clair ou sombre';
        return `
            <button class="fs" data-action="toggle" aria-label="${label}" title="${label}">
                ${icons.join('')}
            </button>`;
    }

    /**
     * Change de thème.
     *
     * @return {void}
     */
    toggle() {
        toggleTheme();
    }
}

defineComponent('m-theme-button', ThemeButton);
