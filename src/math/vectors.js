/**
 * @file Écriture des vecteurs, des normes et des angles, en HTML et en texte simple.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { renderLetters } from './prime.js';

/** Facteurs courts, qui restent sur la même ligne qu'un vecteur. */
const SHORT_TYPES = ['vector', 'number', 'name', 'call'];

/**
 * Dit si un produit ne doit pas se couper en fin de ligne : un produit scalaire de deux vecteurs, ou
 * un vecteur suivi de ses coordonnées.
 *
 * @param {{node: {type: string}}[]} factors Facteurs.
 * @return {boolean} Vrai si c'est le cas.
 */
export function isVectorProduct(factors) {
    const types = factors.map(({ node }) => node.type);
    return types.includes('vector') && types.every((type) => SHORT_TYPES.includes(type));
}

/**
 * Écriture, en HTML, de ce qui n'existe qu'en géométrie. Une flèche couvre les deux lettres de
 * « vec(AB) », un chapeau les trois lettres de « angle(BAC) ».
 *
 * @type {Object<string, function(Object, function(Object): string): string>}
 */
export const VECTOR_RENDERERS = {
    vector: ({ name }) => `<span class="vec">${renderLetters(name, /[a-z]/.test(name))}</span>`,
    angle: ({ name }) => `<span class="hat">${name}</span>`,
    norm: ({ node }, renderNode) => `<span class="expr">‖${renderNode(node)}‖</span>`,
};

/** Les mêmes, en texte simple : c'est ce que lit un lecteur d'écran. */
export const VECTOR_WRITERS = {
    vector: ({ name }) => `vecteur ${name}`,
    angle: ({ name }) => name, // le mot « angle » est déjà dans la phrase
    norm: ({ node }, writeNode) => `‖${writeNode(node)}‖`,
};
