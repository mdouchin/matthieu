/**
 * @file Champ où taper une réponse mathématique, avec ses touches et son aperçu.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { escapeHtml, joinHtml } from '../core/text.js';
import { ANSWER_STATUS, checkAnswer } from '../math/answer.js';
import { renderFormula } from '../math/display.js';
import { FormulaError } from '../math/tokenizer.js';
import { renderButton } from './markup.js';

/** Touches des opérations, les mêmes et à la même place pour toutes les réponses. */
const OPERATOR_KEYS = ['+', '−', '×', '/'];

/** Autres touches, et exemple, selon la sorte de réponse (voir math/answer.js). */
const KINDS = {
    number: { keys: ['√', '²', '(', ')'], example: '−3, 5/2 ou 1+√5' },
    set: { keys: ['√', '(', ')', ';', '∅'], example: '−1 ; 5/2, ou ∅ s’il n’y en a pas' },
    interval: { keys: [']', '[', ';', '−∞', '+∞', '∪', 'ℝ', '∅'], example: ']−∞ ; 2] ∪ [5 ; +∞[' },
    expanded: { keys: ['x', '²', '(', ')'], example: '3x² − 2x + 1' },
    factored: { keys: ['x', '²', '(', ')', '√'], example: '2(x − 1)(x + 3)' },
    canonical: { keys: ['x', '²', '(', ')'], example: '2(x − 1)² + 3' },
};

/** Ce qu'il faut corriger dans l'écriture, sans compter d'erreur. */
const MESSAGES = {
    [ANSWER_STATUS.UNREADABLE]: 'Je n’arrive pas à lire cette réponse. Vérifiez son écriture.',
    [ANSWER_STATUS.OTHER_FORM]: 'C’est bien égal, mais ce n’est pas la forme demandée.',
    [ANSWER_STATUS.APPROXIMATE]: 'Vous y êtes presque : donnez la valeur exacte, pas arrondie.',
};

/**
 * Affiche une saisie comme une formule.
 *
 * @param {string} text Saisie.
 * @return {string} HTML, vide si la saisie n'est pas encore lisible.
 */
export function renderPreview(text) {
    try {
        return renderFormula(text.replace(/[Uu](?=\s*[[\]])/g, '∪'));
    } catch (error) {
        if (error instanceof FormulaError) {
            return '';
        }
        throw error;
    }
}

/**
 * Affiche une rangée de touches.
 *
 * @param {string[]} keys Signes.
 * @return {string} HTML.
 */
function renderKeys(keys) {
    const buttons = joinHtml(
        keys,
        (key) => `
            <button type="button" class="key" data-action="insert" data-key="${key}">${key}</button>`,
    );
    return `<div class="keys">${buttons}</div>`;
}

/**
 * Champ où taper une réponse, avec un aperçu et des touches pour les signes absents du clavier.
 *
 * Props : `kind` (sorte de réponse), `value` (texte de départ), `onInput`, qui reçoit chaque
 * saisie ; et, pour valider dans le champ : `expected` (réponse attendue), `onSubmit`, qui reçoit
 * le texte et vrai s'il est juste, et `onGiveUp`.
 */
class FormulaField extends Component {
    state = { answer: '', message: '', isLocked: false };

    /**
     * Part du texte déjà saisi, s'il y en a un.
     *
     * @param {Object} props Valeurs reçues.
     * @return {void}
     */
    setProps(props) {
        this.state = { ...this.state, answer: props.value || '' };
        super.setProps(props);
    }

    /**
     * Affiche le champ, l'aperçu, les touches et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { kind, onSubmit } = this.props;
        if (!kind) {
            return '';
        }
        const { answer, message, isLocked } = this.state;
        const { keys, example } = KINDS[kind];
        const keyboard = [OPERATOR_KEYS, keys].map(renderKeys).join('');
        const buttons =
            renderButton('Valider', 'submit') + renderButton('Je ne sais pas', 'giveUp', 'alt');
        return `
            <input class="inp" aria-label="Votre réponse" placeholder="${example}"
                autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
                data-on-input="updatePreview" value="${escapeHtml(answer)}"
                ${isLocked ? 'readonly' : ''}>
            <p class="preview" aria-live="polite">${renderPreview(answer)}</p>
            ${message ? `<p class="advice" role="status">${message}</p>` : ''}
            ${isLocked ? '' : keyboard}
            ${onSubmit && !isLocked ? buttons : ''}`;
    }

    /**
     * Place le clavier dans le champ, sauf dans une liste de questions.
     *
     * @return {void}
     */
    afterRender() {
        const field = this.find('.inp');
        if (field && this.props.onSubmit && !this.state.isLocked) {
            field.focus();
        }
    }

    /**
     * Met l'aperçu à jour pendant la saisie, sans redessiner le champ.
     *
     * @return {void}
     */
    updatePreview() {
        const { value } = this.find('.inp');
        this.state.answer = value;
        this.find('.preview').innerHTML = renderPreview(value);
        if (this.props.onInput) {
            this.props.onInput(value);
        }
    }

    /**
     * Écrit un signe à l'endroit du curseur.
     *
     * @param {HTMLElement} button Touche.
     * @return {void}
     */
    insert(button) {
        const field = this.find('.inp');
        field.setRangeText(button.dataset.key, field.selectionStart, field.selectionEnd, 'end');
        field.focus();
        this.updatePreview();
    }

    /**
     * Corrige la réponse. Une écriture à reprendre ne compte pas comme une erreur.
     *
     * @return {void}
     */
    submit() {
        const { kind, expected, onSubmit } = this.props;
        const answer = this.find('.inp').value.trim();
        if (!answer) {
            return;
        }
        const status = checkAnswer(kind, answer, expected);
        const message = MESSAGES[status] || '';
        this.setState({ answer, message, isLocked: !message });
        if (!message) {
            onSubmit(answer, status === ANSWER_STATUS.CORRECT);
        }
    }

    /**
     * Abandonne la question : elle compte comme une erreur, sans fausse réponse à taper.
     *
     * @return {void}
     */
    giveUp() {
        this.setState({ message: '', isLocked: true });
        this.props.onGiveUp();
    }
}

defineComponent('m-formula-field', FormulaField);
