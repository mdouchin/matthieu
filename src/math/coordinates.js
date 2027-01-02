/**
 * @file Géométrie repérée : correction des coordonnées d'un point, et d'une équation en x et y.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { areEqual, evaluate } from './evaluate.js';
import { getLastMember } from './members.js';
import { ANSWER_STATUS, compareNumbers } from './number-sets.js';
import { parseExpression } from './parser.js';
import { listChildren } from './formula-tree.js';
import { FormulaError, normalizeFormula } from './tokenizer.js';

/** Points où l'on compare deux équations, sans symétrie ni alignement. */
const PLANE_SAMPLES = [
    { x: -2.7, y: 1.1 },
    { x: -1.3, y: -3.6 },
    { x: 0.4, y: 5.3 },
    { x: 1.9, y: -0.7 },
    { x: 3.1, y: 2.2 },
    { x: 4.6, y: -5.9 },
    { x: -5.2, y: 0.3 },
];

/** Nom d'un point avant ses coordonnées : « H(3 ; 2) » ou « H = (3 ; 2) ». */
const POINT_NAME = /^[A-Z]\s*=?\s*(?=\()/;

/** Début d'une coordonnée : « x = », « y_H = » ou « xH = ». */
const COORDINATE_NAME = /(^|;)\s*[xy](?:_?[A-Z])?\s*=/g;

/** Nom d'une droite ou d'un cercle avant son équation : « (d) : » ou « (AB) : ». */
const CURVE_NAME = /^[^:=]*:/;

/**
 * Dit si une seule paire de parenthèses entoure tout un texte : vrai pour « ((5/3) ; 2) », faux pour
 * « (5/3) ; (1/2) ».
 *
 * @param {string} text Texte.
 * @return {boolean} Vrai si c'est le cas.
 */
function isEnclosed(text) {
    let depth = 0;
    const end = [...text].findIndex((sign) => {
        depth += { '(': 1, ')': -1 }[sign] || 0;
        return depth === 0;
    });
    return end === text.length - 1 && text.startsWith('(') && text.includes(';');
}

/**
 * Lit les coordonnées d'un point.
 *
 * @param {string} text Par exemple « (3 ; -2) », « H(3 ; -2) » ou « x = 3 et y = -2 ».
 * @return {number[]} Abscisse, puis ordonnée.
 */
function readCoordinates(text) {
    const content = normalizeFormula(text)
        .trim()
        .replace(/\s+et\s+/, ' ; ')
        .replace(COORDINATE_NAME, '$1')
        .replace(POINT_NAME, '');
    const {
        type,
        name,
        args = [],
    } = parseExpression(isEnclosed(content) ? content : `(${content})`);
    if (type !== 'call' || name || args.length !== 2) {
        throw new FormulaError('un point a deux coordonnées, séparées par un point-virgule');
    }
    return args.map((node) => evaluate(node));
}

/**
 * Compare les coordonnées de deux points, dans l'ordre.
 *
 * @param {string} given Coordonnées données.
 * @param {string} expected Coordonnées attendues.
 * @return {string} Résultat (voir ANSWER_STATUS).
 */
export function comparePoints(given, expected) {
    const expectedValues = readCoordinates(expected);
    const results = readCoordinates(given).map((value, index) =>
        compareNumbers(value, expectedValues[index]),
    );
    return (
        [ANSWER_STATUS.WRONG, ANSWER_STATUS.APPROXIMATE].find((status) =>
            results.includes(status),
        ) || ANSWER_STATUS.CORRECT
    );
}

/**
 * Lit les deux membres d'une équation.
 *
 * @param {string} text Par exemple « 2x - 3y + 5 = 0 » ou « (d) : y = 2x ».
 * @return {import('./formula-tree.js').FormulaNode[]} Membre de gauche, puis membre de droite.
 */
function readMembers(text) {
    const members = normalizeFormula(text).replace(CURVE_NAME, '').split('=');
    if (members.length !== 2) {
        throw new FormulaError('une équation a un seul signe égal');
    }
    return members.map(parseExpression);
}

/**
 * Calcule la différence des deux membres en plusieurs points : elle est nulle sur la courbe.
 *
 * @param {import('./formula-tree.js').FormulaNode[]} members Membres.
 * @return {number[]} Différences.
 */
function measureGaps([left, right]) {
    return PLANE_SAMPLES.map((point) => evaluate(left, point) - evaluate(right, point));
}

/**
 * Dit quelles lettres contient un calcul.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Calcul.
 * @return {string} « x », « y », « xy », ou rien pour un nombre.
 */
function listUnknowns(node) {
    const own = ['x', 'y'].includes(node.name) ? node.name : '';
    return [...new Set(own + listChildren(node).map(listUnknowns).join(''))].sort().join('');
}

/**
 * Dit si un membre d'une équation de droite est réduit : un seul terme en x, un seul en y, un seul
 * nombre, sans parenthèses à développer.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Membre.
 * @return {boolean} Vrai si c'est le cas.
 */
function isReduced(node) {
    const kinds = (node.terms || [{ node }]).map((term) => listUnknowns(term.node));
    return !kinds.includes('xy') && new Set(kinds).size === kinds.length && !hasOpenGroup(node);
}

/**
 * Dit si un calcul a des parenthèses avec plusieurs termes, dont une inconnue.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
function hasOpenGroup(node) {
    const isOpen = node.type === 'group' && node.node.type === 'sum' && listUnknowns(node) !== '';
    return isOpen || listChildren(node).some(hasOpenGroup);
}

/**
 * Compare deux équations en x et y. Elles décrivent la même courbe si l'une est l'autre multipliée
 * par un nombre. On demande de réduire l'équation d'une droite ; celle d'un cercle s'écrit comme on
 * veut, avec ou sans carrés développés.
 *
 * @param {string} given Équation donnée.
 * @param {string} expected Équation attendue.
 * @return {string} Résultat (voir ANSWER_STATUS).
 */
export function compareEquations(given, expected) {
    const members = readMembers(given);
    const [gaps, expectedGaps] = [measureGaps(members), measureGaps(readMembers(expected))];
    const rank = expectedGaps.findIndex((gap) => !areEqual(gap, 0));
    const factor = gaps[rank] / expectedGaps[rank];
    const isSame =
        !areEqual(factor, 0) &&
        gaps.every((gap, index) => areEqual(gap, factor * expectedGaps[index]));
    if (!isSame) {
        return ANSWER_STATUS.WRONG;
    }
    const isLine = !/\^/.test(normalizeFormula(expected));
    return isLine && !members.every(isReduced) ? ANSWER_STATUS.OTHER_FORM : ANSWER_STATUS.CORRECT;
}

/**
 * Réunit les deux coordonnées d'un point écrites sur deux lignes : « x = 3 », puis « y = -2 ».
 *
 * @param {string[]} lines Lignes écrites.
 * @return {string} Coordonnées, vide si la dernière ligne n'est pas l'une des deux.
 */
export function joinCoordinates(lines) {
    const [first, second] = ['x', 'y'].map((letter) =>
        lines.filter((line) => new RegExp(`^${letter}(?:_?[A-Z])?\\s*=[^;]*$`).test(line)).pop(),
    );
    const isComplete = first && second && [first, second].includes(lines[lines.length - 1]);
    return isComplete ? [first, second].map((line) => getLastMember(line)).join(' ; ') : '';
}
