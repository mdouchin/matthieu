/**
 * @file Simplification des écritures : 1x devient x, + −3 devient − 3.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { createProduct, ungroup } from './formula-tree.js';

/** Contenus qui n'ont pas besoin de parenthèses. */
const SIMPLE_TYPES = ['number', 'name', 'root', 'call', 'fraction', 'vector', 'angle', 'norm'];

/** Bases d'une puissance qui s'écrivent sans parenthèses. */
const SIMPLE_BASES = ['number', 'name', 'call', 'group', 'vector', 'norm'];

const ZERO = { type: 'number', value: '0' };

/**
 * Dit si un élément est un nombre donné.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Élément.
 * @param {string} value Nombre.
 * @return {boolean} Vrai si c'est lui.
 */
function isNumber(node, value) {
    return node.type === 'number' && node.value === value;
}

/**
 * Change le signe d'un terme.
 *
 * @param {string} sign Signe.
 * @return {string} Signe opposé ; ± ne change pas.
 */
function flipSign(sign) {
    return { '+': '-', '-': '+' }[sign] || sign;
}

/**
 * Simplifie une somme : pas de zéro, pas de deux signes de suite.
 *
 * @param {{terms: Object[]}} node Somme.
 * @return {import('./formula-tree.js').FormulaNode} Somme simplifiée.
 */
function tidySum({ terms }) {
    const tidied = terms
        .map(({ sign, node }) => ({ sign, node: tidy(node) }))
        .filter(({ node }) => !isNumber(node, '0'))
        .map(({ sign, node }) =>
            node.type === 'negative' ? { sign: flipSign(sign), node: node.node } : { sign, node },
        );
    if (!tidied.length) {
        return ZERO;
    }
    if (tidied.length === 1 && tidied[0].sign !== '±') {
        const [{ sign, node }] = tidied;
        return sign === '-' ? { type: 'negative', node } : node;
    }
    return { type: 'sum', terms: tidied };
}

/**
 * Entoure de parenthèses un facteur négatif qui suit un signe ×.
 *
 * @param {{isExplicit: boolean, node: Object}} factor Facteur.
 * @param {number} index Rang.
 * @return {Object} Facteur.
 */
function protectFactor(factor, index) {
    const needsGroup = index > 0 && factor.node.type === 'negative';
    return needsGroup ? { ...factor, node: { type: 'group', node: factor.node } } : factor;
}

/**
 * Dit si un facteur est un 1 que l'on n'écrit pas, comme dans 1x.
 *
 * @param {{node: Object}} factor Facteur.
 * @param {{isExplicit: boolean}} [next] Facteur suivant.
 * @return {boolean} Vrai s'il est inutile.
 */
function isUselessOne({ node }, next) {
    return isNumber(node, '1') && next !== undefined && !next.isExplicit;
}

/**
 * Simplifie un produit. Seuls les facteurs écrits sans signe × disparaissent : « 4 × 1 » reste
 * tel quel, car il montre un calcul.
 *
 * @param {{factors: Object[]}} node Produit.
 * @return {import('./formula-tree.js').FormulaNode} Produit simplifié.
 */
function tidyProduct({ factors }) {
    const tidied = factors.map((factor) => ({ ...factor, node: tidy(factor.node) }));
    const hasExplicitSign = tidied.some(({ isExplicit }) => isExplicit);
    if (!hasExplicitSign && tidied.some(({ node }) => isNumber(node, '0'))) {
        return ZERO;
    }
    const kept = tidied.filter((factor, index) => !isUselessOne(factor, tidied[index + 1]));
    kept[0] = { ...kept[0], isExplicit: false };
    if (kept.length > 1 && kept[0].node.type === 'negative') {
        kept[0] = { ...kept[0], node: kept[0].node.node };
        return { type: 'negative', node: createProduct(kept.map(protectFactor)) };
    }
    return createProduct(kept.map(protectFactor));
}

/**
 * Simplifie des parenthèses.
 *
 * @param {{node: Object}} node Parenthèses.
 * @return {import('./formula-tree.js').FormulaNode} Leur contenu, si elles sont inutiles.
 */
function tidyGroup({ node }) {
    const content = tidy(node);
    const isSimple = SIMPLE_TYPES.includes(content.type) || content.type === 'group';
    return isSimple ? content : { type: 'group', node: content };
}

/**
 * Simplifie un quotient. Le signe moins d'un numérateur passe devant.
 *
 * @param {{top: Object, bottom: Object}} node Quotient.
 * @return {import('./formula-tree.js').FormulaNode} Quotient simplifié.
 */
function tidyFraction(node) {
    const [top, bottom] = [node.top, node.bottom].map((part) => ungroup(tidy(part)));
    return top.type === 'negative'
        ? { type: 'negative', node: { type: 'fraction', top: ungroup(top.node), bottom } }
        : { type: 'fraction', top, bottom };
}

/** Simplification de chaque sorte d'élément. */
const TIDIERS = {
    sum: tidySum,
    product: tidyProduct,
    group: tidyGroup,
    fraction: tidyFraction,
    negative: ({ node }) => {
        const content = tidy(node);
        if (content.type === 'negative') {
            return content.node;
        }
        return isNumber(content, '0') ? content : { type: 'negative', node: content };
    },
    power: ({ base, exponent }) => {
        const tidied = tidy(base);
        const needsGroup = !SIMPLE_BASES.includes(tidied.type);
        return {
            type: 'power',
            base: needsGroup ? { type: 'group', node: tidied } : tidied,
            exponent: tidy(exponent),
        };
    },
    root: ({ node }) => ({ type: 'root', node: tidy(node) }),
    norm: ({ node }) => ({ type: 'norm', node: tidy(node) }),
    events: ({ operator, left, right }) => ({
        type: 'events',
        operator,
        left: tidy(left),
        right: tidy(right),
    }),
    comparison: ({ members, signs }) => ({
        type: 'comparison',
        members: members.map(tidy),
        signs,
    }),
    event: ({ node }) => ({ type: 'event', node: tidy(node) }),
    call: ({ name, args }) => ({ type: 'call', name, args: args.map(tidy) }),
};

/**
 * Simplifie l'écriture d'un calcul, sans changer sa valeur.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @return {import('./formula-tree.js').FormulaNode} Arbre plus court à lire.
 */
export function tidy(node) {
    return TIDIERS[node.type] ? TIDIERS[node.type](node) : node;
}
