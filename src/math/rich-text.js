/**
 * @file Texte d’un énoncé : des mots, du gras, du code, et des formules entre deux signes $.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { escapeHtml, writePythonNumbers } from '../core/text.js';
import { renderFormula, writeFormula } from './display.js';
import { UNIT_NAMES } from './units.js';

/** Empêche d'aller à la ligne entre une formule et la ponctuation qui la suit. */
const WORD_JOINER = '\u2060';

/** Nombre suivi de son unité : ils restent sur la même ligne. */
const UNIT_PATTERN = new RegExp(`(\\d) ((?:[%€]|(?:${UNIT_NAMES.join('|')})\\b))`, 'g');

/** Formule entre deux signes $, ou code Python entre deux accents graves. */
const MARKED_PARTS = /(\$[^$]+\$|`[^`]+`)/;

/**
 * Affiche un morceau de texte sans formule : du code, ou des mots avec du gras. Un nombre ne se
 * sépare pas de son unité en fin de ligne.
 *
 * @param {string} part Morceau.
 * @return {string} HTML.
 */
function renderWords(part) {
    return part.startsWith('`')
        ? `<code>${escapeHtml(writePythonNumbers(part.slice(1, -1)))}</code>`
        : part.replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(UNIT_PATTERN, '$1\u00a0$2');
}

/**
 * Remplace les formules d'un texte, écrites entre deux signes $.
 *
 * @param {string} text Texte.
 * @param {function(string): string} convert Écriture d'une formule.
 * @return {string} Texte converti.
 */
function replaceFormulas(text, convert) {
    return text.replace(/\$([^$]+)\$/g, (match, formula) => convert(formula));
}

/**
 * Affiche un texte : les formules entre $, le gras entre astérisques, le code entre accents graves.
 *
 * @param {string} text Texte.
 * @return {string} HTML.
 */
export function renderText(text) {
    const parts = text.split(MARKED_PARTS);
    const withBold = parts.map((part) => (part.startsWith('$') ? part : renderWords(part)));
    return replaceFormulas(withBold.join(''), renderFormula).replace(
        /<\/span>(?=[.,)])/g,
        `</span>${WORD_JOINER}`,
    );
}

/**
 * Écrit un texte sans mise en forme, par exemple pour une recherche.
 *
 * @param {string} text Texte.
 * @return {string} Texte simple.
 */
export function writeText(text) {
    const parts = text
        .split(MARKED_PARTS)
        .map((part) =>
            part.startsWith('`')
                ? writePythonNumbers(part.slice(1, -1))
                : part.replace(/\*([^*$]+)\*/g, '$1'),
        );
    return replaceFormulas(parts.join(''), writeFormula);
}
