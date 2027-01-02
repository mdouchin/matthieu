/**
 * @file Questions d’un exercice, toutes à la fois : pour le devoir et ses corrections.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { chooseLetters } from '../content/letters.js';
import { getFieldTag, isTypedQuestion, renderOption } from '../content/questions.js';
import { Component, defineComponent } from '../core/component.js';
import { joinHtml } from '../core/text.js';
import { getOptionOrder, isAnswered, isRightAnswer } from '../learning/scoring.js';
import { renderText } from '../math/rich-text.js';
import { renderFigure } from '../math/figure.js';
import { renderSolution } from '../math/solution.js';
import './formula-field.js';
import { renderGivenAnswer } from './given-answer.js';
import './variation-table.js';

/**
 * Questions d'un exercice.
 *
 * Props : `exercise` (nombres tirés), `answers` (réponses déjà données), `seed` (ordre des
 * propositions), `firstNumber` (numéro de la première question), `canType` (vrai pour taper les
 * réponses qui s'y prêtent), `isCorrected` (montre les solutions) et `onAnswer`, qui reçoit
 * toutes les réponses.
 */
class QuestionList extends Component {
    /**
     * Montre le clavier du champ où l'on écrit, et seulement celui-là : la page reste courte. Il
     * reste ouvert quand on touche autre chose, pour ne pas déplacer un bouton sous le doigt.
     *
     * @return {void}
     */
    onMount() {
        this.addEventListener('focusin', ({ target }) => {
            const field = target.closest('[data-field]');
            if (!field || field.classList.contains('is-open')) {
                return;
            }
            document
                .querySelectorAll('[data-field].is-open')
                .forEach((other) => other.classList.remove('is-open'));
            field.classList.add('is-open');
        });
    }

    /**
     * Affiche les questions.
     *
     * @return {string} HTML.
     */
    render() {
        const { exercise, firstNumber = 1, isCorrected } = this.props;
        if (!exercise) {
            return '';
        }
        return joinHtml(
            exercise.questions,
            (question, index) => `
                <fieldset>
                    <legend>${firstNumber + index}. ${renderText(question.text)}</legend>
                    ${question.figure ? renderFigure(question.figure) : ''}
                    ${isCorrected ? this.renderCorrection(question, index) : this.renderControl(question, index)}
                </fieldset>`,
        );
    }

    /**
     * Installe les champs où l'on tape.
     *
     * @return {void}
     */
    afterRender() {
        const { exercise, answers = [] } = this.props;
        for (const field of this.querySelectorAll('[data-field]')) {
            const index = Number(field.dataset.question);
            field.setProps({
                kind: exercise.questions[index].expect,
                letters: chooseLetters(exercise.questions[index], exercise),
                value: answers[index] || '',
                expected: exercise.questions[index].options[0],
                onInput: (text) => this.saveAnswer(index, text),
            });
        }
    }

    /**
     * Affiche de quoi répondre à une question.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @param {number} index Rang.
     * @return {string} HTML.
     */
    renderControl(question, index) {
        const { canType, exercise, seed, answers = [] } = this.props;
        if (canType && isTypedQuestion(question)) {
            const tag = getFieldTag(question);
            return `<${tag} data-field data-question="${index}"></${tag}>`;
        }
        return joinHtml(
            getOptionOrder(question, seed),
            (rank) => `
                <label class="ro">
                    <input type="radio" name="${exercise.ref}-${index}" value="${rank}"
                        data-on-change="chooseOption" data-question="${index}"
                        ${answers[index] === rank ? 'checked' : ''}>
                    <span>${renderOption(question, question.options[rank])}</span>
                </label>`,
        );
    }

    /**
     * Affiche la réponse donnée, la bonne réponse et la solution.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @param {number} index Rang.
     * @return {string} HTML.
     */
    renderCorrection(question, index) {
        const answer = (this.props.answers || [])[index];
        const isRight = isRightAnswer(question, answer);
        let given = 'Pas de réponse';
        if (typeof answer === 'number') {
            given = renderOption(question, question.options[answer]);
        } else if (isAnswered(answer)) {
            given = renderGivenAnswer(question, answer);
        }
        const expected = isRight
            ? ''
            : `<p class="ro good">${renderOption(question, question.options[0])}</p>`;
        return `
            <p class="ro ${isRight ? 'good' : 'bad'}">${given}</p>
            ${expected}
            ${renderSolution(question.solution)}`;
    }

    /**
     * Retient une proposition.
     *
     * @param {HTMLInputElement} input Proposition cochée.
     * @return {void}
     */
    chooseOption(input) {
        this.saveAnswer(Number(input.dataset.question), Number(input.value));
    }

    /**
     * Retient une réponse et prévient l'écran, sans redessiner la question.
     *
     * @param {number} index Rang de la question.
     * @param {number|string} answer Réponse.
     * @return {void}
     */
    saveAnswer(index, answer) {
        const answers = [...(this.props.answers || [])];
        answers[index] = answer;
        this.keepProps({ answers });
        this.props.onAnswer(answers);
    }
}

defineComponent('m-question-list', QuestionList);
