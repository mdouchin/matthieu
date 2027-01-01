/**
 * @file Animation qui montre une réponse écrite pas à pas, par-dessus la page.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { WRITING_DEMO } from 'matthieu:content';
import { Component, defineComponent } from '../core/component.js';
import { store } from '../core/state.js';
import { renderButton, renderDiscreetLink } from './markup.js';

/** Lien qui ouvre l'exemple : <m-demo-link></m-demo-link>. */
class DemoLink extends Component {
    /**
     * Affiche le lien.
     *
     * @return {string} HTML.
     */
    render() {
        return renderDiscreetLink('Voir un exemple', 'open');
    }

    /**
     * Ouvre l'exemple.
     *
     * @return {void}
     */
    open() {
        store.set('isDemoOpen', true);
    }
}

/**
 * Exemple animé : <m-writing-demo></m-writing-demo>, une seule fois dans la page. Il couvre
 * l'exercice sans le fermer : ce qui est déjà écrit reste en place.
 */
class WritingDemo extends Component {
    static slices = ['isDemoOpen'];

    /**
     * Ferme l'exemple avec Échap.
     *
     * @return {void}
     */
    onMount() {
        addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && store.get('isDemoOpen')) {
                this.close();
            }
        });
    }

    /**
     * Affiche l'animation.
     *
     * @return {string} HTML, vide si l'exemple est fermé.
     */
    render() {
        if (!store.get('isDemoOpen')) {
            return '';
        }
        return `
            <div class="demo" role="dialog" aria-modal="true" aria-label="Exemple de réponse">
                <p><b>abc</b> pour les mots, <b>Entrée</b> à chaque ligne, <b>Valider</b> à la fin.</p>
                <img src="${WRITING_DEMO}" alt="Une équation résolue ligne à ligne : une phrase, le discriminant, une erreur signalée puis corrigée, et les deux solutions dans la dernière phrase.">
                ${renderButton('Fermer l’exemple', 'close')}
            </div>`;
    }

    /**
     * Place le curseur sur le bouton de fermeture à l'ouverture.
     *
     * @return {void}
     */
    afterRender() {
        const button = this.find('[data-action=close]');
        if (button) {
            button.focus({ preventScroll: true });
        }
    }

    /**
     * Ferme l'exemple, et rend le curseur au lien qui l'a ouvert.
     *
     * @return {void}
     */
    close() {
        store.set('isDemoOpen', false);
        const link = document.querySelector('m-demo-link button');
        if (link) {
            link.focus({ preventScroll: true });
        }
    }
}

defineComponent('m-demo-link', DemoLink);
defineComponent('m-writing-demo', WritingDemo);
