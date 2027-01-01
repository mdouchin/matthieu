/**
 * @file Écritures d'un terme de suite, et comparaison de deux expressions en n.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';
import { SAMPLES } from './samples.js';

/** Terme tapé sans tiret bas : un, 2vn, u10. */
const SHORT_TERM = /(^|[^a-zA-Zα-ω_'])([uvwS])(n|\d+)(?![a-zA-Z(\d])/g;

/** Terme écrit comme une image : u(n), u(n+1), u(5). */
const IMAGE_TERM = /([uvwS])\((n|\d+|n\s*[+-]\s*\d+)\)/g;

/** Membre de gauche tapé « un+1 = » : c'est le terme suivant, pas uₙ augmenté de 1. */
const NEXT_TERM = /^(\s*)([uvwS])_?n\s*([+-])\s*(\d+)(?=\s*=)/;

/** Terme de rang variable dans une formule : u_n, v_(n+1). */
const VARIABLE_TERM = /[a-zA-Z]_(?:n|\([^()]*\))/g;

/**
 * Écrit les termes d'une suite de la même façon : un, u(n) et u_n désignent le même.
 *
 * @param {string} text Formule tapée.
 * @return {string} Formule où l'indice suit un tiret bas.
 */
export function normalizeTerms(text) {
    return text
        .replace(NEXT_TERM, '$1$2_(n$3$4)')
        .replace(IMAGE_TERM, (match, name, index) =>
            /[+-]/.test(index) ? `${name}_(${index})` : `${name}_${index}`,
        )
        .replace(SHORT_TERM, '$1$2_$3');
}

/**
 * Liste les termes de rang variable d'une formule.
 *
 * @param {string} text Formule.
 * @return {string} Termes, sans répétition, dans l'ordre alphabétique.
 */
export function describeTerms(text) {
    return [...new Set(text.match(VARIABLE_TERM))].sort().join();
}

/**
 * Dit si deux expressions en n, ou en u_n, sont égales. Une relation comme u_(n+1) = 2u_n + 3 se
 * compare pour des valeurs quelconques de u_n.
 *
 * @param {string} given Expression donnée.
 * @param {string} expected Expression attendue.
 * @return {boolean} Vrai si elles le sont à chaque essai.
 */
export function areSameSequences(given, expected) {
    const [givenNode, expectedNode] = [given, expected].map((text) =>
        parseExpression(normalizeTerms(text)),
    );
    return SAMPLES.every((values) =>
        areEqual(evaluate(givenNode, values), evaluate(expectedNode, values)),
    );
}
