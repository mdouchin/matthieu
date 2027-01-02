/**
 * @file Courbes dans un repère, dessinée en SVG.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';
import { formatAngle, formatNumber } from './numbers.js';

/** Côté d'un carreau, en unités du dessin. */
export const CELL = 24;

/** Marge autour du quadrillage. */
export const MARGIN = 10;

/** Points calculés par carreau : assez pour une courbe lisse. */
const STEPS_PER_CELL = 8;

/** Fenêtre d'une courbe qui n'en donne pas. */
const DEFAULT_WINDOW = { x: [-5, 5], y: [-5, 5] };

/** Début de la description d'une courbe. */
const FIGURE_PREFIX = 'curve:';

/**
 * @typedef {Object} Figure Courbes dans un repère.
 * @property {string[]} curves Expressions en x.
 * @property {number[]} x Bornes horizontales, entières, comptées en carreaux.
 * @property {number[]} y Bornes verticales, entières.
 * @property {number[]} [on] Intervalle où la première courbe est tracée ; partout, sans lui.
 * @property {number} [unit] Largeur d'un carreau : π/2 pour cos et sin, 1 sans lui.
 * @property {number[][]} points Points marqués : [abscisse, ordonnée].
 * @property {string[]} names Nom de chaque point, après son côté : « ne x₁ ».
 * @property {number[][]} path Ligne brisée : [abscisse, ordonnée].
 * @property {string[]} dashed Expressions tracées en pointillés, comme des sécantes.
 * @property {number} [axis] Abscisse d'un axe vertical, en pointillés.
 * @property {number} [stretch] Étirement horizontal, 1 sans lui.
 * @property {boolean} hasNumbers Vrai pour écrire toutes les graduations.
 */

/** Écart entre un point et son nom. */
const NAME_GAP = 9;

/**
 * Lit une liste de points.
 *
 * @param {string} text Par exemple « (0 ; -2) (1 ; 3) ».
 * @return {number[][]} Points.
 */
function readPoints(text) {
    return text
        .slice(1, -1)
        .split(/\)\s+\((?=[^)]*;)/)
        .map((point) => point.split(';').map((part) => evaluate(parseExpression(part))));
}

/** Lecture des options qui ne sont pas des bornes. */
const OPTION_READERS = {
    points: readPoints,
    path: readPoints,
    names: (text) => text.split(' ; '),
    dashed: (text) => text.split(' & '),
    unit: (text) => evaluate(parseExpression(text)),
    axis: Number,
    stretch: Number,
};

/**
 * Lit la description d'une figure, dont les valeurs sont déjà remplacées.
 *
 * @param {string} text Par exemple « curve: x^2 - 2 | x: -3..3 | y: -3..6 | points: (0 ; -2) ».
 *     Plusieurs courbes sont séparées par « & ». « on: -2..3 »
 *     limite la première à un intervalle. « unit: π/2 » gradue l'axe horizontal en multiples de π/2.
 * @return {Figure} Figure.
 */
export function readCurves(text) {
    const [curves, ...options] = text.replace(FIGURE_PREFIX, '').split(' | ');
    const figure = {
        ...DEFAULT_WINDOW,
        curves: curves.split('&').map((curve) => curve.trim()),
        points: [],
        names: [],
        path: [],
        dashed: [],
        hasNumbers: false,
    };
    for (const option of options) {
        const [, name, value = ''] = option.trim().match(/^(\w+)(?:: (.+))?$/) || [];
        if (['x', 'y', 'on'].includes(name)) {
            figure[name] = value.split('..').map(Number);
        } else if (OPTION_READERS[name]) {
            figure[name] = OPTION_READERS[name](value);
        } else if (name === 'numbers') {
            figure.hasNumbers = true;
        } else {
            throw new Error(`figure : option inconnue « ${option} »`);
        }
    }
    return figure;
}

/**
 * Crée les conversions du repère vers le dessin.
 *
 * @param {Figure} figure Figure.
 * @return {{toX: function(number): number, toY: function(number): number}} Conversions.
 */
export function createScale({ x: [left], y: [, top], unit = 1, stretch = 1 }) {
    return {
        toX: (value) => Number((MARGIN + (value - left * unit) * CELL * stretch).toFixed(1)),
        toY: (value) => Number((MARGIN + (top - value) * CELL).toFixed(1)),
    };
}

/**
 * Liste les entiers entre deux bornes.
 *
 * @param {number[]} bounds Bornes entières.
 * @return {number[]} Entiers, bornes comprises.
 */
function listIntegers([start, end]) {
    return Array.from({ length: end - start + 1 }, (empty, index) => start + index);
}

/**
 * Dessine le quadrillage et les axes.
 *
 * @param {Figure} figure Figure.
 * @param {Object} scale Conversions.
 * @return {string} SVG.
 */
export function renderGrid({ x, y, unit = 1 }, { toX, toY }) {
    const [start, end] = x.map((value) => toX(value * unit));
    const vertical = listIntegers(x).map(
        (value) => `M${toX(value * unit)} ${toY(y[0])}V${toY(y[1])}`,
    );
    const horizontal = listIntegers(y).map((value) => `M${start} ${toY(value)}H${end}`);
    const axes = `M${start} ${toY(0)}H${end}M${toX(0)} ${toY(y[0])}V${toY(y[1])}`;
    const [right, top] = [end, toY(y[1])];
    const arrows =
        `M${right - 6} ${toY(0) - 4}L${right} ${toY(0)}l-6 4` +
        `M${toX(0) - 4} ${top + 6}L${toX(0)} ${top}l4 6`;
    return `<path class="grid" d="${[...vertical, ...horizontal].join('')}"/>
        <path class="axis" d="${axes}${arrows}"/>`;
}

/**
 * Écrit les graduations : 1 sur chaque axe, ou toutes.
 *
 * @param {Figure} figure Figure.
 * @param {Object} scale Conversions.
 * @return {string} SVG.
 */
export function renderNumbers({ x, y, unit = 1, hasNumbers }, { toX, toY }) {
    const isShown = (value, bounds) =>
        value !== 0 && value < bounds[1] && (hasNumbers || value === 1);
    const writeValue = (value) => formatNumber(value).replace('-', '−');
    const writeUnits = (value) =>
        unit === 1 ? writeValue(value) : formatAngle((value * unit) / Math.PI).replace('-', '−');
    const horizontal = listIntegers(x)
        .filter((value) => isShown(value, x) && value > x[0])
        .map(
            (value) =>
                `<text x="${toX(value * unit)}" y="${toY(0) + 15}" text-anchor="middle">${writeUnits(value)}</text>`,
        );
    const vertical = listIntegers(y)
        .filter((value) => isShown(value, y) && value > y[0])
        .map(
            (value) =>
                `<text x="${toX(0) - 5}" y="${toY(value) + 4}" text-anchor="end">${writeValue(value)}</text>`,
        );
    const origin = `<text x="${toX(0) - 5}" y="${toY(0) + 15}" text-anchor="end">0</text>`;
    return [...horizontal, ...vertical, origin].join('');
}

/**
 * Écrit le nom des points marqués.
 *
 * @param {Figure} figure Figure.
 * @param {Object} scale Conversions.
 * @return {string} SVG.
 */
function renderNames({ names, points }, { toX, toY }) {
    return names
        .map((text, index) => {
            const [side, ...words] = text.split(' ');
            const [left, right] = points[index];
            const shiftLeft = (side.includes('e') - side.includes('w')) * NAME_GAP;
            const shiftTop = (side.includes('s') - side.includes('n')) * (NAME_GAP + 4);
            const anchor = { '-1': 'end', 0: 'middle', 1: 'start' }[Math.sign(shiftLeft)];
            return `<text class="point-name" x="${toX(left) + shiftLeft}" y="${toY(right) + shiftTop + 4}" text-anchor="${anchor}">${escapeHtml(words.join(' '))}</text>`;
        })
        .join('');
}

/**
 * Trace les traits qui aident à lire : pointillés, axe de symétrie et ligne brisée.
 *
 * @param {Figure} figure Figure.
 * @param {Object} scale Conversions.
 * @return {string} SVG.
 */
function renderGuides(figure, scale) {
    const { dashed, axis, path, y } = figure;
    const { toX, toY } = scale;
    const lines = dashed.map((line) => renderCurve(line, figure, scale, 'dashed'));
    const vertical =
        axis === undefined
            ? ''
            : `<path class="dashed" d="M${toX(axis)} ${toY(y[0])}V${toY(y[1])}"/>`;
    const steps = path.map(([left, top]) => `${toX(left)} ${toY(top)}`).join('L');
    return `${lines.join('')}${vertical}${steps ? `<path class="curve c1" d="M${steps}"/>` : ''}`;
}

/**
 * Trace une courbe. Elle est interrompue hors du cadre.
 *
 * @param {string} expression Expression en x.
 * @param {Figure} figure Figure.
 * @param {Object} scale Conversions.
 * @param {number|string} index Rang de la courbe, qui donne sa couleur, ou « dashed ».
 * @return {string} SVG.
 */
function renderCurve(expression, { x, y, on, unit = 1 }, { toX, toY }, index) {
    const [start, end] = (index === 0 && on ? on : x).map((value) => value * unit);
    const node = parseExpression(expression);
    const stepCount = Math.ceil((end - start) * STEPS_PER_CELL);
    let path = '';
    let isDrawing = false;
    for (let step = 0; step <= stepCount; step++) {
        const abscissa = start + ((end - start) * step) / stepCount;
        const ordinate = evaluate(node, { x: abscissa });
        const isNear = ordinate > y[0] - 4 && ordinate < y[1] + 4;
        if (isNear) {
            path += `${isDrawing ? 'L' : 'M'}${toX(abscissa)} ${toY(ordinate)}`;
        }
        isDrawing = isNear;
    }
    const className = index === 'dashed' ? index : `curve c${index}`;
    return `<path class="${className}" d="${path}"/>`;
}

/**
 * Dessine une figure.
 *
 * @param {string} text Description (voir readCurves).
 * @return {string} HTML.
 */
export function renderCurves(text) {
    const figure = readCurves(text);
    const { x, y, curves, points } = figure;
    const scale = createScale(figure);
    const width = Math.round(
        (x[1] - x[0]) * (figure.unit || 1) * (figure.stretch || 1) * CELL + 2 * MARGIN,
    );
    const height = (y[1] - y[0]) * CELL + 2 * MARGIN;
    const dots = points.map(
        ([left, right]) => `<circle cx="${scale.toX(left)}" cy="${scale.toY(right)}" r="4.5"/>`,
    );
    const label = curves.length > 1 ? 'Courbes dans un repère' : 'Courbe dans un repère';
    // un svg intérieur rogne la courbe au cadre, sans identifiant à rendre unique
    return `
        <svg class="figure" viewBox="0 0 ${width} ${height}" style="--w:${width}px" role="img"
            aria-label="${label}">
            ${renderGrid(figure, scale)}
            <svg x="${MARGIN}" y="${MARGIN}" width="${width - 2 * MARGIN}" height="${height - 2 * MARGIN}"
                viewBox="${MARGIN} ${MARGIN} ${width - 2 * MARGIN} ${height - 2 * MARGIN}">
                ${renderGuides(figure, scale)}
                ${curves.map((curve, index) => renderCurve(curve, figure, scale, index)).join('')}
            </svg>
            ${renderNumbers(figure, scale)}
            ${dots.join('')}${renderNames(figure, scale)}
        </svg>`;
}
