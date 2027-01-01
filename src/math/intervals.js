/**
 * @file Intervalles et réunions d'intervalles tapés : lecture et comparaison.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { evaluate } from './evaluate.js';
import { ANSWER_STATUS, compareSets, EMPTY_SET_PATTERN, removePrefix } from './number-sets.js';
import { parseRow } from './parser.js';
import { FormulaError } from './tokenizer.js';

/**
 * Lit un intervalle dans une ligne de maths.
 *
 * @param {Object[]} items Les cinq éléments : crochet, borne, point-virgule, borne, crochet.
 * @return {{start: number, end: number, hasStart: boolean, hasEnd: boolean}} Intervalle.
 */
function readInterval(items) {
    const [open, start, separator, end, close] = items;
    const isWellFormed =
        close &&
        ['[', ']'].includes(open.symbol) &&
        ['[', ']'].includes(close.symbol) &&
        separator.symbol === ';' &&
        start.node &&
        end.node;
    if (!isWellFormed) {
        throw new FormulaError('un intervalle s’écrit par exemple ]2 ; 5]');
    }
    return {
        start: evaluate(start.node),
        end: evaluate(end.node),
        hasStart: open.symbol === '[',
        hasEnd: close.symbol === ']',
    };
}

/**
 * Lit une réunion d'intervalles.
 *
 * @param {string} text Par exemple « ]-∞ ; 1] ∪ [3 ; +∞[ », « ℝ » ou « ∅ ».
 * @return {Object[]} Intervalles, dans l'ordre des nombres.
 */
function readIntervals(text) {
    const content = removePrefix(text);
    if (EMPTY_SET_PATTERN.test(content)) {
        return [];
    }
    if (/^[ℝR]$/.test(content)) {
        return [{ start: -Infinity, end: Infinity, hasStart: false, hasEnd: false }];
    }
    const items = parseRow(
        content.replace(/\]\s*[Uu]\s*(?=[[\]])/g, '] ∪ ').replace(/\[\s*[Uu]\s*(?=[[\]])/g, '[ ∪ '),
    );
    const intervals = [];
    for (let start = 0; start < items.length; start += 6) {
        intervals.push(readInterval(items.slice(start, start + 5)));
        const link = items[start + 5];
        if (link && link.symbol !== '∪') {
            throw new FormulaError('deux intervalles se réunissent avec le signe ∪');
        }
    }
    return intervals.sort((first, second) => first.start - second.start);
}

/**
 * Compare deux réunions d'intervalles, bornes et crochets compris.
 *
 * @param {string} givenText Réunion donnée.
 * @param {string} expectedText Réunion attendue.
 * @return {string} Résultat.
 */
export function compareIntervals(givenText, expectedText) {
    const [given, expected] = [givenText, expectedText].map(readIntervals);
    const listBounds = (intervals) => intervals.flatMap(({ start, end }) => [start, end]);
    const listSides = (intervals) =>
        intervals.map(({ hasStart, hasEnd }) => `${hasStart}${hasEnd}`).join();
    if (listSides(given) !== listSides(expected)) {
        return ANSWER_STATUS.WRONG;
    }
    return compareSets(listBounds(given), listBounds(expected));
}
