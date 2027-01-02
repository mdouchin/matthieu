/**
 * @file Solution rédigée, une étape par ligne.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderFormula, writeFormula } from './display.js';
import { renderText } from './rich-text.js';
import { isFigure, renderFigure } from './figure.js';
import { splitMembers } from './members.js';

/** Au-delà, le membre de gauche a sa propre ligne, et les suivants viennent dessous. */
const MAX_LEFT_LENGTH = 14;

/** Ligne faite seulement de formules : « $…$ », ou « $…$ ou $…$ ». */
const CALCULATION_PATTERN = /^\$[^$]+\$(?: ou \$[^$]+\$)*$/;

/** Ligne faite d'une seule formule. */
const FORMULA_PATTERN = /^\$([^$]+)\$$/;

/**
 * Découpe une suite d'égalités, sans répéter deux écritures identiques.
 *
 * @param {string} formula Par exemple « Δ = 5^2 - 4 = 21 ».
 * @return {string[]} Membres, dans l'ordre.
 */
export function splitEqualities(formula) {
    const members = splitMembers(formula);
    return members.filter(
        (member, index) => !index || writeFormula(member) !== writeFormula(members[index - 1]),
    );
}

/**
 * Affiche une suite d'égalités : un signe égal par ligne, tous alignés.
 *
 * @param {string[]} members Membres.
 * @return {string} HTML.
 */
function renderEqualities([left, ...others]) {
    const isLong = writeFormula(left).length > MAX_LEFT_LENGTH;
    const rows = others.map((member, index) => {
        const start = index || isLong ? '' : renderFormula(left);
        return `<span>${start}</span><span>${renderFormula(`= ${member}`)}</span>`;
    });
    const firstRow = isLong ? `<span class="whole">${renderFormula(left)}</span>` : '';
    return `<div class="calc chain">${firstRow}${rows.join('')}</div>`;
}

/**
 * Affiche une ligne de la solution.
 *
 * @param {string} line Phrase, calcul ou figure.
 * @return {string} HTML.
 */
function renderLine(line) {
    if (isFigure(line)) {
        return renderFigure(line);
    }
    const [, formula = ''] = line.match(FORMULA_PATTERN) || [];
    const members = formula ? splitEqualities(formula) : [];
    if (members.length > 2) {
        return renderEqualities(members);
    }
    const isCalculation = CALCULATION_PATTERN.test(line);
    const text = members.length ? `$${members.join(' = ')}$` : line;
    return isCalculation
        ? `<div class="calc">${renderText(text)}</div>`
        : `<p>${renderText(line)}</p>`;
}

/**
 * Affiche une solution, une étape par ligne.
 *
 * @param {string} solution Lignes séparées par un retour à la ligne.
 * @return {string} HTML.
 */
export function renderSolution(solution) {
    return `<div class="solution">${solution.split('\n').map(renderLine).join('')}</div>`;
}
