/**
 * @file Arbre de calcul : ses sortes d’éléments, et comment le parcourir.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

/**
 * @typedef {Object} FormulaNode Élément d'un arbre de calcul. Selon `type` :
 *
 * - number : `value` (texte, avec une virgule) ;
 * - name : `name` ;
 * - sum : `terms`, liste de { sign, node }, où sign vaut '+', '-' ou '±' ;
 * - product : `factors`, liste de { isExplicit, isDot, node } ; isExplicit si un signe est écrit, et
 *   isDot si c'est le point d'un produit scalaire ;
 * - fraction : `top` et `bottom` ;
 * - power : `base` et `exponent` ;
 * - negative, root et group (parenthèses) : `node` ;
 * - call : `name` et `args` ;
 *   cos²(x) est la puissance d'un appel ;
 * - comparison : `members` et `signs`, comme X ≤ 2 dans P(X ≤ 2) ;
 * - event : `node`, une comparaison entre accolades, comme {X = 2} ;
 * - events : `operator` (∩ ou ∪), `left` et `right`, des événements ;
 * - vector et angle : `name`, comme « AB » ou « BAC » ;
 * - norm : `node`, un vecteur ;
 * - prime : `node`, une expression dont on écrit la dérivée, comme (uv)'.
 */

/**
 * Réunit des facteurs.
 *
 * @param {Object[]} factors Facteurs.
 * @return {FormulaNode} Produit, ou son seul facteur.
 */
export function createProduct(factors) {
    return factors.length === 1 ? factors[0].node : { type: 'product', factors };
}

/**
 * Retire des parenthèses.
 *
 * @param {FormulaNode} node Élément.
 * @return {FormulaNode} Son contenu si c'est une parenthèse, sinon lui-même.
 */
export function ungroup(node) {
    return node.type === 'group' ? ungroup(node.node) : node;
}

/**
 * Liste les éléments contenus dans un autre, sans descendre plus bas.
 *
 * @param {FormulaNode} node Élément.
 * @return {FormulaNode[]} Éléments contenus, vide pour un nombre ou une lettre.
 */
export function listChildren(node) {
    return [
        ...(node.terms || node.factors || []).map((part) => part.node),
        ...(node.args || node.members || []),
        node.node,
        node.base,
        node.exponent,
        node.top,
        node.bottom,
    ].filter(Boolean);
}
