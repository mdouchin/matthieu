/**
 * @file Choix multiple.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { joinHtml } from '../core/text.js';
import { isTestSeries } from '../learning/series.js';

/**
 * Choix multiple.
 *
 * Props : `options` ([{ html, isCorrect }]), `layout` ('', 'pics' ou 'arts') et `onChoose`,
 * qui reçoit l'option choisie. Pendant un test, la bonne réponse n'est pas montrée.
 */
class ChoiceList extends Component {
    state = { chosenIndex: null };

    /**
     * Affiche les réponses proposées.
     *
     * @return {string} HTML.
     */
    render() {
        const { options = [], layout = '' } = this.props;
        const buttons = joinHtml(options, (option, index) => {
            const isDisabled = this.state.chosenIndex !== null;
            return `
                <button class="opt ${this.getOptionClass(option, index)}" data-action="choose"
                    data-index="${index}" ${isDisabled ? 'disabled' : ''}>${option.html}</button>`;
        });
        return `<div class="opts ${layout}">${buttons}</div>`;
    }

    /**
     * Donne la couleur d'une réponse après le choix.
     *
     * @param {{html: string, isCorrect: boolean}} option Réponse.
     * @param {number} index Position.
     * @return {string} Classe CSS.
     */
    getOptionClass(option, index) {
        const { chosenIndex } = this.state;
        if (chosenIndex === null) {
            return '';
        }
        const isChosen = index === chosenIndex;
        if (isTestSeries()) {
            return isChosen ? 'sel' : '';
        }
        if (option.isCorrect) {
            return 'good';
        }
        return isChosen ? 'bad' : '';
    }

    /**
     * Retient la réponse choisie et prévient l'exercice.
     *
     * @param {HTMLElement} button Réponse touchée.
     * @return {void}
     */
    choose(button) {
        const chosenIndex = Number(button.dataset.index);
        this.setState({ chosenIndex });
        this.props.onChoose(this.props.options[chosenIndex]);
    }
}

defineComponent('m-choice-list', ChoiceList);
