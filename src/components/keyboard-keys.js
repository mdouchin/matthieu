/**
 * @file Touches du clavier de l’application, selon la réponse à écrire.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ANSWER_KINDS } from '../math/answer-kinds.js';

/**
 * Touches qui n'écrivent rien : méthode du clavier à appeler, nom lu à voix haute, texte écrit à
 * côté du dessin s'il y en a un, et dessin.
 * Le dessin est en SVG, car certains téléphones montrent ces signes comme des émojis.
 */
export const ACTION_KEYS = {
    '⌫': { action: 'erase', name: 'Effacer', path: 'M9 5h12v14H9l-6-7zM12 9l6 6M18 9l-6 6' },
    '◀': { action: 'moveLeft', name: 'Aller à gauche', path: 'M20 12H4M10 6l-6 6 6 6' },
    '▶': { action: 'moveRight', name: 'Aller à droite', path: 'M4 12h16M14 6l6 6-6 6' },
    '⌨': {
        action: 'openPhoneKeyboard',
        name: 'Clavier du téléphone',
        path: 'M2 6h20v12H2zM6 10h.1M10 10h.1M14 10h.1M18 10h.1M7 14h10',
    },
    abc: { action: 'writeText', name: 'Écrire des mots', label: 'abc' },
    '↵': {
        action: 'goNext',
        name: 'Entrée : ligne suivante',
        label: 'Entrée',
        path: 'M20 5v8H5M10 8l-5 5 5 5',
    },
    '⇥': {
        action: 'goNext',
        name: 'Case suivante',
        label: 'Case',
        path: 'M3 12h13M11 7l5 5-5 5M20 6v12',
    },
};

/** Texte écrit par une touche, quand il diffère de son nom. */
export const KEY_TEXTS = { ou: ' ou ' };

/** Barre d'un événement contraire. */
const OPPOSITE = '<span class="opposite">$1</span>';

/** Touches qui ne s'affichent pas comme elles s'écrivent : x1, u_n, ~A, P_A(, f'(. */
const LABEL_RULES = [
    [/~([A-Z])/, OPPOSITE],
    [/^P_(.+)\($/, 'P<sub>$1</sub>('],
    [/^e\^\($/, 'e<sup>(…)</sup>'],
    [/^([a-zS])(\d+)$/, '$1<sub>$2</sub>'],
    [/^([a-zS])_\(?(n(?:[+-]\d)?)\)?$/, '$1<sub>$2</sub>'],
    [/'/, '′'],
];

/**
 * Donne ce qu'affiche une touche.
 *
 * @param {string} key Touche.
 * @return {string} HTML.
 */
export function renderKeyLabel(key) {
    return key === '^'
        ? 'x<sup>n</sup>'
        : LABEL_RULES.reduce((label, [pattern, html]) => label.replace(pattern, html), key);
}

/** Lettres d'un champ sans exercice, comme le brouillon. */
const LETTERS = ['x1', 'x2', 'a', 'b', 'c', 'α', 'β', 'f('];

/** Signes de la troisième et de la quatrième rangée, si la réponse n'a pas les siens. */
const DEFAULT_SIGNS = ['>', '<'];

/** Rangée de plus pour écrire un intervalle. */
const INTERVAL_SIGNS = [']', '[', '∪', '−∞', '+∞', 'ℝ', '≤', '≥'];

/** Clavier d'une case de tableau de variations. */
const TABLE_ROWS = [
    ['7', '8', '9', '/', '√', '⌫'],
    ['4', '5', '6', '(', '−∞', '◀'],
    ['1', '2', '3', ')', '+∞', '▶'],
    ['0', ',', '−', '+', '⌨', '×'],
];

/** Première rangée, quand la lettre qui varie n'est pas x. */
const FIRST_ROWS = { sequence: ['n', '^', '²', '√', '(', ')'] };

/**
 * Cherche le nombre à lettre du chapitre, π ou e. Dans un tableau de variations, il prend la place
 * du signe ×, inutile dans une case.
 *
 * @param {string[]} letters Lettres de la question.
 * @return {string|undefined} Touche, s'il y en a une.
 */
export function findConstant(letters) {
    return ['π', 'e'].find((key) => letters.includes(key));
}

/**
 * Donne les rangées du clavier.
 *
 * @param {string} kind Sorte de réponse (voir math/answer-kinds.js).
 * @param {string[]} [ownLetters] Lettres de la question (voir content/letters.js).
 * @return {{small: string[][], main: string[][]}} Rangées fines, puis rangées principales.
 */
export function getKeyRows(kind, ownLetters = []) {
    if (kind === 'table') {
        const constant = findConstant(ownLetters);
        const main = TABLE_ROWS.map((row) =>
            row.map((key) => (key === '×' && constant ? constant : key)),
        );
        return { small: [], main };
    }
    const [first, second] = ANSWER_KINDS[kind]?.signs || DEFAULT_SIGNS;
    // une formule sue par cœur tient sur une ligne : « ou » n'y sert pas, « ; » sépare des coordonnées
    const separator = kind === 'formula' ? ';' : 'ou';
    const firstRow = FIRST_ROWS[kind] || ['x', 'x²', '²', '√', '(', ')'];
    const letters = ownLetters.length
        ? ownLetters.filter((key) => !firstRow.includes(key))
        : LETTERS;
    return {
        small: [letters, kind === 'interval' ? INTERVAL_SIGNS : []].filter((row) => row.length),
        main: [
            firstRow,
            ['7', '8', '9', '/', 'Δ', '⌫'],
            ['4', '5', '6', '×', first, '◀'],
            ['1', '2', '3', '−', second, '▶'],
            ['0', ',', '=', '+', kind === 'formula' ? '⌨' : 'abc', separator],
        ],
    };
}
