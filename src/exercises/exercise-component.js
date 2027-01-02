/**
 * @file Base commune des exercices.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderStars } from '../components/stars.js';
import { chooseLetters } from '../content/letters.js';
import { renderDiscreetLink, renderHeading } from '../components/markup.js';
import { getFamily, renderFamilyIcon } from '../content/families.js';
import { getFieldTag, isTypedQuestion, renderOption } from '../content/questions.js';
import { SKILL_NAMES } from '../content/skills.js';
import { Component } from '../core/component.js';
import { store } from '../core/state.js';
import { getOptionOrder } from '../learning/scoring.js';
import { answerQuestion, isAutomatismSeries } from '../learning/series.js';
import { renderText } from '../math/rich-text.js';
import { isFigure, renderFigure } from '../math/figure.js';
import { listUnits } from '../math/units.js';
import { createWork } from '../math/work.js';

/** Aide affichée sous un exercice où l'on tape sa réponse. */
const TYPING_HINT = 'Entrée pour la ligne suivante ; sur une ligne vide, Entrée pour valider.';

/** Aides des réponses qui ne s'écrivent pas ligne à ligne. */
const TYPING_HINTS = { table: '', formula: 'Entrée pour valider.' };

/**
 * Donne le réglage qui dit si l'on tape ses réponses. Les automatismes ont le leur.
 *
 * @return {string} Tranche d'état.
 */
function getModeSlice() {
    return isAutomatismSeries() ? 'isTypingAutomatisms' : 'isTypingMode';
}

/**
 * Dit si l'on tape la réponse. Sinon, on la choisit dans une liste ; une formule à savoir par
 * cœur, elle, se tape toujours.
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @return {boolean} Vrai s'il faut un champ.
 */
function isTypingQuestion(question) {
    const canChoose = question.expect !== 'formula';
    return isTypedQuestion(question) && (store.get(getModeSlice()) || !canChoose);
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
     * Affiche la compétence et les étoiles, puis un titre.
     *
     * @param {string} [title] Titre, en HTML.
     * @return {string} HTML.
     */
    renderHeading(title = '') {
        const { skill, level } = this.exercise;
        const icon = renderFamilyIcon(getFamily(skill));
        return renderHeading(`${icon}${SKILL_NAMES[skill]} ${renderStars(level)}`, title);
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
     * Dit si la réponse se choisit dans une liste.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {boolean} Faux s'il faut la taper.
     */
    isChoosing(question) {
        return !isTypingQuestion(question);
    }

    /**
     * Choisit les touches de lettres utiles à une question.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {string[]} Touches.
     */
    chooseLetters(question) {
        return chooseLetters(question, this.exercise);
    }

    /**
     * Liste les unités que l'on peut écrire : celles de la question, et de l'énoncé d'un problème.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {string[]} Unités.
     */
    listUnits(question) {
        return listUnits(`${this.exercise.text || ''} ${question.text}`);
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
        const letters = question.letters || this.chooseLetters(question);
        this.setUpDraft(question, letters);
        if (this.find('[data-answer]')) {
            this.setUpField(question, letters, onAnswer);
        } else {
            this.setUpChoices(question, onAnswer);
        }
    }

    /**
     * Installe le brouillon, s'il est affiché.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @param {string[]} letters Lettres utiles.
     * @return {void}
     */
    setUpDraft(question, letters) {
        const draft = this.find('[data-draft]');
        if (draft) {
            const hasKind = isTypedQuestion(question) && question.expect !== 'table';
            const kind = hasKind ? question.expect : 'number';
            draft.setProps({
                kind,
                letters,
                units: this.listUnits(question),
                work: this.getWork(question),
                onWork: (changes) => this.changeWork(changes),
            });
        }
    }

    /**
     * Installe le champ où l'on tape la réponse.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @param {string[]} letters Lettres utiles.
     * @param {function(Object): void} onAnswer Reçoit la réponse.
     * @return {void}
     */
    setUpField(question, letters, onAnswer) {
        const { expect, text: statement, options } = question;
        const work = this.getWork(question);
        const isSingleLine = isAutomatismSeries();
        store.set(
            'hint',
            TYPING_HINTS[expect] ?? (isSingleLine ? 'Entrée pour valider.' : TYPING_HINT),
        );
        this.find('[data-answer]').setProps({
            kind: expect,
            isSingleLine,
            letters,
            units: this.listUnits(question),
            question: statement,
            work,
            value: work.table,
            onWork: (changes) => this.changeWork(changes),
            onInput: (text) => this.changeWork({ table: expect === 'table' ? text : '' }),
            expected: options[0],
            onSubmit: (text, isCorrect) => onAnswer({ isCorrect, text, hasGivenUp: false }),
            onGiveUp: () => onAnswer({ isCorrect: false, text: '', hasGivenUp: true }),
        });
    }

    /**
     * Installe les réponses à choisir.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @param {function(Object): void} onAnswer Reçoit la réponse.
     * @return {void}
     */
    setUpChoices(question, onAnswer) {
        const { questionNumber } = store.get('series');
        const options = getOptionOrder(question, questionNumber).map((rank) => ({
            html: renderOption(question, question.options[rank]),
            text: question.options[rank],
            isCorrect: rank === 0,
        }));
        this.find('m-choice-list').setProps({
            options,
            layout: question.options[0].match(/^(?:curve|bars):/) ? 'pics' : '',
            onChoose: ({ isCorrect, text }) => onAnswer({ isCorrect, text, hasGivenUp: false }),
        });
        store.set('hint', `Touches 1 à ${options.length} pour répondre, Entrée pour continuer.`);
    }

    /**
     * Donne le calcul écrit pour une question. Il reste quand l'exercice est redessiné.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {import('../math/work.js').Work} Calcul.
     */
    getWork(question) {
        if (this.state.workQuestion !== question) {
            this.keepState({ workQuestion: question, work: createWork() });
        }
        return this.state.work;
    }

    /**
     * Retient ce qui change dans le calcul, sans redessiner l'exercice pendant la saisie.
     *
     * @param {Object} changes Ce qui change (voir Work).
     * @return {void}
     */
    changeWork(changes) {
        this.keepState({ work: { ...this.state.work, ...changes } });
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
        store.set(getModeSlice(), !store.get(getModeSlice()));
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
