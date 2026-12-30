/**
 * @file Champ où taper une réponse mathématique, avec ses touches et son aperçu.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { getInputMode, usesAppKeyboard } from '../core/keyboard-choice.js';
import { store } from '../core/state.js';
import { escapeHtml, joinHtml } from '../core/text.js';
import { ANSWER_STATUS, checkAnswer } from '../math/answer.js';
import { checkLines, getWorkAnswer } from '../math/work.js';
import { KEY_LABELS } from './keyboard-keys.js';
import { renderButton, renderKeyboardLink } from './markup.js';
import { renderPreview, renderWork } from './work-lines.js';

/** Touches des opérations, les mêmes et à la même place pour toutes les réponses. */
const OPERATOR_KEYS = ['+', '−', '×', '/', '='];

/** Touches dont le signe tapé n'est pas celui que l'on lit : x1, ~A, P_A(. */
const LETTER_KEYS = /^(?:x\d|~|P_)/;

/** Nombre de touches sur une rangée, au plus. */
const MAX_ROW_LENGTH = 6;

/** Autres touches, et exemple, selon la sorte de réponse (voir math/answer.js). */
const KINDS = {
    number: { keys: ['x', 'x²', '²', '√', '(', ')', 'Δ'], example: '−3, 5/2 ou 1+√5' },
    set: {
        keys: ['x', 'x²', '²', '√', '(', ')', 'Δ', ';', '∅'],
        example: '−1 ; 5/2, ou ∅ s’il n’y en a pas',
    },
    interval: {
        keys: ['x²', '²', '√', 'Δ', ';', '∅', ']', '[', '−∞', '+∞', '∪', 'ℝ'],
        example: ']−∞ ; 2] ∪ [5 ; +∞[',
    },
    expanded: { keys: ['x', 'x²', '²', '(', ')'], example: '3x² − 2x + 1' },
    factored: { keys: ['x', 'x²', '²', '(', ')', '√'], example: '2(x − 1)(x + 3)' },
    function: {
        keys: ['x', 'x²', '²', '^', '√', '(', ')'],
        example: '3x² − 1/x, ou 1/(2√x)',
    },
    formula: { keys: ['²', '^', '√', '(', ')'], example: 'de mémoire' },
    line: { keys: ['x', 'y', '²', '(', ')'], example: 'y = 3x − 2' },
    canonical: { keys: ['x', 'x²', '²', '(', ')'], example: '2(x − 1)² + 3' },
};

/** Ce qu'il faut corriger dans l'écriture, sans compter d'erreur. */
const MESSAGES = {
    [ANSWER_STATUS.UNREADABLE]: 'Je n’arrive pas à lire cette réponse. Vérifiez son écriture.',
    [ANSWER_STATUS.OTHER_FORM]: 'C’est bien égal, mais ce n’est pas la forme demandée.',
    [ANSWER_STATUS.PARENTHESES]:
        'Ajoutez des parenthèses autour du dénominateur, par exemple 1/(2a) : regardez l’aperçu.',
    [ANSWER_STATUS.APPROXIMATE]: 'Vous y êtes presque : donnez la valeur exacte, pas arrondie.',
};

/** Part de l'écran qui reste visible au-dessus du clavier de l'application. */
const READING_SHARE = 0.5;

const NO_ANSWER_MESSAGE = 'Terminez par une ligne qui donne la réponse, par exemple x = 3.';

const WORK_ADVICE =
    'Écrivez votre calcul ligne à ligne, avec Entrée ou ↵. La dernière ligne est votre réponse.';

const DRAFT_ADVICE = 'Écrivez votre calcul ligne à ligne, avec Entrée ou ↵.';

/**
 * Partage les touches en rangées égales, assez larges pour le doigt.
 *
 * @param {string[]} keys Signes.
 * @return {string[][]} Une ou deux rangées.
 */
function splitKeys(keys) {
    const middle = Math.ceil(keys.length / 2);
    return keys.length > MAX_ROW_LENGTH ? [keys.slice(0, middle), keys.slice(middle)] : [keys];
}

/**
 * Affiche une rangée de touches.
 *
 * @param {string[]} keys Signes.
 * @param {string} [lastKey] Touche ajoutée à la fin, en HTML.
 * @return {string} HTML.
 */
function renderKeys(keys, lastKey = '') {
    const buttons = joinHtml(
        keys,
        (key) => `
            <button type="button" class="key" data-action="insert" data-key="${key}">${LETTER_KEYS.test(key) ? KEY_LABELS[key] || key : key}</button>`,
    );
    return `<div class="keys">${buttons}${lastKey}</div>`;
}

/**
 * Champ où taper une réponse, avec un aperçu et des touches pour les signes absents du clavier.
 *
 * Props : `kind` (sorte de réponse), `value` (texte de départ), `onInput`, qui reçoit chaque
 * saisie. `letters` donne les lettres utiles, si la réponse n'est pas en x. Pour écrire un calcul ligne à ligne : `work`, objet `{ lines, current }` où le champ
 * retient ce qui est écrit. Pour valider dans le champ : `expected` (réponse attendue), `onSubmit`,
 * qui reçoit le texte et vrai s'il est juste, et `onGiveUp`.
 */
class FormulaField extends Component {
    state = { answer: '', message: '', isLocked: false, editedLine: -1 };

    /**
     * Écoute Entrée, qui passe à la ligne suivante. Sur une ligne vide, Entrée valide.
     *
     * @return {void}
     */
    onMount() {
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
     * Dit si l'on écrit un calcul ligne à ligne. Une formule sue par cœur tient sur une ligne.
     *
     * @return {boolean} Faux si Entrée doit valider.
     */
    hasLines() {
        return Boolean(this.props.work) && this.props.kind !== 'formula';
    }

    /**
     * Part du texte déjà saisi, s'il y en a un.
     *
     * @param {Object} props Valeurs reçues.
     * @return {void}
     */
    setProps(props) {
        this.state = { ...this.state, answer: props.work?.current || props.value || '' };
        super.setProps(props);
    }

    /**
     * Affiche le champ, l'aperçu, les touches et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { kind, onSubmit, work, chapter, letters = [] } = this.props;
        if (!kind) {
            return '';
        }
        const { answer, message, isLocked } = this.state;
        const lines = work ? this.renderLines() : '';
        if (isLocked) {
            return lines;
        }
        const { keys, example } = KINDS[kind];
        const hasLines = this.hasLines();
        const nextKey = hasLines
            ? '<button type="button" class="key enter" data-action="addLine" aria-label="Ligne suivante">↵</button>'
            : '';
        const keyboard =
            (letters.length ? renderKeys(letters) : '') +
            renderKeys(OPERATOR_KEYS, nextKey) +
            splitKeys(keys)
                .map((row) => renderKeys(row))
                .join('');
        const buttons =
            renderButton('Valider', 'submit') + renderButton('Je ne sais pas', 'giveUp', 'alt');
        return `
            ${lines}
            <div ${onSubmit ? '' : 'data-before-answer'}>
            <input class="inp" data-keyboard="${kind}" data-chapter="${chapter || ''}" data-letters="${letters.join(' ')}" ${getInputMode()} aria-label="${hasLines ? 'Votre calcul' : 'Votre réponse'}"
                placeholder="${example}"
                autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
                data-on-input="updatePreview" value="${escapeHtml(answer)}">
            <p class="preview" data-visible aria-live="polite">${renderPreview(answer)}</p>
            ${message ? `<p class="advice" role="status">${message}</p>` : ''}
            ${keyboard}
            ${renderKeyboardLink()}
            ${onSubmit ? buttons : ''}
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
            const advice = onSubmit ? WORK_ADVICE : DRAFT_ADVICE;
            return isLocked || !this.hasLines()
                ? ''
                : `<p class="small" data-before-answer>${advice}</p>`;
        }
        const checks = checkLines(work.lines, this.props);
        return renderWork(work.lines, checks, { editedLine, canEdit: !isLocked });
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
        if (editedLine >= 0) {
            work.lines.splice(editedLine, 1, ...(text ? [text] : []));
        } else if (text) {
            work.lines.push(text);
        }
        work.current = '';
        this.state.answer = '';
        this.state.editedLine = -1;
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
     * Revient au clavier de l'application. Le choix est retenu.
     *
     * @return {void}
     */
    useAppKeyboard() {
        store.set('usesPhoneKeyboard', false);
        this.refresh();
        this.find('[data-keyboard]').focus();
    }

    /**
     * Reprend une ligne déjà écrite. Vidée, elle disparaît.
     *
     * @param {HTMLElement} button Ligne.
     * @return {void}
     */
    editLine(button) {
        const { work } = this.props;
        const editedLine = Number(button.dataset.line);
        const isReplacing = this.state.editedLine >= 0;
        const line = work.lines[editedLine];
        if (isReplacing || this.find('.inp').value.trim()) {
            this.storeLine();
        }
        const rank = work.lines.indexOf(line);
        work.current = line;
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
        this.state.answer = value;
        if (this.props.work) {
            this.props.work.current = value;
        }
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
        const { work } = this.props;
        if (this.state.editedLine >= 0) {
            this.addLine();
        }
        const current = this.find('.inp').value.trim();
        const answer = getWorkAnswer(kind, work.lines, current);
        if (!answer) {
            this.setState({ message: work.lines.length || current ? NO_ANSWER_MESSAGE : '' });
            return;
        }
        const status = checkAnswer(kind, answer, expected);
        const message = MESSAGES[status] || '';
        if (!message) {
            this.storeLine();
        }
        this.setState({ message, isLocked: !message });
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
        this.storeLine();
        this.setState({ message: '', isLocked: true });
        this.props.onGiveUp();
    }
}

defineComponent('m-formula-field', FormulaField);
