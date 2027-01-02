/**
 * @file Tableau de variations à compléter.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { defineComponent } from '../core/component.js';
import { getInputMode } from '../core/keyboard-choice.js';
import { escapeHtml, joinHtml } from '../core/text.js';
import { checkAnswer } from '../math/answer.js';
import { ANSWER_STATUS } from '../math/number-sets.js';
import {
    createTable,
    DOWN,
    getArrowName,
    isInfinite,
    readTable,
    renderArrow,
    renderCells,
    renderSign,
    UNKNOWN,
    UP,
    writeTable,
} from '../math/table.js';
import { AnswerField } from './answer-field.js';
import { findConstant } from './keyboard-keys.js';
import { renderKeyboardLink } from './markup.js';

/** Signes utiles, absents de certains claviers de téléphone. */
const KEYS = ['−', '/', '√', '−∞', '+∞'];

/** Nombre de valeurs de x : au départ, au moins et au plus. */
const COLUMNS = { start: 3, min: 2, max: 5 };

const ADVICE =
    'Écrivez les valeurs, et touchez une flèche ou un signe pour le changer. Laissez vide sous −∞ et +∞, et là où la fonction n’est pas définie.';

/** Ce qu'il faut corriger dans l'écriture, sans compter d'erreur. */
const MESSAGES = {
    [ANSWER_STATUS.UNREADABLE]:
        'Il manque une valeur, une flèche ou un signe, ou une case est mal écrite.',
    [ANSWER_STATUS.APPROXIMATE]: 'Vous y êtes presque : donnez les valeurs exactes, pas arrondies.',
};

/**
 * Tableau de variations à compléter.
 *
 * Props : `value` (tableau de départ), `onInput`, qui reçoit le tableau à chaque changement,
 * `expected` (tableau attendu), et celles d'AnswerField.
 */
class VariationTableField extends AnswerField {
    state = { table: null, message: '', isLocked: false };

    /**
     * Part du tableau déjà commencé, s'il y en a un.
     *
     * @param {Object} props Valeurs reçues.
     * @return {void}
     */
    setProps(props) {
        this.keepState({ table: this.createStart(props) });
        super.setProps(props);
    }

    /**
     * Donne le tableau de départ. La ligne du signe de f'(x) est là si la réponse en a une.
     *
     * @param {Object} props Valeurs reçues.
     * @return {import('../math/table.js').VariationTable} Tableau.
     */
    createStart({ value, expected }) {
        const hasSigns = readTable(expected).signs.length > 0;
        return value ? readTable(value) : createTable(COLUMNS.start, hasSigns);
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
        const { letters = [] } = this.props;
        if (!table || isLocked) {
            return '';
        }
        const cells = renderCells(table, {
            bound: (text, index) => this.renderCell('bounds', text, index),
            sign: (sign, index) => `
                <button type="button" class="${sign === UNKNOWN ? 'empty' : ''}"
                    data-action="turnSign" data-index="${index}"
                    aria-label="Signe ${index + 1} : ${sign}">${renderSign(sign)}</button>`,
            arrow: (arrow, index) => `
                <button type="button" class="${arrow === UNKNOWN ? 'empty' : ''}"
                    data-action="turnArrow" data-index="${index}"
                    aria-label="Flèche ${index + 1} : ${getArrowName(arrow)}">${renderArrow(arrow)}</button>`,
            value: (text, index) => this.renderCell('values', text, index),
        });
        const keys = joinHtml(
            [...KEYS, findConstant(letters)].filter(Boolean),
            (key) =>
                `<button type="button" class="key" data-action="insert" data-key="${key}">${key}</button>`,
        );
        return `
            <p class="small">${ADVICE}</p>
            <span class="vtable editable" data-visible>${cells}</span>
            <div class="links">
                ${this.renderSizeLink('Retirer une colonne', -1, COLUMNS.min)}
                ${this.renderSizeLink('Ajouter une colonne', 1, COLUMNS.max)}
            </div>
            ${message ? `<p class="advice" role="status">${message}</p>` : ''}
            <div class="keys">${keys}</div>
            ${renderKeyboardLink()}
            ${this.renderButtons()}`;
    }

    /**
     * Affiche le lien qui change le nombre de colonnes.
     *
     * @param {string} label Texte.
     * @param {number} step 1 pour ajouter, -1 pour retirer.
     * @param {number} limit Nombre de colonnes où le lien disparaît.
     * @return {string} HTML.
     */
    renderSizeLink(label, step, limit) {
        return this.state.table.bounds.length === limit
            ? ''
            : `<button type="button" class="known" data-action="changeSize" data-step="${step}">${label}</button>`;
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
        const { letters = [] } = this.props;
        return `<input class="cell" data-keyboard="table" data-letters="${letters.join(' ')}" ${getInputMode()} aria-label="${name}, colonne ${index + 1}" autocomplete="off"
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
            [...table.arrows, ...table.signs].every((mark) => mark === UNKNOWN);
        if (this.props.onInput) {
            this.props.onInput(isEmpty ? '' : writeTable(table));
        }
    }

    /**
     * Change un signe de f'(x).
     *
     * @param {HTMLElement} button Signe.
     * @return {void}
     */
    turnSign({ dataset }) {
        this.turn('signs', dataset, ['+', '-']);
    }

    /**
     * Change le sens d'une flèche.
     *
     * @param {HTMLElement} button Flèche.
     * @return {void}
     */
    turnArrow({ dataset }) {
        this.turn('arrows', dataset, [UP, DOWN]);
    }

    /**
     * Passe d'une marque à l'autre, et garde le curseur sur ce bouton.
     *
     * @param {string} row 'signs' ou 'arrows'.
     * @param {DOMStringMap} dataset Données du bouton.
     * @param {string[]} marks Les deux marques possibles.
     * @return {void}
     */
    turn(row, { action, index }, [first, second]) {
        const marks = this.state.table[row];
        marks[index] = marks[index] === first ? second : first;
        this.report();
        this.setState({ message: '' });
        this.find(`[data-action="${action}"][data-index="${index}"]`).focus();
    }

    /**
     * Ajoute ou retire une valeur de x, avant la dernière. Les autres restent.
     *
     * @param {HTMLElement} button Lien touché.
     * @return {void}
     */
    changeSize({ dataset }) {
        const { table } = this.state;
        const isAdding = Number(dataset.step) > 0;
        const place = table.bounds.length - 1;
        for (const [row, mark] of [
            ['bounds', ''],
            ['values', ''],
            ['arrows', UNKNOWN],
            ['signs', UNKNOWN],
        ]) {
            if (!table[row].length) {
                continue;
            }
            if (isAdding) {
                table[row].splice(place, 0, mark);
            } else {
                table[row].splice(place - 1, 1);
            }
        }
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
     * Donne la touche du clavier de l'application qui passe à la suite.
     *
     * @return {string} Signe.
     */
    getNextKey() {
        return '⇥';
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
