/**
 * @file Bouton « Plein écran », absent si le navigateur ne le permet pas (iPhone, par exemple).
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { showToast } from '../core/notifications.js';

/**
 * Bouton « Plein écran », absent si le navigateur ne le permet pas (iPhone, par exemple) :
 * <m-fullscreen-button></m-fullscreen-button>.
 */
class FullscreenButton extends Component {
    /**
     * Suit les entrées et sorties du plein écran, y compris au clavier.
     *
     * @return {void}
     */
    onMount() {
        this.handleChange = () => this.refresh();
        document.addEventListener('fullscreenchange', this.handleChange);
    }

    /**
     * Arrête le suivi.
     *
     * @return {void}
     */
    onUnmount() {
        document.removeEventListener('fullscreenchange', this.handleChange);
    }

    /**
     * Affiche le bouton.
     *
     * @return {string} HTML.
     */
    render() {
        if (!document.fullscreenEnabled) {
            return '';
        }
        const isFullscreen = Boolean(document.fullscreenElement);
        const label = isFullscreen ? 'Quitter le plein écran' : 'Plein écran';
        const path = isFullscreen
            ? 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5'
            : 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5';
        return `
            <button class="fs" data-action="toggle" aria-label="${label}" title="${label}">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
                    stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="${path}"/>
                </svg>
            </button>`;
    }

    /**
     * Entre en plein écran, ou en sort.
     *
     * @return {Promise<void>}
     */
    async toggle() {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else {
                await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
            }
        } catch {
            showToast('Le navigateur a refusé le plein écran ici.');
        }
    }
}

defineComponent('m-fullscreen-button', FullscreenButton);
