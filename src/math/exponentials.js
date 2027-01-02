/**
 * @file Forme d’une expression avec des exponentielles : réunies, développée ou factorisée.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { listChildren, ungroup } from './formula-tree.js';
import { tidy } from './tidy.js';

/**
 * Dit si un élément est une exponentielle : e^x ou exp(x).
 *
 * @param {import('./formula-tree.js').FormulaNode} node Élément.
 * @return {boolean} Vrai si c'est le cas.
 */
export function isExponential(node) {
    const isPower = node.type === 'power' && ungroup(node.base).name === 'e';
    return isPower || (node.type === 'call' && node.name === 'exp');
}

/**
 * Liste les exponentielles d'un calcul. Le nombre e seul en est une.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Calcul.
 * @return {import('./formula-tree.js').FormulaNode[]} Exponentielles, dans l'ordre.
 */
function listExponentials(node) {
    if (isExponential(node) || node.name === 'e') {
        return [node];
    }
    return listChildren(node).flatMap(listExponentials);
}

/**
 * Dit si un calcul élève une exponentielle à une puissance, comme (e^x)² ou (e^x + 1)².
 *
 * @param {import('./formula-tree.js').FormulaNode} node Calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function hasOuterPower(node) {
    if (isExponential(node)) {
        return false;
    }
    const isPower = node.type === 'power' && listExponentials(node.base).length > 0;
    return isPower || listChildren(node).some(hasOuterPower);
}

/**
 * Dit si un exposant est réduit : pas deux nombres, ni deux termes en x, à ajouter.
 *
 * @param {import('./formula-tree.js').FormulaNode} exponential Exponentielle.
 * @return {boolean} Vrai si c'est le cas.
 */
function hasReducedExponent(exponential) {
    const exponent = ungroup(exponential.exponent || (exponential.args || [exponential])[0]);
    const terms = exponent.type === 'sum' ? exponent.terms.map(({ node }) => node) : [exponent];
    const parts = terms.map((term) => {
        const text = JSON.stringify(term);
        const isSquare = /"power"/.test(text);
        const isUnknown = /"name":"x"/.test(text);
        return `${isSquare}${isUnknown}`;
    });
    const hasProduct = terms.some(
        (term) =>
            term.type === 'product' &&
            term.factors.filter(({ node }) => ['number', 'group'].includes(node.type)).length > 1,
    );
    return new Set(parts).size === parts.length && !hasProduct;
}

/**
 * Dit si une somme est développée : aucun de ses termes ne contient une parenthèse à développer.
 *
 * @param {import('./formula-tree.js').FormulaNode} sum Somme.
 * @return {boolean} Vrai si c'est le cas.
 */
function isDevelopedSum(sum) {
    const hasInnerSum = (node) =>
        !isExponential(node) && (node.type === 'sum' || listChildren(node).some(hasInnerSum));
    return sum.terms.every(({ node }) => !hasInnerSum(node));
}

/**
 * Dit si une expression a la même forme que la réponse attendue : une somme développée ou un
 * produit, sans plus d'exponentielles, toutes réduites.
 *
 * @param {import('./formula-tree.js').FormulaNode} givenNode Expression donnée.
 * @param {import('./formula-tree.js').FormulaNode} expectedNode Expression attendue.
 * @return {boolean} Vrai si c'est le cas.
 */
export function hasSameExponentialForm(givenNode, expectedNode) {
    const [given, expected] = [givenNode, expectedNode].map((node) => ungroup(tidy(node)));
    const exponentials = listExponentials(given);
    return (
        (given.type === 'sum') === (expected.type === 'sum') &&
        (given.type !== 'sum' || isDevelopedSum(given)) &&
        exponentials.length <= listExponentials(expected).length &&
        exponentials.every(hasReducedExponent) &&
        !hasOuterPower(given)
    );
}
