/**
 * @file Travaux à reprendre ou à abandonner.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { escapeHtml, joinHtml } from '../core/text.js';
import { getRunningWork } from '../learning/running-work.js';
import { renderRow } from './row.js';

/** Travaux en cours : <m-running-work kinds="exam test"></m-running-work>. */
class RunningWork extends Component {
    /**
     * Affiche une ligne par travail : la toucher le reprend, sa croix l'abandonne.
     *
     * @return {string} HTML, vide si rien n'est commencé.
     */
    render() {
        const works = this.getAttribute('kinds').split(' ').map(getRunningWork).filter(Boolean);
        return joinHtml(
            works,
            ({ kind, title, noun, details }) => `
                <div class="ongoing" data-kind="${kind}">
                    ${renderRow('resume', title, escapeHtml(details))}
                    <button class="drop" data-action="drop" aria-label="Abandonner ${noun}">✕</button>
                </div>`,
        );
    }

    /**
     * Trouve le travail d'une ligne.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {import('../learning/running-work.js').Work} Travail.
     */
    findWork(button) {
        return getRunningWork(button.closest('.ongoing').dataset.kind);
    }

    /**
     * Reprend un travail.
     *
     * @param {HTMLElement} button Ligne touchée.
     * @return {void}
     */
    resume(button) {
        this.findWork(button).resume();
    }

    /**
     * Abandonne un travail, au deuxième appui.
     *
     * @param {HTMLElement} button Croix touchée.
     * @return {void}
     */
    drop(button) {
        if (!button.dataset.isConfirmed) {
            button.dataset.isConfirmed = 'true';
            button.textContent = 'Abandonner ?';
            return;
        }
        this.findWork(button).discard();
        this.refresh();
    }
}

defineComponent('m-running-work', RunningWork);
