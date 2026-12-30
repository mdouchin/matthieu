/**
 * @file Base commune des exercices.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderDiscreetLink, renderHeading } from '../components/markup.js';
import { getFamily, renderFamilyIcon } from '../content/families.js';
import { isTypedQuestion, renderOption } from '../content/questions.js';
import { SKILL_NAMES } from '../content/skills.js';
import { Component } from '../core/component.js';
import { LEVEL_NAMES } from '../core/constants.js';
import { store } from '../core/state.js';
import { getOptionOrder } from '../learning/scoring.js';
import { answerQuestion } from '../learning/series.js';
import { renderText } from '../math/display.js';
import { isFigure, renderFigure } from '../math/figure.js';

/** Aide affichée sous un exercice où l'on tape sa réponse. */
const TYPING_HINT = 'Entrée pour la ligne suivante ; sur une ligne vide, Entrée pour valider.';

/**
 * Base des exercices. Chaque sorte d'exercice est un composant qui redéfinit render(),
 * afterRender(), et renderSummary() pour la ligne du bilan.
 *
 * Les éléments marqués `data-before-answer` disparaissent une fois la réponse donnée.
 */
export class ExerciseComponent extends Component {
    /**
     * Résume l'exercice dans un bilan.
     *
     * @param {import('../content/exercises.js').Exercise} _exercise Exercice.
     * @return {string} HTML.
     */
    static renderSummary(_exercise) {
        return '';
    }

    /**
     * Retient l'exercice affiché.
     *
     * @return {void}
     */
    onMount() {
        this.exercise = store.get('series').exercise;
        store.set('hint', '');
    }

    /**
     * Affiche la compétence et le niveau, puis un titre.
     *
     * @param {string} [title] Titre, en HTML.
     * @return {string} HTML.
     */
    renderHeading(title = '') {
        const { skill, level } = this.exercise;
        const icon = renderFamilyIcon(getFamily(skill));
        return renderHeading(`${icon}${SKILL_NAMES[skill]} · ${LEVEL_NAMES[level]}`, title);
    }

    /**
     * Affiche une question : énoncé, figure, réponse à taper ou à choisir, coup de pouce.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {string} HTML.
     */
    renderQuestion(question) {
        const isTyping = isTypedQuestion(question) && store.get('isTypingMode');
        const { isHintShown, isDraftShown } = this.state;
        return `
            <p class="q">${renderText(question.text)}</p>
            ${question.figure ? renderFigure(question.figure) : ''}
            ${isHintShown ? `<p class="clue"><b>Coup de pouce :</b> ${renderText(question.hint)}</p>` : ''}
            ${isDraftShown && !isTyping ? '<m-formula-field data-draft></m-formula-field>' : ''}
            ${isTyping ? '<m-formula-field data-answer></m-formula-field>' : '<m-choice-list></m-choice-list>'}
            ${this.renderLinks(question)}`;
    }

    /**
     * Affiche les aides d'une question : coup de pouce, brouillon, façon de répondre.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {string} HTML.
     */
    renderLinks(question) {
        const { isHintShown, isDraftShown } = this.state;
        const canType = isTypedQuestion(question);
        const isTyping = canType && store.get('isTypingMode');
        const switchLabel = isTyping ? 'Choisir parmi des réponses' : 'Taper ma réponse';
        return `
            <div class="links">
                ${question.hint && !isHintShown ? renderDiscreetLink('Un coup de pouce', 'showHint') : ''}
                ${isTyping || isDraftShown ? '' : renderDiscreetLink('Un brouillon', 'showDraft')}
                ${canType ? renderDiscreetLink(switchLabel, 'switchMode') : ''}
            </div>`;
    }

    /**
     * Installe la réponse à taper ou à choisir.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @param {function({isCorrect: boolean, text: string, hasGivenUp: boolean}): void} onAnswer
     *     Reçoit la réponse.
     * @return {void}
     */
    setUpAnswer(question, onAnswer) {
        const work = this.getWork(question);
        const draft = this.find('[data-draft]');
        if (draft) {
            draft.setProps({ kind: isTypedQuestion(question) ? question.expect : 'number', work });
        }
        const field = this.find('[data-answer]');
        if (field) {
            store.set('hint', TYPING_HINT);
            field.setProps({
                kind: question.expect,
                work,
                expected: question.options[0],
                onSubmit: (text, isCorrect) => onAnswer({ isCorrect, text, hasGivenUp: false }),
                onGiveUp: () => onAnswer({ isCorrect: false, text: '', hasGivenUp: true }),
            });
            return;
        }
        const { questionNumber } = store.get('series');
        const options = getOptionOrder(question, questionNumber).map((rank) => ({
            html: renderOption(question, question.options[rank]),
            text: question.options[rank],
            isCorrect: rank === 0,
        }));
        this.find('m-choice-list').setProps({
            options,
            layout: isFigure(question.options[0]) ? 'pics' : '',
            onChoose: ({ isCorrect, text }) => onAnswer({ isCorrect, text, hasGivenUp: false }),
        });
        store.set('hint', `Touches 1 à ${options.length} pour répondre, Entrée pour continuer.`);
    }

    /**
     * Donne le calcul écrit pour une question. Il reste quand l'exercice est redessiné.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {{lines: string[], current: string}} Lignes écrites et ligne en cours.
     */
    getWork(question) {
        if (this.workQuestion !== question) {
            this.workQuestion = question;
            this.work = { lines: [], current: '' };
        }
        return this.work;
    }

    /**
     * Montre de quoi écrire un calcul au-dessus des réponses à choisir.
     *
     * @return {void}
     */
    showDraft() {
        this.setState({ isDraftShown: true });
    }

    /**
     * Montre le coup de pouce.
     *
     * @return {void}
     */
    showHint() {
        this.setState({ isHintShown: true });
    }

    /**
     * Passe de la saisie aux propositions, ou l'inverse. Le choix est retenu.
     *
     * @return {void}
     */
    switchMode() {
        store.set('isTypingMode', !store.get('isTypingMode'));
        this.refresh();
    }

    /**
     * Transmet la réponse à la série en cours.
     *
     * @param {Object} answer Réponse (voir answerQuestion).
     * @return {void}
     */
    submitAnswer(answer) {
        answerQuestion(answer);
    }
}

/**
 * Rédige le titre d'une correction.
 *
 * @param {{isCorrect: boolean, hasGivenUp: boolean}} answer Réponse donnée.
 * @param {import('../content/questions.js').Question} question Question.
 * @return {string} HTML.
 */
export function describeResult({ isCorrect, hasGivenUp }, question) {
    if (isCorrect) {
        return 'Correct.';
    }
    const [expected] = question.options;
    const start = hasGivenUp ? 'Voici la réponse' : 'Pas tout à fait';
    return isFigure(expected)
        ? `${start}.${renderFigure(expected)}`
        : `${start} : ${renderOption(question, expected)}`;
}
