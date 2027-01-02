/**
 * @file Champ où taper une réponse mathématique, avec ses touches et son aperçu.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { defineComponent } from '../core/component.js';
import { getInputMode, usesAppKeyboard } from '../core/keyboard-choice.js';
import { store } from '../core/state.js';
import { escapeHtml } from '../core/text.js';
import { ANSWER_KINDS } from '../math/answer-kinds.js';
import { checkAnswer } from '../math/answer.js';
import { ANSWER_STATUS, readSet } from '../math/number-sets.js';
import { checkLines, findStepName, getWorkAnswer } from '../math/work.js';
import { AnswerField } from './answer-field.js';
import {
    DRAFT_ADVICE,
    MESSAGES,
    NO_ANSWER_MESSAGE,
    SINGLE_MESSAGE,
    WORK_ADVICE,
} from './answer-messages.js';
import { getPlaceholder, renderFieldKeys } from './field-keys.js';
import { renderKeyboardLink } from './markup.js';
import { renderPreview, renderWork } from './work-lines.js';

/** Part de l'écran qui reste visible au-dessus du clavier de l'application. */
const READING_SHARE = 0.5;

/**
 * Champ où taper une réponse, avec un aperçu et des touches pour les signes absents du clavier.
 *
 * Props : `kind` (sorte de réponse), `value` (texte de départ), `onInput`, qui reçoit chaque saisie,
 * `question` (énoncé), `letters` (lettres utiles), `units` (unités possibles), `expected` (réponse attendue), et celles
 * d'AnswerField. Pour écrire un calcul ligne à ligne : `work` (voir math/work.js), `onWork`, qui
 * reçoit ce qui change dans ce calcul, et `isSingleLine` pour une réponse de tête, sur une ligne.
 */
class FormulaField extends AnswerField {
    state = { answer: '', message: '', isLocked: false, editedLine: -1, warnedLine: '' };

    /**
     * Écoute Entrée, qui passe à la ligne suivante. Sur une ligne vide, Entrée valide.
     *
     * @return {void}
     */
    onMount() {
        store.set('isWritingText', false);
        this.addEventListener('keydown', (event) => {
            const isWriting = this.hasLines() && !this.state.isLocked && !event.isComposing;
            if (event.key === 'Enter' && isWriting && event.target.matches('.inp')) {
                if (event.target.value.trim()) {
                    event.preventDefault();
                    event.stopPropagation();
                    this.addLine();
                }
            }
        });
    }

    /**
     * Dit si l'on écrit un calcul ligne à ligne. Une formule sue par cœur, ou un
     * calcul de tête, tient sur une ligne.
     *
     * @return {boolean} Faux si Entrée doit valider.
     */
    hasLines() {
        const { work, kind, isSingleLine } = this.props;
        return Boolean(work) && kind !== 'formula' && !isSingleLine;
    }

    /**
     * Part du texte déjà saisi, s'il y en a un.
     *
     * @param {Object} props Valeurs reçues.
     * @return {void}
     */
    setProps(props) {
        this.keepState({ answer: props.work?.current || props.value || '' });
        super.setProps(props);
    }

    /**
     * Affiche le champ, l'aperçu, les touches et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { kind, onSubmit, work, letters = [] } = this.props;
        if (!kind) {
            return '';
        }
        const { answer, message, isLocked } = this.state;
        const lines = work ? this.renderLines() : '';
        if (isLocked) {
            return lines;
        }
        const hasLines = this.hasLines();
        return `
            ${lines}
            <div ${onSubmit ? '' : 'data-before-answer'}>
            <input class="inp" data-keyboard="${kind}" data-letters="${letters.join(' ')}" ${getInputMode()} aria-label="${hasLines ? 'Votre calcul' : 'Votre réponse'}"
                placeholder="${getPlaceholder(kind)}"
                autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
                data-on-input="updatePreview" value="${escapeHtml(answer)}">
            <p class="preview" data-visible aria-live="polite">${renderPreview(answer, this.props.units)}</p>
            ${renderKeyboardLink()}
            ${message ? `<p class="advice" data-visible role="status">${message}</p>` : ''}
            ${renderFieldKeys(kind, letters, hasLines)}
            ${this.renderButtons()}
            </div>`;
    }

    /**
     * Affiche les lignes déjà écrites, ou le mode d'emploi s'il n'y en a pas.
     *
     * @return {string} HTML.
     */
    renderLines() {
        const { work, onSubmit } = this.props;
        const { isLocked, editedLine } = this.state;
        if (!work.lines.length) {
            const answerAdvice = ANSWER_KINDS[this.props.kind]?.guide || WORK_ADVICE;
            const advice = onSubmit ? answerAdvice : DRAFT_ADVICE;
            return isLocked || !this.hasLines()
                ? ''
                : `<p class="small" data-before-answer>${advice}${onSubmit ? ' <m-demo-link></m-demo-link>' : ''}</p>`;
        }
        const checks = checkLines(work.lines, this.props);
        return renderWork(work.lines, checks, {
            editedLine,
            canEdit: !isLocked,
            units: this.props.units,
        });
    }

    /**
     * Range la ligne en cours dans le calcul, à sa place si elle en remplace une.
     *
     * @return {void}
     */
    storeLine() {
        const { work } = this.props;
        const { editedLine } = this.state;
        const text = this.find('.inp').value.trim();
        const rank = editedLine >= 0 ? editedLine : work.lines.length;
        const lines = [
            ...work.lines.slice(0, rank),
            ...(text ? [text] : []),
            ...work.lines.slice(rank + 1),
        ];
        this.changeWork({ lines, current: '' });
        store.set('isWritingText', false); // le clavier de maths revient
        this.keepState({ answer: '', editedLine: -1 });
    }

    /**
     * Change le calcul en cours, et prévient le parent, qui le garde.
     *
     * @param {Object} changes Ce qui change : `lines`, `current`.
     * @return {void}
     */
    changeWork(changes) {
        this.keepProps({ work: { ...this.props.work, ...changes } });
        this.props.onWork(changes);
    }

    /**
     * Passe à la ligne suivante.
     *
     * @return {void}
     */
    addLine() {
        this.storeLine();
        this.setState({ message: '' });
        this.find('.inp').focus();
    }

    /**
     * Passe à la suite, à la demande du clavier de l'application.
     *
     * @return {void}
     */
    goNext() {
        const field = this.find('.inp');
        if (!this.hasLines()) {
            field.blur(); // une seule ligne : la réponse est finie, le clavier se ferme
        } else if (field.value.trim()) {
            this.addLine();
        }
    }

    /**
     * Donne la touche du clavier de l'application qui passe à la suite.
     *
     * @return {string} Signe, vide si la réponse tient sur une ligne.
     */
    getNextKey() {
        return this.hasLines() ? '↵' : '';
    }

    /**
     * Reprend une ligne déjà écrite. Vidée, elle disparaît.
     *
     * @param {HTMLElement} button Ligne.
     * @return {void}
     */
    editLine(button) {
        const isReplacing = this.state.editedLine >= 0;
        const line = this.props.work.lines[Number(button.dataset.line)];
        if (isReplacing || this.find('.inp').value.trim()) {
            this.storeLine();
        }
        const rank = this.props.work.lines.indexOf(line);
        this.changeWork({ current: line });
        this.setState({ answer: line, editedLine: rank, message: '' });
        this.focusEnd();
    }

    /**
     * Place le clavier dans le champ, sauf dans une liste de questions.
     *
     * @return {void}
     */
    afterRender() {
        const field = this.find('.inp');
        if (field && this.props.onSubmit && !this.state.isLocked && this.canTakeFocus(field)) {
            this.focusEnd();
        }
    }

    /**
     * Dit si le champ peut prendre le curseur sans cacher l'énoncé. Sur un téléphone, le clavier
     * de l'application couvre le bas de l'écran : si le champ y est, on laisse d'abord lire.
     *
     * @param {HTMLElement} field Champ.
     * @return {boolean} Vrai aussi dès que le calcul est commencé.
     */
    canTakeFocus(field) {
        const { work } = this.props;
        const hasStarted = work.lines.length || work.current || this.state.message;
        const { bottom } = field.getBoundingClientRect();
        return !usesAppKeyboard() || hasStarted || bottom < innerHeight * READING_SHARE;
    }

    /**
     * Place le curseur à la fin du champ.
     *
     * @return {void}
     */
    focusEnd() {
        const field = this.find('.inp');
        field.focus();
        field.setSelectionRange(field.value.length, field.value.length);
    }

    /**
     * Met l'aperçu à jour pendant la saisie, sans redessiner le champ.
     *
     * @return {void}
     */
    updatePreview() {
        const { value } = this.find('.inp');
        this.keepState({ answer: value });
        if (this.props.work) {
            this.changeWork({ current: value });
        }
        this.find('.preview').innerHTML = renderPreview(value, this.props.units);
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
        if (this.state.editedLine >= 0) {
            this.addLine();
        }
        const { kind, expected, onSubmit, units, work } = this.props;
        const current = this.find('.inp').value.trim();
        const answer = getWorkAnswer(kind, work.lines, current, units);
        if (!answer) {
            this.setState({ message: work.lines.length || current ? NO_ANSWER_MESSAGE : '' });
            return;
        }
        const status = checkAnswer(kind, answer, expected);
        const stepMessage = status === ANSWER_STATUS.WRONG ? this.warnAboutStep(current) : '';
        const formMessage = status === ANSWER_STATUS.OTHER_FORM ? ANSWER_KINDS[kind].advice : '';
        const message =
            formMessage || MESSAGES[status] || stepMessage || this.warnAboutSingle(answer);
        if (!message) {
            this.storeLine();
        }
        this.setState({ message, isLocked: !message });
        if (!message) {
            onSubmit(answer, status === ANSWER_STATUS.CORRECT);
        }
    }

    /**
     * Prévient, une seule fois par ligne, quand on valide une étape du calcul au lieu de la réponse.
     *
     * @param {string} current Ligne en cours.
     * @return {string} Message, vide s'il n'y a rien à signaler.
     */
    warnAboutStep(current) {
        const { work, question = '' } = this.props;
        const line = current || work.lines[work.lines.length - 1];
        const name =
            line === this.state.warnedLine ? '' : findStepName(line, question, this.props.kind);
        if (!name) {
            return '';
        }
        this.keepState({ warnedLine: line });
        return `Cette ligne donne ${escapeHtml(name)}. Si c’est une étape, continuez votre calcul. Si c’est votre réponse, validez de nouveau.`;
    }

    /**
     * Demande une confirmation, une seule fois par réponse, quand on ne donne qu'une solution. La
     * réponse peut être juste ou fausse : le message n'aide donc pas à deviner.
     *
     * @param {string} answer Réponse.
     * @return {string} Message, vide s'il n'y a rien à confirmer.
     */
    warnAboutSingle(answer) {
        const { kind, work } = this.props;
        const isWarned = answer === this.state.warnedLine;
        if (kind !== 'set' || !work || isWarned || readSet(answer).length !== 1) {
            return '';
        }
        this.keepState({ warnedLine: answer });
        return SINGLE_MESSAGE;
    }

    /**
     * Abandonne la question : elle compte comme une erreur, sans fausse réponse à taper.
     *
     * @return {void}
     */
    giveUp() {
        this.storeLine();
        this.setState({ message: '', isLocked: true });
        this.props.onGiveUp();
    }
}

defineComponent('m-formula-field', FormulaField);
