/**
 * @file Touches du clavier de l’application, selon la réponse à écrire.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * Touches qui n'écrivent rien : méthode du clavier à appeler, nom lu à voix haute et dessin.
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
    '↵': { action: 'goNext', name: 'Ligne suivante', path: 'M20 5v8H5M10 8l-5 5 5 5' },
    '⇥': { action: 'goNext', name: 'Case suivante', path: 'M3 12h13M11 7l5 5-5 5M20 6v12' },
};

/** Touches dont le nom diffère de ce qu'elles écrivent. */
export const KEY_LABELS = {
    '^': 'x<sup>n</sup>',
    "f'(": 'f′(',
    "'": '′',
    x1: 'x<sub>1</sub>',
    x2: 'x<sub>2</sub>',
    '~A': '<span class="opposite">A</span>',
    '~B': '<span class="opposite">B</span>',
    'P_A(': 'P<sub>A</sub>(',
    'P_B(': 'P<sub>B</sub>(',
    'P_~A(': 'P<sub><span class="opposite">A</span></sub>(',
};

const LETTERS = ['x1', 'x2', 'a', 'b', 'c', 'α', 'β', 'f(x)'];

/** Lettres propres à certains chapitres. */
const CHAPTER_LETTERS = {
    derivation: ['f(', "f'(", 'a', 'h', 'u', 'v', "'", 'y'],
    probabilites: ['P(', 'P_A(', 'A', 'B', '~A', '∩', '∪', 'p'],
    variations: ['f(', "f'(", 'a', 'x1', 'x2', 'u', 'v', "'"],
};

/** Signes de la troisième et de la quatrième rangée, selon la réponse. */
const EXTRA_SIGNS = {
    set: [';', '∅'],
    interval: [';', '∅'],
    function: ['x³', '^'],
    formula: ['n', '^'],
    line: ['x³', '^'],
};

const INTERVAL_SIGNS = [']', '[', '∪', '−∞', '+∞', 'ℝ', '≤', '≥'];

const TABLE_ROWS = [
    ['7', '8', '9', '/', '√', '⌫'],
    ['4', '5', '6', '(', '−∞', '◀'],
    ['1', '2', '3', ')', '+∞', '▶'],
    ['0', ',', '−', '+', '⌨', '⇥'],
];

/**
 * Donne les rangées du clavier.
 *
 * @param {string} kind Sorte de réponse (voir math/answer.js).
 * @param {string} [chapter] Chapitre (voir content/chapters.js).
 * @param {string[]} [ownLetters] Lettres de la question, à la place de celles du chapitre.
 * @return {{small: string[][], main: string[][]}} Rangées fines, puis rangées principales.
 */
export function getKeyRows(kind, chapter, ownLetters = []) {
    if (kind === 'table') {
        return { small: [], main: TABLE_ROWS };
    }
    const [first, second] = EXTRA_SIGNS[kind] || ['>', '<'];
    const letters = ownLetters.length
        ? ownLetters.filter((key) => key !== 'x')
        : CHAPTER_LETTERS[chapter] || LETTERS;
    return {
        small: kind === 'interval' ? [letters, INTERVAL_SIGNS] : [letters],
        main: [
            ['x', 'x²', '²', '√', '(', ')'],
            ['7', '8', '9', '/', 'Δ', '⌫'],
            ['4', '5', '6', '×', first, '◀'],
            ['1', '2', '3', '−', second, '▶'],
            ['0', ',', '=', '+', '⌨', '↵'],
        ],
    };
}
