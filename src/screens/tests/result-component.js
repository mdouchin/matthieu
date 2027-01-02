/**
 * @file Base des écrans de résultat.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { Component } from '../../core/component.js';
import { navigate } from '../../core/router.js';

/** Base des deux sortes de résultats. Props : `test`. */
export class ResultComponent extends Component {
    /**
     * Affiche le résultat une fois le test reçu.
     *
     * @return {string} HTML.
     */
    render() {
        return this.props.test ? this.renderResult(this.props.test) : '';
    }

    /**
     * Affiche le résultat d'un test. À redéfinir.
     *
     * @param {Object} _test Test terminé.
     * @return {string} HTML.
     */
    renderResult(_test) {
        return '';
    }

    /**
     * Affiche les boutons sous le résultat.
     *
     * @param {boolean} hasWeakness Vrai s'il y a des points à travailler.
     * @return {string} HTML.
     */
    renderActions(hasWeakness) {
        return `
            ${hasWeakness ? renderButton('Travailler mes points faibles', 'practiseWeaknesses') : ''}
            ${renderButton('Tous mes résultats', 'showTests', 'alt')}`;
    }

    /**
     * Revient à l'écran des tests.
     *
     * @return {void}
     */
    showTests() {
        navigate('tests');
    }
}
