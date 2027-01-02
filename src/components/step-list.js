/**
 * @file Étapes d’un raisonnement à remettre dans l’ordre, dont une en trop.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { shuffle } from '../core/random.js';
import { joinHtml } from '../core/text.js';
import { renderText } from '../math/rich-text.js';
import { renderButton } from './markup.js';

/**
 * Étapes d'un raisonnement à remettre dans l'ordre.
 *
 * Props : `steps` (textes dans l'ordre), `extras` (étapes en trop), `onSubmit`, qui reçoit les
 * rangs des étapes placées, et `onGiveUp`. Une étape en trop a un rang plus grand que les autres.
 */
class StepList extends Component {
    state = { order: [], placed: [], isLocked: false };

    /**
     * Mélange les étapes.
     *
     * @param {Object} props Valeurs reçues.
     * @return {void}
     */
    setProps(props) {
        this.texts = [...props.steps, ...props.extras];
        this.state = { order: shuffle([...this.texts.keys()]), placed: [], isLocked: false };
        super.setProps(props);
    }

    /**
     * Affiche les étapes placées, celles qui restent et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { order, placed, isLocked } = this.state;
        const renderStep = (rank, action, label) => `
            <button class="step" data-action="${action}" data-rank="${rank}" ${isLocked ? 'disabled' : ''}>
                <b>${label}</b><span>${renderText(this.texts[rank])}</span>
            </button>`;
        const remaining = order.filter((rank) => !placed.includes(rank));
        const placedHtml = joinHtml(placed, (rank, index) =>
            renderStep(rank, 'removeStep', index + 1),
        );
        const advice = '<p class="mut small">Touchez les étapes dans l’ordre.</p>';
        const buttons =
            renderButton('Valider', 'submit') + renderButton('Je ne sais pas', 'giveUp', 'alt');
        return `
            <div class="steps placed" data-slot="placed">${placedHtml || advice}</div>
            <div class="steps" data-slot="remaining">
                ${joinHtml(remaining, (rank) => renderStep(rank, 'placeStep', '+'))}
            </div>
            <div data-before-answer>${buttons}</div>`;
    }

    /**
     * Ajoute une étape à la suite.
     *
     * @param {HTMLElement} button Étape touchée.
     * @return {void}
     */
    placeStep(button) {
        this.setState({ placed: [...this.state.placed, Number(button.dataset.rank)] });
    }

    /**
     * Retire une étape.
     *
     * @param {HTMLElement} button Étape touchée.
     * @return {void}
     */
    removeStep(button) {
        const removed = Number(button.dataset.rank);
        this.setState({ placed: this.state.placed.filter((rank) => rank !== removed) });
    }

    /**
     * Envoie l'ordre choisi, s'il n'est pas vide.
     *
     * @return {void}
     */
    submit() {
        const { placed } = this.state;
        if (placed.length) {
            this.setState({ isLocked: true });
            this.props.onSubmit(placed);
        }
    }

    /**
     * Abandonne la question.
     *
     * @return {void}
     */
    giveUp() {
        this.setState({ isLocked: true });
        this.props.onGiveUp();
    }
}

defineComponent('m-step-list', StepList);
