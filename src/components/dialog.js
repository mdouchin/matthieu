/**
 * @file Question posée par-dessus la page, avec deux ou trois réponses.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { store } from '../core/state.js';
import { escapeHtml, joinHtml } from '../core/text.js';

/**
 * Boîte de dialogue : <m-dialog></m-dialog>, une seule fois dans la page. Elle affiche la tranche
 * `dialog` : `title`, `text`, et `buttons` avec `label`, `run`, `variant` et `needsConfirmation`.
 */
class Dialog extends Component {
    static slices = ['dialog'];

    /**
     * Ferme avec Échap, et garde le curseur dans la boîte.
     *
     * @return {void}
     */
    onMount() {
        addEventListener('keydown', (event) => {
            if (!store.get('dialog')) {
                return;
            }
            if (event.key === 'Escape') {
                this.close();
            }
            if (event.key === 'Tab') {
                this.moveFocus(event);
            }
        });
    }

    /**
     * Affiche la question.
     *
     * @return {string} HTML, vide s'il n'y en a pas.
     */
    render() {
        const dialog = store.get('dialog');
        if (!dialog) {
            return '';
        }
        const buttons = joinHtml(
            dialog.buttons,
            ({ label, variant = '' }, index) =>
                `<button class="next ${variant}" data-action="choose" data-index="${index}">${label}</button>`,
        );
        return `
            <div class="veil">
                <div class="ask" role="alertdialog" aria-modal="true" aria-labelledby="ask-title" aria-describedby="ask-text">
                    <h2 id="ask-title">${dialog.title}</h2>
                    <p id="ask-text">${escapeHtml(dialog.text)}</p>
                    ${buttons}
                </div>
            </div>`;
    }

    /**
     * Place le curseur sur la première réponse.
     *
     * @return {void}
     */
    afterRender() {
        const button = this.find('.next');
        if (button) {
            button.focus({ preventScroll: true });
        }
    }

    /**
     * Passe d'un bouton à l'autre sans sortir de la boîte.
     *
     * @param {KeyboardEvent} event Touche Tab.
     * @return {void}
     */
    moveFocus(event) {
        event.preventDefault();
        const buttons = [...this.querySelectorAll('.next')];
        const step = event.shiftKey ? -1 : 1;
        const index = buttons.indexOf(document.activeElement) + step;
        buttons[(index + buttons.length) % buttons.length].focus();
    }

    /**
     * Ferme la boîte, puis suit la réponse. Une réponse qui efface un travail se touche deux fois.
     *
     * @param {HTMLElement} button Réponse touchée.
     * @return {void}
     */
    choose(button) {
        const { run, needsConfirmation } = store.get('dialog').buttons[button.dataset.index];
        if (needsConfirmation && !button.dataset.isConfirmed) {
            button.dataset.isConfirmed = 'true';
            button.textContent = 'Vos réponses seront perdues. Abandonner ?';
            return;
        }
        this.close();
        run();
    }

    /**
     * Ferme la boîte sans rien changer.
     *
     * @return {void}
     */
    close() {
        store.set('dialog', null);
    }
}

defineComponent('m-dialog', Dialog);
