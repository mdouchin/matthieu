/**
 * @file Base commune des exercices.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderDiscreetLink, renderHeading } from '../components/markup.js';
import { getFamily, renderFamilyIcon } from '../content/families.js';
import { getFieldTag, isTypedQuestion, renderOption } from '../content/questions.js';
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

/** Aides des réponses qui ne s'écrivent pas ligne à ligne. */
const TYPING_HINTS = { table: '', formula: 'Entrée pour valider.' };

/**
 * Dit si l'on tape la réponse. Sinon, on la choisit dans une liste ; une formule à savoir par
 * cœur, elle, se tape toujours.
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @return {boolean} Vrai s'il faut un champ.
 */
function isTypingQuestion(question) {
    const canChoose = question.expect !== 'formula';
    return isTypedQuestion(question) && (store.get('isTypingMode') || !canChoose);
}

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
        const isTyping = isTypingQuestion(question);
        const { isHintShown, isDraftShown } = this.state;
        const tag = getFieldTag(question);
        const hasDraft = isDraftShown && !(isTyping && tag === 'm-formula-field');
        return `
            <p class="q">${renderText(question.text)}</p>
            ${question.figure ? renderFigure(question.figure) : ''}
            ${isHintShown ? `<p class="clue"><b>Coup de pouce :</b> ${renderText(question.hint)}</p>` : ''}
            ${hasDraft ? '<m-formula-field data-draft></m-formula-field>' : ''}
            ${isTyping ? `<${tag} data-answer></${tag}>` : '<m-choice-list></m-choice-list>'}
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
        if (this.exercise.type === 'formula') {
            return ''; // une formule se retrouve de mémoire
        }
        const canType = isTypedQuestion(question);
        const isTyping = isTypingQuestion(question);
        const hasLines = isTyping && getFieldTag(question) === 'm-formula-field';
        const switchLabel = isTyping ? 'Choisir parmi des réponses' : 'Taper ma réponse';
        return `
            <div class="links">
                ${question.hint && !isHintShown ? renderDiscreetLink('Un coup de pouce', 'showHint') : ''}
                ${hasLines || isDraftShown ? '' : renderDiscreetLink('Un brouillon', 'showDraft')}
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
        const { chapter } = this.exercise;
        const draft = this.find('[data-draft]');
        if (draft) {
            const hasKind = isTypedQuestion(question) && question.expect !== 'table';
            draft.setProps({ kind: hasKind ? question.expect : 'number', work, chapter });
        }
        const field = this.find('[data-answer]');
        if (field) {
            const isTable = question.expect === 'table';
            store.set('hint', TYPING_HINTS[question.expect] ?? TYPING_HINT);
            field.setProps({
                kind: question.expect,
                chapter,
                letters: question.letters,
                work,
                value: work.table,
                onInput: (text) => {
                    work.table = isTable ? text : '';
                },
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
            layout: question.options[0].startsWith('curve:') ? 'pics' : '',
            onChoose: ({ isCorrect, text }) => onAnswer({ isCorrect, text, hasGivenUp: false }),
        });
        store.set('hint', `Touches 1 à ${options.length} pour répondre, Entrée pour continuer.`);
    }

    /**
     * Donne le calcul écrit pour une question. Il reste quand l'exercice est redessiné.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {{lines: string[], current: string, table: string}} Lignes écrites, ligne en
     *     cours et tableau commencé.
     */
    getWork(question) {
        if (this.workQuestion !== question) {
            this.workQuestion = question;
            this.work = { lines: [], current: '', table: '' };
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
    if (question.expect === 'table') {
        return `${start}. Le bon tableau :${renderFigure(expected)}`;
    }
    return isFigure(expected)
        ? `${start}.${renderFigure(expected)}`
        : `${start} : ${renderOption(question, expected)}`;
}
