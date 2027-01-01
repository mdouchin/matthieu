/**
 * @file Touches placées sous un champ, pour les signes absents d'un clavier d'ordinateur.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';
import { renderKeyLabel } from './keyboard-keys.js';

/** Touches des opérations, les mêmes et à la même place pour toutes les réponses. */
const OPERATOR_KEYS = ['+', '−', '×', '/', '='];

/** Signes absents d'un clavier d'ordinateur. */
const SPECIAL_KEYS = /^(?:~|P_|[a-zS]_)|[α-ω∩∪]/;

/** Autres touches, et exemple, selon la sorte de réponse (voir math/answer.js). */
const KINDS = {
    number: { keys: ['x', 'x²', '²', '√', '(', ')', 'Δ'], example: '−3, 5/2 ou 1+√5' },
    percent: { keys: ['(', ')', '%'], example: '−20 %' },
    set: {
        keys: ['x', 'x²', '²', '√', '(', ')', 'Δ', ';', '∅'],
        example: 'x = −1 ou x = 5/2',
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
    sequence: { keys: ['n', '^', '²', '(', ')'], example: '5 + 3n, ou 2×3^n' },
    formula: { keys: ['²', '^', '√', '(', ')'], example: 'de mémoire' },
    line: { keys: ['x', 'y', '²', '(', ')'], example: 'y = 3x − 2' },
    canonical: { keys: ['x', 'x²', '²', '(', ')'], example: '2(x − 1)² + 3' },
};

/** Touches dont le signe tapé n'est pas celui que l'on lit : x1, ~A, P_A(. */
const LETTER_KEYS = /^(?:[a-zS]\d|[a-zS]_|~|P_)/;

/** Nombre de touches sur une rangée, au plus. */
const MAX_ROW_LENGTH = 6;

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
            <button type="button" class="key" data-action="insert" data-key="${key}">${LETTER_KEYS.test(key) ? renderKeyLabel(key) : key}</button>`,
    );
    return `<div class="keys">${buttons}${lastKey}</div>`;
}

/**
 * Donne l'exemple écrit dans un champ vide.
 *
 * @param {string} kind Sorte de réponse (voir math/answer.js).
 * @return {string} Exemple.
 */
export function getPlaceholder(kind) {
    return KINDS[kind].example;
}

/**
 * Affiche toutes les touches d'un champ. Un clavier d'ordinateur a déjà les lettres simples : on ne
 * les montre que pour une formule à savoir par cœur.
 *
 * @param {string} kind Sorte de réponse.
 * @param {string[]} letters Lettres utiles.
 * @param {boolean} hasLines Vrai si une touche passe à la ligne suivante.
 * @return {string} HTML.
 */
export function renderFieldKeys(kind, letters, hasLines) {
    const shownLetters =
        kind === 'formula' ? letters : letters.filter((key) => SPECIAL_KEYS.test(key));
    const nextKey = hasLines
        ? '<button type="button" class="key enter" data-action="addLine" aria-label="Ligne suivante">↵</button>'
        : '';
    return [
        shownLetters.length ? renderKeys(shownLetters) : '',
        renderKeys(OPERATOR_KEYS, nextKey),
        ...splitKeys(KINDS[kind].keys).map((row) => renderKeys(row)),
    ].join('');
}
