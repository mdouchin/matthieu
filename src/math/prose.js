/**
 * @file Phrases dans un calcul : séparer les mots des maths, et trouver la réponse à la fin.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { ANSWER_KINDS } from './answer-kinds.js';

/**
 * @typedef {Object} Segment Morceau d'une phrase.
 * @property {boolean} isText Vrai pour des mots, faux pour des maths.
 * @property {string} text Texte, espaces compris.
 */

/** Morceaux d'une ligne : probabilité, nombre, mot avec ou sans élision, espaces, autre signe. */
const PIECE_PATTERN =
    /P(?:_~?[A-Z]|[A-Z])?\([^()]*\)|\d+(?:[.,]\d+)?(?:⟨[^⟩]+⟩)?|\p{L}+(?:['’]\p{L}+)?|\s+|./gu;

const WORD_PATTERN = /^\p{L}+(?:['’]\p{L}+)?$/u;

/** Mot avec élision : « l'aire ». « u'v » est un produit. */
const ELISION_PATTERN = /^(?:[cdjlmnst]|qu|jusqu|lorsqu|puisqu)['’]\p{L}{2,}$/iu;

/** Mots de deux lettres. Les autres groupes de deux lettres sont des produits, comme ab. */
const SHORT_WORDS = new Set(
    'à au ce ça de du en es il je la le ma me ne ni on or où sa se si sa ta te tu un va vu'.split(
        ' ',
    ),
);

/** Mots que l'on peut écrire à la place d'un signe. */
const SIGN_WORDS = /^(?:sqrt|racine|inter|non|abs|max|min|tan|ln)$/i;

/** cos, sin et exp font partie d'un calcul, sauf suivis d'un mot : « le cos est positif ». */
const FUNCTION_WORDS = /^(?:cos|sin|exp)$/;
const NEXT_WORD = /^\s+(?!cos|sin|exp)\p{L}{2,}/u;

/** Ce qui suit un mot écrit à la place d'un signe : une parenthèse, un nombre ou un événement. */
const SIGN_WORD_END = /^\s*[(\d]|^\s+[A-Z]\b|^$/;

/** Écritures de l'infini, toujours lues comme un signe. */
const INFINITY_WORDS = /^inf(?:ini)?$/i;

/** Mots qui relient deux solutions, ou deux phrases. */
const LINK_WORDS = /^(?:ou|et)$/;

/** Signes qui suivent une lettre d'un calcul : « a = 3 », mais « il y a deux solutions ». */
const OPERATOR_START = /^\d|^\s*(?:[-+−×/^²³=<>≤≥≠≈),;(_'’]|$)/;

/** Ce qui suit « un » quand c'est le terme uₙ d'une suite, et non l'article. */
const TERM_END = /^\s*[-+−×=/^<>≤≥²)]|^_/;

const PUNCTUATION = /^[.,:!?«»…]$/;

/** Mots qui relient deux lignes sans rien changer au calcul qui les suit. */
const CONNECTORS =
    /^(?:donc|alors|ainsi|soit|or|car|puis|enfin|d['’]où|et|on a|on obtient|[\s,:])+$/iu;

/** Mots qui empêchent de prendre le calcul qui suit pour la réponse. */
const NEGATION = /\b(?:pas|sauf|jamais|impossible)\b/i;

/** Façons de conclure qu'il n'y a pas de solution. */
const NO_SOLUTION = /\baucune?\b|\bpas (?:de|d['’]autre) (?:solution|racine)|\bvide\b/i;

/** Unité à la fin d'une réponse, après un espace : « 3 m² », « 12 euros », « 5 m/s ». */
const UNIT_PATTERN =
    /(?<value>[\d)²³])\s*(?:€|\s(?:(?:[kcdm]?m|k?g|c?L|s|h|min)(?:[²³]|\^[23]|\/[sh])?|(?:euros?|(?:centi|déci|kilo)?mètres?|secondes?|heures?|minutes?|jours?)(?:\s(?:carrés?|cubes?|par \p{L}+))?))$/u;

/**
 * Dit si un mot est écrit à la place d'un signe ou d'un terme : inf, sqrt(5), un = 3.
 *
 * @param {string} piece Mot.
 * @param {string} after Texte qui suit.
 * @return {boolean} Vrai s'il fait partie d'un calcul.
 */
function isSignWord(piece, after) {
    return (
        INFINITY_WORDS.test(piece) ||
        (piece === 'un' && TERM_END.test(after)) ||
        (FUNCTION_WORDS.test(piece) && !NEXT_WORD.test(after)) ||
        (SIGN_WORDS.test(piece) && SIGN_WORD_END.test(after))
    );
}

/**
 * Dit si un groupe de lettres est un mot.
 *
 * @param {string} piece Morceau.
 * @param {string} before Texte qui précède.
 * @param {string} after Texte qui suit.
 * @return {boolean} Faux pour une lettre, un produit de lettres ou un nom de points.
 */
function isWord(piece, before, after) {
    if (!WORD_PATTERN.test(piece)) {
        return false;
    }
    if (ELISION_PATTERN.test(piece)) {
        return true;
    }
    const isGlued = /[\d)_]$/.test(before);
    const isSign = isSignWord(piece, after);
    const isProduct = /['’]/.test(piece) || piece === piece.toUpperCase();
    if (isGlued || isSign || isProduct || LINK_WORDS.test(piece)) {
        return piece === 'À';
    }
    return piece.length > 2 || SHORT_WORDS.has(piece.toLowerCase());
}

/**
 * Découpe une ligne en morceaux, et repère ceux qui sont sûrement des mots.
 *
 * @param {string} line Ligne.
 * @return {{text: string, after: string, isText: boolean}[]} Morceaux.
 */
function listPieces(line) {
    return [...line.matchAll(PIECE_PATTERN)].map(({ 0: text, index }) => {
        const after = line.slice(index + text.length);
        return { text, after, isText: isWord(text, line.slice(0, index), after) };
    });
}

/**
 * Dit si une ligne contient des mots.
 *
 * @param {string} line Ligne.
 * @return {boolean} Faux pour un calcul seul, même avec « ou », « non A » ou « P(dame) ».
 */
export function isProse(line) {
    return listPieces(line).some(({ isText }) => isText);
}

/**
 * Tranche, dans une phrase, les morceaux qui peuvent être des mots ou des maths.
 *
 * @param {{text: string, after: string}} piece Morceau.
 * @param {boolean|null} isAfterText Vrai si un mot précède, null au début de la phrase.
 * @return {boolean} Vrai pour un mot.
 */
function isTextInProse({ text, after }, isAfterText) {
    if (LINK_WORDS.test(text)) {
        const next = listPieces(after).find((piece) => piece.text.trim());
        return isAfterText !== false || !next || next.isText;
    }
    if (/^[ày]$|^a$/.test(text)) {
        return text === 'à' || (isAfterText === true && !OPERATOR_START.test(after));
    }
    return PUNCTUATION.test(text);
}

/**
 * Sépare les mots et les maths d'une phrase.
 *
 * @param {string} line Par exemple « donc l’aire est (x + 3)^2 ».
 * @return {Segment[]} Morceaux, dans l'ordre.
 */
export function splitProse(line) {
    const segments = [];
    for (const piece of listPieces(line)) {
        const last = segments[segments.length - 1];
        const isSpace = !piece.text.trim();
        const isText = isSpace
            ? !last || last.isText
            : piece.isText || isTextInProse(piece, last ? last.isText : null);
        if (last && last.isText === isText) {
            last.text += piece.text;
        } else {
            segments.push({ isText, text: piece.text });
        }
    }
    return segments;
}

/**
 * Donne le calcul d'une phrase comme « donc x = 3 », que l'on peut vérifier comme une ligne sans
 * mots.
 *
 * @param {string} line Phrase.
 * @return {string} Calcul, vide si la phrase dit autre chose.
 */
export function getLinkedFormula(line) {
    const [link, formula, ...others] = splitProse(line.replace(/[\s.]+$/, ''));
    const isLinked = formula && !others.length && link.isText && CONNECTORS.test(link.text);
    return isLinked ? formula.text.trim() : '';
}

/**
 * Retire l'unité écrite après un nombre.
 *
 * @param {string} text Réponse, par exemple « 12 m² ».
 * @return {string} Nombre seul.
 */
export function removeUnit(text) {
    return text.trim().replace(UNIT_PATTERN, '$<value>');
}

/**
 * Trouve la réponse donnée par une phrase : le calcul qui la termine.
 *
 * @param {string} line Par exemple « Les solutions sont 2 et 3. »
 * @param {string} kind Sorte de réponse attendue.
 * @return {string} Réponse, vide si la phrase n'en donne pas clairement une.
 */
export function findConclusion(line, kind) {
    const sentence = line.replace(/[\s.!]+$/, '');
    const text = kind === 'number' ? removeUnit(sentence) : sentence;
    const segments = splitProse(text);
    const last = segments[segments.length - 1];
    const previous = segments[segments.length - 2];
    if (!last.isText && !NEGATION.test(previous ? previous.text : '')) {
        return last.text.trim();
    }
    return ANSWER_KINDS[kind]?.isSet && NO_SOLUTION.test(line) ? '∅' : '';
}
