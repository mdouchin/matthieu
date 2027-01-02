/**
 * @file Formes d’un trinôme : développée, factorisée ou canonique.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate } from './evaluate.js';
import { isExponential } from './exponentials.js';
import { listChildren, ungroup } from './formula-tree.js';
import { tidy } from './tidy.js';
import { TRIGONOMETRIC_NAMES } from './tokenizer.js';

/**
 * Compte les x écrits dans un calcul.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {number} Nombre de x.
 */
function countUnknowns(node) {
    if (node.type === 'name') {
        return node.name === 'x' ? 1 : 0;
    }
    return listChildren(node).reduce((total, child) => total + countUnknowns(child), 0);
}

/**
 * Calcule le degré d'un calcul simple en x, de 0 à 2.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {number} Degré, ou 3 s'il est plus grand.
 */
function getDegree(node) {
    const [first, second, third, fourth] = [0, 1, 2, 3].map((value) =>
        evaluate(node, { x: value }),
    );
    if (!areEqual(fourth - 3 * third + 3 * second, first)) {
        return 3;
    }
    if (!areEqual(third - second, second - first)) {
        return 2;
    }
    return areEqual(first, second) ? 0 : 1;
}

/**
 * Liste les facteurs d'un produit, sans le signe ni les divisions par un nombre.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {import('./formula-tree.js').FormulaNode[]} Facteurs.
 */
function listFactors(node) {
    switch (node.type) {
        case 'negative':
            return listFactors(node.node);
        case 'product':
            return node.factors.flatMap((factor) => listFactors(factor.node));
        case 'fraction':
            return [...listFactors(node.top), node.bottom];
        case 'power':
            return listFactors(ungroup(node.base));
        case 'group':
            return node.node.type === 'sum' ? [node] : listFactors(node.node);
        default:
            return [node];
    }
}

/**
 * Liste les termes d'une somme.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {import('./formula-tree.js').FormulaNode[]} Termes ; un seul si ce n'est pas une somme.
 */
function listTerms(node) {
    return node.type === 'sum' ? node.terms.flatMap((term) => listTerms(term.node)) : [node];
}

/**
 * Dit si une expression est un produit de facteurs du premier degré.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si elle est factorisée.
 */
function isFactored(node) {
    if (node.type === 'sum') {
        return false;
    }
    return listFactors(node).every((factor) => getDegree(factor) <= 1);
}

/**
 * Dit si un terme est réduit : ni parenthèse, ni carré d'une somme, ni calcul à finir comme
 * 2 × x × 3 ou 3².
 *
 * @param {import('./formula-tree.js').FormulaNode} term Terme.
 * @return {boolean} Vrai si c'est le cas.
 */
function isReducedTerm(term) {
    if (term.type === 'negative') {
        return isReducedTerm(term.node);
    }
    const hasSum = listFactors(term).some(({ type }) => ['group', 'sum'].includes(type));
    const factors =
        term.type === 'product' ? term.factors.map(({ node }) => ungroup(node)) : [term];
    const constants = factors.filter((factor) => countUnknowns(factor) === 0);
    const numbers = constants.filter(({ type }) => ['number', 'fraction'].includes(type));
    const hasPower = constants.some(({ type }) => type === 'power');
    return !hasSum && !hasPower && numbers.length <= 1;
}

/**
 * Dit si une expression est développée et réduite : un seul terme par degré.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function isExpanded(node) {
    const terms = listTerms(node);
    const degrees = terms.map(getDegree);
    return new Set(degrees).size === degrees.length && terms.every(isReducedTerm);
}

/**
 * Dit si une expression est sous forme canonique : x n'y est écrit qu'une fois, dans un carré.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function isCanonical(node) {
    if (countUnknowns(node) !== 1) {
        return false;
    }
    const [square, ...others] = listTerms(node).filter((term) => countUnknowns(term) === 1);
    const hasSimpleFactors = listFactors(square).every((factor) => getDegree(factor) <= 1);
    return getDegree(square) === 2 && hasSimpleFactors && others.length === 0;
}

/**
 * Liste les cos et les sin d'un calcul.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {import('./formula-tree.js').FormulaNode[]} Appels, dans l'ordre.
 */
export function listTrigonometricCalls(node) {
    const isCall = node.type === 'call' && TRIGONOMETRIC_NAMES.includes(node.name);
    return [...(isCall ? [node] : []), ...listChildren(node).flatMap(listTrigonometricCalls)];
}

/**
 * Dit si un calcul contient π.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function containsPi(node) {
    return node.name === 'π' || listChildren(node).some(containsPi);
}

/**
 * Dit si un calcul ajoute deux angles, comme 2π + π/3 : il reste à les réunir.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function hasAngleSum(node) {
    const isSum =
        node.type === 'sum' && node.terms.filter((term) => containsPi(term.node)).length > 1;
    return isSum || listChildren(node).some(hasAngleSum);
}

/**
 * Dit si un nombre est écrit comme un résultat, et non comme un calcul à faire : ni produit de deux
 * nombres, ni produit de deux parenthèses, ni puissance, ni somme de deux angles. 2(1 + √3),
 * (1 + √5)/2, 2π/3 et 3e² sont des résultats.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si c'est un résultat.
 */
function isResult(node) {
    if (hasAngleSum(node)) {
        return false;
    }
    if (node.type === 'negative') {
        return isResult(ungroup(node.node));
    }
    if (isExponential(node)) {
        return !['sum', 'product'].includes(ungroup(node.exponent).type);
    }
    if (node.type !== 'product') {
        return node.type !== 'power';
    }
    const factors = node.factors.map((factor) => ungroup(factor.node));
    const exponentials = factors.filter(isExponential);
    if (exponentials.length > 1 || !exponentials.every(isResult)) {
        return false;
    }
    const types = factors.filter((factor) => !isExponential(factor)).map(({ type }) => type);
    const count = (...wanted) => types.filter((type) => wanted.includes(type)).length;
    return count('number', 'fraction') <= 1 && count('sum') <= 1 && !types.includes('power');
}

/** Contrôle de chaque forme. */
const FORM_CHECKS = {
    result: isResult,
    factored: isFactored,
    expanded: isExpanded,
    canonical: isCanonical,
};

/**
 * Dit si une expression a la forme demandée.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @param {string} form 'factored', 'expanded', 'canonical' ou 'result'.
 * @return {boolean} Vrai si elle a cette forme.
 */
export function hasForm(node, form) {
    return FORM_CHECKS[form](ungroup(tidy(node)));
}
