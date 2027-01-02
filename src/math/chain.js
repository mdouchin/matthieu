/**
 * @file Chaîne de termes reliés par des flèches, avec ce que l'on fait à chaque étape.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';
import { renderText } from './rich-text.js';

const CHAIN_PREFIX = 'chain:';

/**
 * Lit une chaîne.
 *
 * @param {string} text Par exemple « chain: 1 ; 5 ; 13 | × 2 + 3 » : les termes, puis l'opération.
 * @return {{terms: string[], operation: string}} Chaîne.
 */
export function readChain(text) {
    const [terms, operation = ''] = text.replace(CHAIN_PREFIX, '').split(' | ');
    return { terms: terms.split(';').map((term) => term.trim()), operation: operation.trim() };
}

/**
 * Affiche une chaîne : chaque flèche porte l'opération qui mène au terme suivant.
 *
 * @param {string} text Description (voir readChain).
 * @return {string} HTML.
 */
export function renderChain(text) {
    const { terms, operation } = readChain(text);
    const arrow = `<i><small>${renderText(operation)}</small>
        <svg viewBox="0 0 34 10" aria-hidden="true"><path d="M1 5H32M27 1l5 4-5 4"/></svg></i>`;
    const items = joinHtml(
        terms,
        (term, index) => `${index ? arrow : ''}<b>${renderText(term)}</b>`,
    );
    return `<div class="term-chain">${items}</div>`;
}
