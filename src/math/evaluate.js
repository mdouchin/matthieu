/**
 * @file Calcul de la valeur d’une formule.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { parseExpression, parseRow } from './parser.js';
import { FormulaError } from './tokenizer.js';
import { splitMeasure } from './units.js';

/** Écart toléré entre deux nombres égaux, à cause des arrondis de l'ordinateur. */
const TOLERANCE = 1e-9;

/** En dessous, une valeur n'est qu'un reste d'arrondi : elle compte comme zéro. */
const ROUNDING_NOISE = 1e-15;

const CONSTANTS = { π: Math.PI, e: Math.E, '∞': Infinity, '+∞': Infinity };

/**
 * Calcule le plus grand diviseur commun de deux entiers.
 *
 * @param {number} first Premier entier.
 * @param {number} second Second entier.
 * @return {number} Diviseur positif.
 */
export function gcd(first, second) {
    return second ? gcd(second, first % second) : Math.abs(first);
}

/** Fonctions que l'on sait calculer. Seuls cos, sin et exp s'affichent ; les autres servent à data/. */
const FUNCTIONS = {
    abs: Math.abs,
    cos: Math.cos,
    sin: Math.sin,
    exp: Math.exp,
    gcd,
    isSquare: (value) => (value >= 0 && Number.isInteger(Math.sqrt(value)) ? 1 : 0),
    max: Math.max,
    min: Math.min,
    round: (value, digits = 0) => Math.round(value * 10 ** digits) / 10 ** digits,
    sign: Math.sign,
};

/** Comparaisons des conditions `where`. */
const COMPARISONS = {
    '=': (left, right) => areEqual(left, right),
    '≠': (left, right) => !areEqual(left, right),
    '<': (left, right) => left < right - TOLERANCE,
    '>': (left, right) => left > right + TOLERANCE,
    '≤': (left, right) => left <= right + TOLERANCE,
    '≥': (left, right) => left >= right - TOLERANCE,
};

/** Calcul de chaque sorte d'élément. */
const EVALUATORS = {
    number: ({ value }) => {
        const number = parseFloat(value.replace(',', '.'));
        return value.endsWith('°') ? (number * Math.PI) / 180 : number * splitMeasure(value).factor;
    },
    name: ({ name }, values) => {
        const value = name in values ? values[name] : CONSTANTS[name];
        if (value === undefined) {
            throw new FormulaError(`« ${name} » n’a pas de valeur`);
        }
        return value;
    },
    sum: ({ terms }, values) =>
        terms.reduce((total, { sign, node }) => {
            if (sign === '±') {
                throw new FormulaError('« ± » n’a pas une seule valeur');
            }
            return total + (sign === '-' ? -1 : 1) * evaluate(node, values);
        }, 0),
    product: ({ factors }, values) =>
        factors.reduce((total, { node }) => total * evaluate(node, values), 1),
    fraction: ({ top, bottom }, values) => evaluate(top, values) / evaluate(bottom, values),
    power: ({ base, exponent }, values) => evaluate(base, values) ** evaluate(exponent, values),
    negative: ({ node }, values) => -evaluate(node, values),
    root: ({ node }, values) => Math.sqrt(evaluate(node, values)),
    group: ({ node }, values) => evaluate(node, values),
    vector: () => {
        throw new FormulaError('un vecteur n’est pas un nombre');
    },
    angle: () => {
        throw new FormulaError('la mesure de cet angle n’est pas connue');
    },
    norm: () => {
        throw new FormulaError('cette norme n’est pas connue');
    },
    events: () => {
        throw new FormulaError('un événement n’est pas un nombre');
    },
    comparison: () => {
        throw new FormulaError('une comparaison n’est pas un nombre');
    },
    event: () => {
        throw new FormulaError('un événement n’est pas un nombre');
    },
    prime: () => {
        throw new FormulaError('cette dérivée ne se calcule pas ici');
    },
    call: ({ name, args }, values) => {
        if (!FUNCTIONS[name]) {
            throw new FormulaError(`« ${name} » n’est pas définie`);
        }
        return FUNCTIONS[name](...args.map((node) => evaluate(node, values)));
    },
};

/**
 * Calcule la valeur d'un arbre.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @param {Object<string, number>} [values] Valeur des lettres.
 * @return {number} Valeur.
 */
export function evaluate(node, values = {}) {
    return EVALUATORS[node.type](node, values);
}

/**
 * Calcule la valeur d'une formule écrite.
 *
 * @param {string} text Formule.
 * @param {Object<string, number>} [values] Valeur des lettres.
 * @return {number} Valeur.
 */
export function evaluateText(text, values) {
    return evaluate(parseExpression(text), values);
}

/**
 * Dit si deux nombres sont égaux, aux arrondis près.
 *
 * @param {number} first Premier nombre.
 * @param {number} second Second nombre.
 * @return {boolean} Vrai s'ils sont égaux.
 */
export function areEqual(first, second) {
    if (first === second || !Number.isFinite(first) || !Number.isFinite(second)) {
        return first === second;
    }
    const scale = Math.max(1, Math.abs(first), Math.abs(second));
    return Math.abs(first - second) <= TOLERANCE * scale;
}

/**
 * Dit si une réponse vaut le nombre attendu, même quand il est minuscule : e^(-24) n'est pas 0.
 *
 * @param {number} given Nombre donné.
 * @param {number} expected Nombre attendu.
 * @return {boolean} Vrai s'ils sont égaux, aux arrondis près.
 */
export function isSameValue(given, expected) {
    const size = Math.abs(expected);
    const isTiny = size > ROUNDING_NOISE && size < 1;
    return areEqual(given, expected) && (!isTiny || areEqual(given / expected, 1));
}

/**
 * Dit si une condition est vraie, par exemple « a ≠ 0 » ou « 0 < r < s ».
 *
 * @param {string} text Condition.
 * @param {Object<string, number>} values Valeur des lettres.
 * @return {boolean} Vrai si chaque comparaison est vraie.
 */
export function isTrue(text, values) {
    const items = parseRow(text);
    const comparisons = items.filter(({ symbol }) => symbol);
    const numbers = items.filter(({ node }) => node).map(({ node }) => evaluate(node, values));
    const isWellFormed =
        comparisons.length > 0 &&
        numbers.length === comparisons.length + 1 &&
        comparisons.every(({ symbol }) => symbol in COMPARISONS);
    if (!isWellFormed) {
        throw new FormulaError(`condition mal écrite : ${text}`);
    }
    return comparisons.every(({ symbol }, index) =>
        COMPARISONS[symbol](numbers[index], numbers[index + 1]),
    );
}
