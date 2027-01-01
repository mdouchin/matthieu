/**
 * @file Tableau de variations : lecture, écriture et affichage.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderFormula, writeFormula } from './display.js';

const TABLE_PREFIX = 'table:';

export const UP = '↗';

export const DOWN = '↘';

/** Flèche qui n'est pas encore choisie. */
export const UNKNOWN = '?';

/** Nom de chaque flèche, lu à voix haute. */
const ARROW_NAMES = { [UP]: 'croissante', [DOWN]: 'décroissante', [UNKNOWN]: 'à choisir' };

/** Dessin de chaque flèche. */
const ARROW_PATHS = {
    [UP]: 'M5 35L34 7M20 6L35 6L35 21',
    [DOWN]: 'M5 5L34 33M20 34L35 34L35 19',
};

/**
 * @typedef {Object} VariationTable Tableau de variations de f.
 * @property {string[]} bounds Valeurs de x, dans l'ordre.
 * @property {string[]} signs Signe de f'(x) entre deux valeurs de x ; vide sans cette ligne.
 * @property {string[]} arrows Sens de variation entre deux valeurs de x.
 * @property {string[]} values Images ; vides à l'infini et là où f n'est pas définie.
 */

/**
 * Lit un tableau.
 *
 * @param {string} text Par exemple « table: 0 ; 2 ; 4 | 24 ↗ 32 ↘ 24 », ou avec le signe de f'(x) :
 *     « table: 0 ; 2 ; 4 | + - | 24 ↗ 32 ↘ 24 ».
 * @return {VariationTable} Tableau. Une case vide donne un texte vide.
 */
export function readTable(text) {
    const parts = text.replace(TABLE_PREFIX, '').split('|');
    const [bounds] = parts;
    const variations = parts[parts.length - 1];
    const signs = parts.length > 2 ? parts[1].match(/[-+?]/g) || [] : [];
    return {
        bounds: bounds.split(';').map((bound) => bound.trim()),
        signs,
        arrows: variations.match(/[↗↘?]/g) || [],
        values: variations.split(/[↗↘?]/).map((value) => value.trim()),
    };
}

/**
 * Écrit un tableau.
 *
 * @param {VariationTable} table Tableau.
 * @return {string} Texte relu par readTable().
 */
export function writeTable({ bounds, signs, arrows, values }) {
    const variations = values.map((value, index) => `${value} ${arrows[index] || ''}`);
    const signRow = signs.length ? ` | ${signs.join(' ')}` : '';
    return `${TABLE_PREFIX} ${bounds.join(' ; ')}${signRow} | ${variations.join(' ').trim()}`;
}

/**
 * Dit si une borne est infinie.
 *
 * @param {string} bound Valeur de x.
 * @return {boolean} Vrai pour −∞ et +∞.
 */
export function isInfinite(bound) {
    return bound.includes('∞');
}

/**
 * Place une image en haut, en bas ou au milieu de la ligne, selon les flèches voisines.
 *
 * @param {string[]} arrows Flèches.
 * @param {number} index Rang de l'image.
 * @return {string} Classe CSS : 'high', 'low' ou ''.
 */
function getPosition(arrows, index) {
    const [before, after] = [arrows[index - 1], arrows[index]];
    if (before === UP || after === DOWN) {
        return 'high';
    }
    return before === DOWN || after === UP ? 'low' : '';
}

/**
 * Dessine une flèche.
 *
 * @param {string} arrow Flèche.
 * @return {string} HTML.
 */
export function renderArrow(arrow) {
    return arrow === UNKNOWN
        ? UNKNOWN
        : `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${ARROW_PATHS[arrow]}"/></svg>`;
}

/** Trait double, sous une valeur où f n'est pas définie. */
const FORBIDDEN = '<em></em>';

/**
 * Affiche la ligne du signe de f'(x). Elle s'annule entre deux signes.
 *
 * @param {VariationTable} table Tableau.
 * @param {function(string, number): string} renderSign Contenu d'une case.
 * @return {string} HTML.
 */
function renderSignRow({ bounds, signs }, renderSign) {
    const cells = bounds.map((bound, index) => {
        const isInside = index > 0 && index < bounds.length - 1;
        const zero = `<span>${isInside ? '0' : ''}</span>`;
        const sign = signs[index]
            ? `<span class="sign">${renderSign(signs[index], index)}</span>`
            : '';
        return zero + sign;
    });
    return `<b>${renderFormula("f'(x)")}</b><span class="row">${cells.join('')}</span>`;
}

/**
 * Dispose les cases d'un tableau.
 *
 * @param {VariationTable} table Tableau.
 * @param {Object} renderers Contenu des cases.
 * @param {function(string, number): string} renderers.bound Valeur de x.
 * @param {function(string, number): string} renderers.sign Signe de f'(x).
 * @param {function(string, number): string} renderers.arrow Flèche.
 * @param {function(string, number): string} renderers.value Image.
 * @return {string} HTML.
 */
export function renderCells({ bounds, signs, arrows, values }, { bound, sign, arrow, value }) {
    const top = bounds.map(
        (text, index) => `${index ? '<i></i>' : ''}<span>${bound(text, index)}</span>`,
    );
    const bottom = values.map((text, index) => {
        const cell = `<span class="${getPosition(arrows, index)}">${value(text, index)}</span>`;
        return index
            ? `<span class="arrow">${arrow(arrows[index - 1], index - 1)}</span>${cell}`
            : cell;
    });
    return `
        <b>${renderFormula('x')}</b><span class="row">${top.join('')}</span>
        ${signs.length ? renderSignRow({ bounds, signs, values }, sign) : ''}
        <b>${renderFormula('f(x)')}</b><span class="row tall">${bottom.join('')}</span>`;
}

/**
 * Décrit un tableau pour les lecteurs d'écran.
 *
 * @param {VariationTable} table Tableau.
 * @return {string} Phrase.
 */
function describeTable({ bounds, signs, arrows, values }) {
    const variations = arrows.map(
        (arrow, index) =>
            `${ARROW_NAMES[arrow]} de ${writeFormula(bounds[index])} à ${writeFormula(bounds[index + 1])}`,
    );
    const images = values
        .map(
            (value, index) => value && `f(${writeFormula(bounds[index])}) = ${writeFormula(value)}`,
        )
        .filter(Boolean);
    const derivative = signs.length ? [`signe de f’(x) : ${signs.join(' puis ')}`] : [];
    return `Tableau de variations : ${[...derivative, ...variations, ...images].join(', ')}`;
}

/**
 * Nomme une flèche.
 *
 * @param {string} arrow Flèche.
 * @return {string} Nom.
 */
export function getArrowName(arrow) {
    return ARROW_NAMES[arrow];
}

/**
 * Affiche un signe.
 *
 * @param {string} sign '+', '-' ou UNKNOWN.
 * @return {string} HTML.
 */
export function renderSign(sign) {
    return sign === '-' ? '−' : sign;
}

/**
 * Dit si une colonne est au bord du tableau.
 *
 * @param {number} index Rang.
 * @param {number} count Nombre de colonnes.
 * @return {boolean} Vrai pour la première et la dernière.
 */
function isEnd(index, count) {
    return index === 0 || index === count - 1;
}

/**
 * Crée un tableau vide.
 *
 * @param {number} count Nombre de valeurs de x.
 * @param {boolean} hasSigns Vrai avec une ligne pour le signe de f'(x).
 * @return {VariationTable} Tableau à compléter.
 */
export function createTable(count, hasSigns) {
    const unknown = Array(count - 1).fill(UNKNOWN);
    return {
        bounds: Array(count).fill(''),
        signs: hasSigns ? unknown : [],
        arrows: [...unknown],
        values: Array(count).fill(''),
    };
}

/**
 * Affiche un tableau complet.
 *
 * @param {string} text Tableau (voir readTable).
 * @return {string} HTML.
 */
export function renderTable(text) {
    const table = readTable(text);
    const { length } = table.bounds;
    if (length < 2 || table.values.length !== length) {
        throw new Error(`tableau mal écrit : ${text}`);
    }
    const renderCell = (cell) => (cell ? renderFormula(cell) : '');
    const cells = renderCells(table, {
        bound: renderCell,
        sign: renderSign,
        arrow: renderArrow,
        value: (cell, index) =>
            cell || isInfinite(table.bounds[index]) || !isEnd(index, length)
                ? renderCell(cell)
                : FORBIDDEN,
    });
    return `<span class="vtable" role="img" aria-label="${describeTable(table)}">${cells}</span>`;
}
