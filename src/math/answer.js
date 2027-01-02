/**
 * @file Correction d’une réponse tapée : nombre, ensemble de solutions, expression ou intervalles.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { compareEquations, comparePoints } from './coordinates.js';
import { evaluate, isSameValue } from './evaluate.js';
import { hasSameExponentialForm } from './exponentials.js';
import { hasForm, listTrigonometricCalls } from './forms.js';
import { compareIntervals } from './intervals.js';
import { getLastMember } from './members.js';
import {
    ANSWER_STATUS,
    compareNumbers,
    compareSets,
    readNumber,
    readSet,
    removePrefix,
} from './number-sets.js';
import { parseExpression } from './parser.js';
import { SAMPLES } from './samples.js';
import { areSameSequences, normalizeTerms } from './sequences.js';
import { areSameFormulas } from './symbolic.js';
import { readTable, UNKNOWN } from './table.js';
import { FormulaError, normalizeFormula } from './tokenizer.js';

/** Valeur positive de plus, pour les fonctions qui ne sont définies que là. */
const EXTRA_SAMPLE = { x: 5.3, h: 1.82 };

/**
 * Compare deux nombres tapés, puis demande de finir un calcul comme 24 × 36. Une réponse juste où
 * il reste cos ou sin ne fait que recopier l'énoncé.
 *
 * @param {string} given Nombre donné.
 * @param {string} expected Nombre attendu.
 * @return {string} Résultat.
 */
function compareResults(given, expected) {
    const status = compareNumbers(readNumber(given), readNumber(expected));
    const node = parseExpression(removePrefix(given).replace(/\s*%$/, ''));
    if (status === ANSWER_STATUS.CORRECT && listTrigonometricCalls(node).length) {
        return ANSWER_STATUS.NOT_COMPUTED;
    }
    return status === ANSWER_STATUS.CORRECT && !hasForm(node, 'result')
        ? ANSWER_STATUS.OTHER_FORM
        : status;
}

/**
 * Compare deux expressions en cos(x) et sin(x). Une expression égale est simplifiée si elle n'a que
 * cos(x) et sin(x), sans autre angle, et pas plus que la réponse attendue.
 *
 * @param {string} given Expression donnée.
 * @param {string} expected Expression attendue.
 * @return {string} Résultat.
 */
function compareTrigonometric(given, expected) {
    const status = compareFunctions(given, expected);
    const calls = listTrigonometricCalls(parseExpression(removePrefix(given)));
    const isSimple =
        calls.length <= listTrigonometricCalls(parseExpression(expected)).length &&
        calls.every(({ args }) => args[0].name === 'x');
    return status === ANSWER_STATUS.CORRECT && !isSimple ? ANSWER_STATUS.OTHER_FORM : status;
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
    const isEqual = SAMPLES.every(({ x }) =>
        isSameValue(evaluate(givenNode, { x }), evaluate(expectedNode, { x })),
    );
    if (!isEqual) {
        return ANSWER_STATUS.WRONG;
    }
    return hasForm(givenNode, form) ? ANSWER_STATUS.CORRECT : ANSWER_STATUS.OTHER_FORM;
}

/** Exposants sans parenthèses : « e^2x » se lit (e^2)x, et « e^x+1 » se lit (e^x) + 1. */
const LOOSE_EXPONENTS = [/\^(-?\d*(?:[.,]\d+)?[a-z])(?![a-z(])/g, /\^([^()]+)$/];

/**
 * Dit si une réponse fausse devient juste avec des parenthèses autour de l'exposant.
 *
 * @param {string} given Réponse.
 * @param {function(string): boolean} isRight Dit si une écriture est juste.
 * @return {boolean} Vrai s'il ne manque que des parenthèses.
 */
function lacksExponentParentheses(given, isRight) {
    return LOOSE_EXPONENTS.map((pattern) => given.replace(pattern, '^($1)')).some(
        (text) => text !== given && isRight(text),
    );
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
    const expectedNode = parseExpression(expected);
    /**
     * Dit si une écriture a les mêmes valeurs que la réponse attendue.
     *
     * @param {string} text Écriture.
     * @return {boolean} Vrai si c'est le cas.
     */
    const isRight = (text) => {
        const givenNode = parseExpression(text);
        return [...SAMPLES, EXTRA_SAMPLE].every(({ x, h }) => {
            const values = { x, h };
            const image = evaluate(expectedNode, values);
            return Number.isNaN(image) || isSameValue(evaluate(givenNode, values), image);
        });
    };
    const text = removePrefix(given);
    if (isRight(text)) {
        return ANSWER_STATUS.CORRECT;
    }
    return lacksExponentParentheses(text, isRight) ? ANSWER_STATUS.EXPONENT : ANSWER_STATUS.WRONG;
}

/**
 * Compare deux expressions avec des exponentielles, puis contrôle la forme : une somme si l'on
 * développe, un produit si l'on factorise, et pas plus d'exponentielles que la réponse attendue.
 *
 * @param {string} given Expression donnée.
 * @param {string} expected Expression attendue.
 * @return {string} Résultat.
 */
function compareExponentials(given, expected) {
    const status = compareFunctions(given, expected);
    const nodes = [removePrefix(given), expected].map(parseExpression);
    const isSimple = hasSameExponentialForm(...nodes);
    return status === ANSWER_STATUS.CORRECT && !isSimple ? ANSWER_STATUS.OTHER_FORM : status;
}

/**
 * Compare deux expressions en n, ou deux relations qui donnent u_(n+1) selon u_n.
 *
 * @param {string} given Expression donnée.
 * @param {string} expected Expression attendue.
 * @return {string} Résultat.
 */
function compareSequences(given, expected) {
    return areSameSequences(removePrefix(normalizeTerms(given)), expected)
        ? ANSWER_STATUS.CORRECT
        : ANSWER_STATUS.WRONG;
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
    const text = normalizeTerms(normalizeFormula(getLastMember(given)))
        .replace(/x([0-2])/g, 'x_$1')
        .replace(/p(?=_|\(\s*~?[A-Z])/g, 'P')
        .replace(/P(~?[A-Z])\(/g, 'P_$1(')
        .trim();
    if (areSameFormulas(text, expected)) {
        return ANSWER_STATUS.CORRECT;
    }
    if (lacksExponentParentheses(text, (other) => areSameFormulas(other, expected))) {
        return ANSWER_STATUS.EXPONENT;
    }
    const grouped = text.replace(/\/(\d+(?:√?[a-zα-ω](?:_\d)?'?)+)/g, '/($1)');
    return grouped !== text && areSameFormulas(grouped, expected)
        ? ANSWER_STATUS.PARENTHESES
        : ANSWER_STATUS.WRONG;
}

/**
 * Compare deux pourcentages. Le signe % n'est pas obligatoire : l'énoncé demande un pourcentage.
 *
 * @param {string} given Réponse donnée, « 20 » ou « 20 % ».
 * @param {string} expected Pourcentage attendu, avec son signe.
 * @return {string} Résultat (voir ANSWER_STATUS).
 */
function comparePercents(given, expected) {
    return compareResults(given.includes('%') ? given : `${given} %`, expected);
}

/** Correction de chaque sorte de réponse. Les clés sont celles de `answer-kinds.js`. */
const COMPARERS = {
    number: compareResults,
    percent: comparePercents,
    set: (given, expected) => compareSets(readSet(given), readSet(expected)),
    elements: (given, expected) => compareSets(readSet(given), readSet(expected)),
    interval: compareIntervals,
    expanded: (given, expected) => compareExpressions(given, expected, 'expanded'),
    factored: (given, expected) => compareExpressions(given, expected, 'factored'),
    canonical: (given, expected) => compareExpressions(given, expected, 'canonical'),
    function: compareFunctions,
    trigo: compareTrigonometric,
    expo: compareExponentials,
    sequence: compareSequences,
    line: (given, expected) => compareExpressions(given, expected, 'expanded'),
    equation: compareEquations,
    point: comparePoints,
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
