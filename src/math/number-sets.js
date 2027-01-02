/**
 * @file Nombres et ensembles de nombres tapés : lecture et comparaison.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate, isSameValue } from './evaluate.js';
import { parseExpression } from './parser.js';
import { FormulaError, normalizeFormula } from './tokenizer.js';

/**
 * Résultats possibles d'une correction. Seul WRONG compte comme une erreur ; les suivants
 * demandent de corriger l'écriture, sans pénalité.
 */
export const ANSWER_STATUS = {
    CORRECT: 'correct',
    WRONG: 'wrong',
    UNREADABLE: 'unreadable',
    OTHER_FORM: 'otherForm',
    APPROXIMATE: 'approximate',
    PARENTHESES: 'parentheses',
    NOT_COMPUTED: 'notComputed',
    EXPONENT: 'exponent',
};

/** Écart relatif sous lequel une réponse fausse est sans doute une valeur approchée. */
const APPROXIMATION = 0.02;

/** Façons d'écrire qu'il n'y a pas de solution. */
export const EMPTY_SET_PATTERN =
    /^(?:∅|\\?\{\s*\\?\}|aucune?(?: solution| racine)?|pas de solution|vide)$/i;

/** Début facultatif d'une réponse : « S = », « x = », « x1 = », « f(x) = », « u_n = »… */
const PREFIX_PATTERN =
    /^(?:Card\([^=]*\)|S|P|Δ|[a-zαβ](?:_?\d+)?|[a-zS]_?n|[a-zS]_\([^()]*\)|S_?\d+|[a-zA-Z]'?\([xn]\))\s*(?:=|∈)\s*/;

/**
 * Retire le début facultatif d'une réponse, par exemple « x = ».
 *
 * @param {string} text Réponse.
 * @return {string} Valeur seule.
 */
export function removePrefix(text) {
    return normalizeFormula(text).trim().replace(PREFIX_PATTERN, '').trim();
}

/**
 * Calcule un nombre tapé, qui peut être un pourcentage.
 *
 * @param {string} text Nombre.
 * @return {number} Valeur.
 */
export function readNumber(text) {
    // « 60° » et « 60 degrés » répondent à une question posée en degrés
    const number = removePrefix(text).replace(/°$/, '');
    const [, content, percent] = number.match(/^(.*?)(\s*%)?$/);
    const value = evaluate(parseExpression(content)) / (percent ? 100 : 1);
    if (Number.isNaN(value)) {
        throw new FormulaError('ce calcul n’a pas de résultat');
    }
    return value;
}

/**
 * Lit un ensemble de nombres, sans répétition.
 *
 * @param {string} text Par exemple « 2 ; 3 », « x = 2 ou x = 3 », « S = {2 ; 3} » ou « ∅ ».
 * @return {number[]} Nombres, du plus petit au plus grand.
 */
export function readSet(text) {
    const content = removePrefix(text);
    if (EMPTY_SET_PATTERN.test(content)) {
        return [];
    }
    const values = content
        .replace(/^\\?\{|\\?\}$/g, '')
        .split(/;|\bet\b|\bou\b/)
        .map(readNumber);
    values.sort((first, second) => first - second);
    return values.filter((value, index) => !index || !areEqual(value, values[index - 1]));
}

/**
 * Compare deux nombres.
 *
 * @param {number} given Nombre donné.
 * @param {number} expected Nombre attendu.
 * @return {string} Résultat (voir ANSWER_STATUS).
 */
export function compareNumbers(given, expected) {
    if (isSameValue(given, expected)) {
        return ANSWER_STATUS.CORRECT;
    }
    const isClose =
        Number.isFinite(expected) &&
        Math.abs(given - expected) <= APPROXIMATION * Math.abs(expected);
    const isExpectedSimple = Number.isInteger(expected * 100);
    return isClose && !isExpectedSimple ? ANSWER_STATUS.APPROXIMATE : ANSWER_STATUS.WRONG;
}

/**
 * Compare deux ensembles de nombres rangés.
 *
 * @param {number[]} given Nombres donnés.
 * @param {number[]} expected Nombres attendus.
 * @return {string} Résultat.
 */
export function compareSets(given, expected) {
    if (given.length !== expected.length) {
        return ANSWER_STATUS.WRONG;
    }
    const results = given.map((value, index) => compareNumbers(value, expected[index]));
    if (results.includes(ANSWER_STATUS.WRONG)) {
        return ANSWER_STATUS.WRONG;
    }
    return results.includes(ANSWER_STATUS.APPROXIMATE)
        ? ANSWER_STATUS.APPROXIMATE
        : ANSWER_STATUS.CORRECT;
}

/**
 * Range les nombres d'un ensemble de solutions, du plus petit au plus grand.
 *
 * @param {string} text Nombres séparés par « ; », ou « ∅ ».
 * @return {string} Même ensemble, rangé.
 */
export function sortSet(text) {
    if (!text.includes(';')) {
        return text;
    }
    return text
        .split(';')
        .map((part) => ({ part: part.trim(), value: evaluate(parseExpression(part)) }))
        .sort((first, second) => first.value - second.value)
        .map(({ part }) => part)
        .join(' ; ');
}
