/**
 * @file Tableau de variations à compléter.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { getInputMode } from '../core/keyboard-choice.js';
import { store } from '../core/state.js';
import { escapeHtml, joinHtml } from '../core/text.js';
import { ANSWER_STATUS, checkAnswer } from '../math/answer.js';
import {
    DOWN,
    getArrowName,
    isInfinite,
    readTable,
    renderArrow,
    renderCells,
    UNKNOWN,
    UP,
    writeTable,
} from '../math/table.js';
import { renderButton, renderKeyboardLink } from './markup.js';

/** Signes utiles, absents de certains claviers de téléphone. */
const KEYS = ['−', '/', '√', '−∞', '+∞'];

const EMPTY_TABLE = 'table: ; ; | ? ?';

const SHORT_TABLE = 'table: ; | ?';

const ADVICE =
    'Écrivez les valeurs, et touchez une flèche pour changer son sens. Sous −∞ et +∞, laissez vide.';

const MESSAGES = {
    [ANSWER_STATUS.UNREADABLE]: 'Il manque une valeur ou une flèche, ou une case est mal écrite.',
    [ANSWER_STATUS.APPROXIMATE]: 'Vous y êtes presque : donnez les valeurs exactes, pas arrondies.',
};

/**
 * Tableau de variations à compléter.
 *
 * Props : `value` (tableau de départ), `onInput`, qui reçoit le tableau à chaque changement ; et,
 * pour valider dans le tableau : `expected`, `onSubmit`, qui reçoit le tableau et vrai s'il est
 * juste, et `onGiveUp`.
 */
class VariationTableField extends Component {
    state = { table: null, message: '', isLocked: false };

    /**
     * Part du tableau déjà commencé, s'il y en a un.
     *
     * @param {Object} props Valeurs reçues.
     * @return {void}
     */
    setProps(props) {
        this.state = { ...this.state, table: readTable(props.value || EMPTY_TABLE) };
        super.setProps(props);
    }

    /**
     * Retient la dernière case touchée, où écrivent les touches.
     *
     * @return {void}
     */
    onMount() {
        this.addEventListener('focusin', ({ target }) => {
            if (target.matches('.cell')) {
                this.lastCell = [target.dataset.row, Number(target.dataset.index)];
            }
        });
    }

    /**
     * Affiche le tableau, les touches et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { table, message, isLocked } = this.state;
        if (!table || isLocked) {
            return '';
        }
        const cells = renderCells(table, {
            bound: (text, index) => this.renderCell('bounds', text, index),
            arrow: (arrow, index) => `
                <button type="button" class="${arrow === UNKNOWN ? 'empty' : ''}"
                    data-action="turnArrow" data-index="${index}"
                    aria-label="Flèche ${index + 1} : ${getArrowName(arrow)}">${renderArrow(arrow)}</button>`,
            value: (text, index) => this.renderCell('values', text, index),
        });
        const keys = joinHtml(
            KEYS,
            (key) =>
                `<button type="button" class="key" data-action="insert" data-key="${key}">${key}</button>`,
        );
        const sizeLabel = table.bounds.length > 2 ? 'Retirer une colonne' : 'Ajouter une colonne';
        const buttons =
            renderButton('Valider', 'submit') + renderButton('Je ne sais pas', 'giveUp', 'alt');
        return `
            <p class="small">${ADVICE}</p>
            <span class="vtable editable" data-visible>${cells}</span>
            <button type="button" class="known" data-action="changeSize">${sizeLabel}</button>
            ${message ? `<p class="advice" role="status">${message}</p>` : ''}
            <div class="keys">${keys}</div>
            ${renderKeyboardLink()}
            ${this.props.onSubmit ? buttons : ''}`;
    }

    /**
     * Affiche une case où écrire.
     *
     * @param {string} row 'bounds' pour x, 'values' pour f(x).
     * @param {string} text Contenu.
     * @param {number} index Colonne.
     * @return {string} HTML.
     */
    renderCell(row, text, index) {
        const name = row === 'bounds' ? 'Valeur de x' : 'Image';
        return `<input class="cell" data-keyboard="table" ${getInputMode()} aria-label="${name}, colonne ${index + 1}" autocomplete="off"
            data-row="${row}" data-index="${index}" data-on-input="updateCell"
            value="${escapeHtml(text)}">`;
    }

    /**
     * Retient le contenu d'une case.
     *
     * @param {HTMLInputElement} input Case.
     * @return {void}
     */
    updateCell({ dataset, value }) {
        this.state.table[dataset.row][dataset.index] = value.replace(/[;|?↗↘]/g, '').trim();
        this.report();
    }

    /**
     * Prévient du changement.
     *
     * @return {void}
     */
    report() {
        const { table } = this.state;
        const isEmpty =
            ![...table.bounds, ...table.values].some(Boolean) &&
            table.arrows.every((arrow) => arrow === UNKNOWN);
        if (this.props.onInput) {
            this.props.onInput(isEmpty ? '' : writeTable(table));
        }
    }

    /**
     * Change le sens d'une flèche.
     *
     * @param {HTMLElement} button Flèche.
     * @return {void}
     */
    turnArrow({ dataset }) {
        const { table } = this.state;
        const { index } = dataset;
        table.arrows[index] = table.arrows[index] === UP ? DOWN : UP;
        this.report();
        this.setState({ message: '' });
        this.find(`[data-action="turnArrow"][data-index="${index}"]`).focus();
    }

    /**
     * Passe de trois valeurs de x à deux, ou l'inverse. Les extrémités restent.
     *
     * @return {void}
     */
    changeSize() {
        const { bounds, values } = this.state.table;
        const table = readTable(bounds.length > 2 ? SHORT_TABLE : EMPTY_TABLE);
        const last = table.bounds.length - 1;
        [table.bounds[0], table.values[0]] = [bounds[0], values[0]];
        table.bounds[last] = bounds[bounds.length - 1];
        table.values[last] = values[values.length - 1];
        this.state.table = table;
        this.report();
        this.setState({ message: '' });
    }

    /**
     * Écrit un signe dans la dernière case touchée.
     *
     * @param {HTMLElement} button Touche.
     * @return {void}
     */
    insert({ dataset }) {
        const [row, index] = this.lastCell || ['bounds', 0];
        const cell = this.find(`.cell[data-row="${row}"][data-index="${index}"]`);
        if (!cell) {
            return;
        }
        cell.setRangeText(dataset.key, cell.selectionStart, cell.selectionEnd, 'end');
        cell.focus();
        this.updateCell(cell);
    }

    /**
     * Passe à la case suivante, de gauche à droite puis de haut en bas.
     *
     * @return {void}
     */
    goNext() {
        const cells = [...this.querySelectorAll('.cell')];
        const next = cells[cells.indexOf(document.activeElement) + 1];
        if (next) {
            next.focus({ preventScroll: true });
            next.select();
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
     * Corrige le tableau. Un tableau incomplet ne compte pas comme une erreur.
     *
     * @return {void}
     */
    submit() {
        const { table } = this.state;
        table.values = table.values.map((value, index) =>
            isInfinite(table.bounds[index]) ? '' : value,
        );
        const answer = writeTable(table);
        const status = checkAnswer('table', answer, this.props.expected);
        const message = MESSAGES[status] || '';
        this.setState({ message, isLocked: !message });
        if (!message) {
            this.props.onSubmit(answer, status === ANSWER_STATUS.CORRECT);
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

defineComponent('m-variation-table', VariationTableField);
