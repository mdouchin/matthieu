/**
 * @file Bouton qui efface la progression, à toucher deux fois.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { eraseProgress } from '../../learning/backup.js';

/** Temps laissé pour confirmer, en millisecondes. */
const CONFIRMATION_DELAY = 5000;

/** Bouton qui efface la progression, à toucher deux fois. */
class EraseButton extends Component {
    state = { isArmed: false };

    /**
     * Affiche le bouton, ou la demande de confirmation.
     *
     * @return {string} HTML.
     */
    render() {
        const label = this.state.isArmed
            ? 'Tout effacer, tests compris ? Touchez pour confirmer'
            : 'Effacer ma progression';
        return renderButton(label, 'erase', 'alt');
    }

    /**
     * Annule la demande quand on quitte l'écran.
     *
     * @return {void}
     */
    onUnmount() {
        clearTimeout(this.timer);
    }

    /**
     * Demande une confirmation, puis efface tout.
     *
     * @return {void}
     */
    erase() {
        clearTimeout(this.timer);
        if (this.state.isArmed) {
            eraseProgress();
            navigate('progress');
            return;
        }
        this.setState({ isArmed: true });
        this.timer = setTimeout(() => this.setState({ isArmed: false }), CONFIRMATION_DELAY);
    }
}

defineComponent('m-erase-button', EraseButton);
