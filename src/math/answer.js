/**
 * @file Correction d’une réponse tapée : nombre, ensemble de solutions, expression ou intervalles.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate } from './evaluate.js';
import { hasForm } from './forms.js';
import { parseExpression, parseRow } from './parser.js';
import { areSameFormulas } from './symbolic.js';
import { readTable, UNKNOWN } from './table.js';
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
};

/** Valeurs de x où l'on compare deux expressions. */
const SAMPLE_VALUES = [-2.7, -1.3, 0.4, 1.9, 3.1];

/** Valeur positive de plus, pour les fonctions qui ne sont définies que là. */
const EXTRA_SAMPLE = 5.3;

/** Écart relatif sous lequel une réponse fausse est sans doute une valeur approchée. */
const APPROXIMATION = 0.02;

const EMPTY_SET_PATTERN =
    /^(?:∅|\\?\{\s*\\?\}|aucune?(?: solution| racine)?|pas de solution|vide)$/i;

/** Début facultatif d'une réponse : « S = », « x = », « x1 = », « f(x) = »… */
const PREFIX_PATTERN = /^(?:S|P|Δ|[a-zαβ](?:_?\d)?|y|[a-zA-Z]'?\(x\))\s*(?:=|∈)\s*/;

/**
 * Retire le début facultatif d'une réponse, par exemple « x = ».
 *
 * @param {string} text Réponse.
 * @return {string} Valeur seule.
 */
function removePrefix(text) {
    return normalizeFormula(text).trim().replace(PREFIX_PATTERN, '').trim();
}

/**
 * Calcule un nombre tapé, qui peut être un pourcentage.
 *
 * @param {string} text Nombre.
 * @return {number} Valeur.
 */
function readNumber(text) {
    const [, content, percent] = removePrefix(text).match(/^(.*?)(\s*%)?$/);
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
function compareNumbers(given, expected) {
    if (areEqual(given, expected)) {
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
function compareSets(given, expected) {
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
 * Compare deux expressions en x, puis contrôle la forme demandée.
 *
 * @param {string} given Expression donnée.
 * @param {string} expected Expression attendue.
 * @param {string} form Forme demandée (voir forms.js).
 * @return {string} Résultat.
 */
function compareExpressions(given, expected, form) {
    const givenNode = parseExpression(removePrefix(given));
    const expectedNode = parseExpression(expected);
    const isEqual = SAMPLE_VALUES.every((value) =>
        areEqual(evaluate(givenNode, { x: value }), evaluate(expectedNode, { x: value })),
    );
    if (!isEqual) {
        return ANSWER_STATUS.WRONG;
    }
    return hasForm(givenNode, form) ? ANSWER_STATUS.CORRECT : ANSWER_STATUS.OTHER_FORM;
}

/**
 * Compare deux fonctions, sans contrôler leur forme. Certaines ne sont pas définies partout,
 * comme √x : on compare là où la réponse attendue a une valeur.
 *
 * @param {string} given Expression donnée, en x ou en h.
 * @param {string} expected Expression attendue.
 * @return {string} Résultat.
 */
function compareFunctions(given, expected) {
    const [givenNode, expectedNode] = [removePrefix(given), expected].map(parseExpression);
    const isEqual = [...SAMPLE_VALUES, EXTRA_SAMPLE].every((value) => {
        const values = { x: value, h: value / 3 + 0.05 };
        const image = evaluate(expectedNode, values);
        return Number.isNaN(image) || areEqual(evaluate(givenNode, values), image);
    });
    return isEqual ? ANSWER_STATUS.CORRECT : ANSWER_STATUS.WRONG;
}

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
 * @param {Object[]} given Intervalles donnés.
 * @param {Object[]} expected Intervalles attendus.
 * @return {string} Résultat.
 */
function compareIntervals(given, expected) {
    const listBounds = (intervals) => intervals.flatMap(({ start, end }) => [start, end]);
    const listSides = (intervals) =>
        intervals.map(({ hasStart, hasEnd }) => `${hasStart}${hasEnd}`).join();
    if (listSides(given) !== listSides(expected)) {
        return ANSWER_STATUS.WRONG;
    }
    return compareSets(listBounds(given), listBounds(expected));
}

/**
 * Liste les nombres d'un tableau de variations, sans les cases vides.
 *
 * @param {import('./table.js').VariationTable} table Tableau.
 * @return {number[]} Valeurs de x, puis images.
 */
function readTableNumbers({ bounds, values }) {
    return [...bounds, ...values.filter(Boolean)].map(readNumber);
}

/**
 * Compare deux tableaux de variations.
 *
 * @param {string} givenText Tableau donné.
 * @param {string} expectedText Tableau attendu.
 * @return {string} Résultat.
 */
function compareTables(givenText, expectedText) {
    const [given, expected] = [givenText, expectedText].map(readTable);
    const numbers = readTableNumbers(given);
    if ([...given.arrows, ...given.signs].includes(UNKNOWN)) {
        throw new FormulaError('il manque une flèche ou un signe');
    }
    const describe = ({ signs, arrows }) => [...signs, ...arrows].join('');
    if (describe(given) !== describe(expected)) {
        return ANSWER_STATUS.WRONG;
    }
    if (given.values.some((value, index) => !value && expected.values[index])) {
        throw new FormulaError('il manque une image');
    }
    return given.values.every((value, index) => !value === !expected.values[index])
        ? compareSets(numbers, readTableNumbers(expected))
        : ANSWER_STATUS.WRONG;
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

/** Correction de chaque sorte de réponse. Les clés sont les valeurs du champ `expect`. */
/**
 * Compare deux formules écrites avec des lettres. « -b/2a » veut dire « (-b/2)a » : plutôt que de
 * compter une erreur, on demande des parenthèses.
 *
 * Les probabilités s'écrivent aussi p(A) ou PA(B).
 *
 * @param {string} given Formule donnée, avec ou sans son membre de gauche.
 * @param {string} expected Formule attendue.
 * @return {string} Résultat.
 */
function compareFormulas(given, expected) {
    const text = normalizeFormula(given.slice(given.lastIndexOf('=') + 1))
        .replace(/x([0-2])/g, 'x_$1')
        .replace(/p(?=_|\(\s*~?[A-Z])/g, 'P')
        .replace(/P(~?[A-Z])\(/g, 'P_$1(')
        .trim();
    if (areSameFormulas(text, expected)) {
        return ANSWER_STATUS.CORRECT;
    }
    const grouped = text.replace(/\/(\d+(?:√?[a-zα-ω](?:_\d)?'?)+)/g, '/($1)');
    return grouped !== text && areSameFormulas(grouped, expected)
        ? ANSWER_STATUS.PARENTHESES
        : ANSWER_STATUS.WRONG;
}

const COMPARERS = {
    number: (given, expected) => compareNumbers(readNumber(given), readNumber(expected)),
    set: (given, expected) => compareSets(readSet(given), readSet(expected)),
    interval: (given, expected) => compareIntervals(readIntervals(given), readIntervals(expected)),
    expanded: (given, expected) => compareExpressions(given, expected, 'expanded'),
    factored: (given, expected) => compareExpressions(given, expected, 'factored'),
    canonical: (given, expected) => compareExpressions(given, expected, 'canonical'),
    function: compareFunctions,
    line: (given, expected) => compareExpressions(given, expected, 'expanded'),
    table: compareTables,
    formula: compareFormulas,
};

/** Sortes de réponses que l'on peut taper. */
export const TYPED_KINDS = Object.keys(COMPARERS);

/**
 * Corrige une réponse tapée.
 *
 * @param {string} kind Sorte de réponse (voir TYPED_KINDS).
 * @param {string} given Réponse donnée.
 * @param {string} expected Réponse attendue.
 * @return {string} Résultat (voir ANSWER_STATUS).
 */
export function checkAnswer(kind, given, expected) {
    try {
        return COMPARERS[kind](given, expected);
    } catch (error) {
        if (error instanceof FormulaError) {
            return ANSWER_STATUS.UNREADABLE;
        }
        throw error;
    }
}
