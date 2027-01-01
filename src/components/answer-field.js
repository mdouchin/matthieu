/**
 * @file Base des champs où l'on tape une réponse.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { Component } from '../core/component.js';
import { store } from '../core/state.js';
import { renderButton } from './markup.js';

/**
 * Base d'un champ de réponse. Le clavier de l'application appelle submit(), giveUp(), goNext() et
 * getNextKey() : chaque champ les définit.
 *
 * Props : `onSubmit`, qui reçoit la réponse et vrai si elle est juste, et `onGiveUp`. Sans
 * `onSubmit`, le champ n'a pas de bouton : on valide ailleurs, comme dans un devoir.
 */
export class AnswerField extends Component {
    /**
     * Affiche les boutons qui valident ou abandonnent.
     *
     * @return {string} HTML, vide si l'on valide ailleurs.
     */
    renderButtons() {
        return this.props.onSubmit
            ? renderButton('Valider', 'submit') + renderButton('Je ne sais pas', 'giveUp', 'alt')
            : '';
    }

    /**
     * Donne la touche du clavier de l'application qui passe à la suite.
     *
     * @return {string} Signe (voir keyboard-keys.js), vide si la réponse tient sur une ligne.
     */
    getNextKey() {
        return '';
    }

    /**
     * Revient au clavier de l'application. Le choix est retenu.
     *
     * @return {void}
     */
    useAppKeyboard() {
        store.set('isWritingText', false);
        store.set('usesPhoneKeyboard', false);
        this.refresh();
        this.find('[data-keyboard]').focus();
    }
}
