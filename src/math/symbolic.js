/**
 * @file Comparaison de formules écrites avec des lettres, comme u’v + uv’.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';

/** Essais : à chacun, les lettres prennent d'autres valeurs. */
const TRIALS = [1, 2, 3];

/** Parties d'un arbre de calcul qui contiennent un seul élément. */
const SINGLE_PARTS = ['node', 'base', 'exponent', 'top', 'bottom'];

/**
 * Donne à une lettre une valeur entre 1 et 3, toujours la même pour un essai. La lettre p désigne
 * une probabilité : elle reste entre 0 et 1.
 *
 * @param {string} name Lettre, ou image comme « f(2.5) ».
 * @param {number} trial Numéro de l'essai.
 * @return {number} Valeur.
 */
function chooseValue(name, trial) {
    let hash = trial * 7919;
    for (const character of name) {
        hash = (hash * 31 + character.charCodeAt(0)) % 100003;
    }
    const share = hash / 100003;
    return name === 'p' ? 0.2 + 0.6 * share : 1 + 2 * share;
}

/**
 * Remplace les images, comme f(a + h), par des lettres : on ne connaît pas la fonction, mais deux
 * images d'un même nombre sont égales.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre de calcul.
 * @param {Object<string, number>} values Valeur des lettres.
 * @return {import('./formula-tree.js').FormulaNode} Arbre sans fonction.
 */
function replaceImages(node, values) {
    if (node.type === 'call' && node.name === 'exp') {
        // exp(x) et e^x sont la même chose
        const base = { type: 'name', name: 'e' };
        return { type: 'power', base, exponent: replaceImages(node.args[0], values) };
    }
    if (node.type === 'call') {
        const args = node.args.map((argument) =>
            evaluate(replaceImages(argument, values), values).toFixed(6),
        );
        return { type: 'name', name: `${node.name}(${args.join(';')})` };
    }
    if (node.type === 'events') {
        // A ∩ B et B ∩ A sont le même événement
        const sides = [node.left, node.right].map((side) =>
            evaluate(replaceImages(side, values), values).toFixed(6),
        );
        return { type: 'name', name: `${node.operator}${sides.sort().join(';')}` };
    }
    const copy = { ...node };
    for (const part of SINGLE_PARTS.filter((name) => node[name])) {
        copy[part] = replaceImages(node[part], values);
    }
    for (const list of ['terms', 'factors'].filter((name) => node[name])) {
        copy[list] = node[list].map((item) => ({
            ...item,
            node: replaceImages(item.node, values),
        }));
    }
    return copy;
}

/**
 * Calcule une formule en donnant des valeurs à toutes ses lettres.
 *
 * @param {string} text Formule.
 * @param {number} trial Numéro de l'essai.
 * @return {number} Valeur.
 */
function evaluateFormula(text, trial) {
    const values = new Proxy(
        {},
        {
            has: () => true,
            get: (target, name) => chooseValue(String(name), trial),
        },
    );
    return evaluate(replaceImages(parseExpression(text), values), values);
}

/**
 * Dit si deux formules sont égales, quelles que soient les valeurs de leurs lettres.
 *
 * @param {string} given Formule donnée.
 * @param {string} expected Formule attendue.
 * @return {boolean} Vrai si elles sont égales.
 */
export function areSameFormulas(given, expected) {
    return TRIALS.every((trial) => {
        const [first, second] = [given, expected].map((text) => evaluateFormula(text, trial));
        return areEqual(first, second);
    });
}
