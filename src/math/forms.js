/**
 * @file Formes d’un trinôme : développée, factorisée ou canonique.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate } from './evaluate.js';
import { ungroup } from './parser.js';
import { tidy } from './tidy.js';

/**
 * Compte les x écrits dans un calcul.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
 * @return {number} Nombre de x.
 */
function countUnknowns(node) {
    if (node.type === 'name') {
        return node.name === 'x' ? 1 : 0;
    }
    const children = [
        ...(node.terms || node.factors || []).map((part) => part.node),
        ...(node.args || []),
        node.node,
        node.base,
        node.exponent,
        node.top,
        node.bottom,
    ];
    return children.filter(Boolean).reduce((total, child) => total + countUnknowns(child), 0);
}

/**
 * Calcule le degré d'un calcul simple en x, de 0 à 2.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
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
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
 * @return {import('./parser.js').FormulaNode[]} Facteurs.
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
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
 * @return {import('./parser.js').FormulaNode[]} Termes ; un seul si ce n'est pas une somme.
 */
function listTerms(node) {
    return node.type === 'sum' ? node.terms.flatMap((term) => listTerms(term.node)) : [node];
}

/**
 * Dit si une expression est un produit de facteurs du premier degré.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si elle est factorisée.
 */
function isFactored(node) {
    if (node.type === 'sum') {
        return false;
    }
    return listFactors(node).every((factor) => getDegree(factor) <= 1);
}

/**
 * Dit si une expression est développée et réduite : un seul terme par degré.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function isExpanded(node) {
    const terms = listTerms(node);
    const degrees = terms.map(getDegree);
    const isMonomial = (term) => listFactors(term).every((factor) => factor.type !== 'group');
    return new Set(degrees).size === degrees.length && terms.every(isMonomial);
}

/**
 * Dit si une expression est sous forme canonique : x n'y est écrit qu'une fois, dans un carré.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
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

const FORM_CHECKS = { factored: isFactored, expanded: isExpanded, canonical: isCanonical };

/**
 * Dit si une expression a la forme demandée.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre de calcul.
 * @param {string} form 'factored', 'expanded' ou 'canonical'.
 * @return {boolean} Vrai si elle a cette forme.
 */
export function hasForm(node, form) {
    return FORM_CHECKS[form](ungroup(tidy(node)));
}
