/**
 * @file Courbes dans un repère, dessinée en SVG.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';
import { formatNumber } from './numbers.js';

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
 * @property {number[]} x Bornes horizontales, entières.
 * @property {number[]} y Bornes verticales, entières.
 * @property {number[]} [on] Intervalle où la première courbe est tracée ; partout, sans lui.
 * @property {number[][]} points Points marqués : [abscisse, ordonnée].
 * @property {boolean} hasNumbers Vrai pour écrire toutes les graduations.
 */

/**
 * Lit la description d'une figure, dont les valeurs sont déjà remplacées.
 *
 * @param {string} text Par exemple « curve: x^2 - 2 | x: -3..3 | y: -3..6 | points: (0 ; -2) ».
 *     Plusieurs courbes sont séparées par « & ». « on: -2..3 »
 *     limite la première à un intervalle.
 * @return {Figure} Figure.
 */
export function readCurves(text) {
    const [curves, ...options] = text.replace(FIGURE_PREFIX, '').split(' | ');
    const figure = {
        ...DEFAULT_WINDOW,
        curves: curves.split('&').map((curve) => curve.trim()),
        points: [],
        hasNumbers: false,
    };
    for (const option of options) {
        const [, name, value = ''] = option.trim().match(/^(\w+)(?:: (.+))?$/) || [];
        if (['x', 'y', 'on'].includes(name)) {
            figure[name] = value.split('..').map(Number);
        } else if (name === 'points') {
            figure.points = value
                .slice(1, -1)
                .split(/\)\s+\((?=[^)]*;)/)
                .map((point) => point.split(';').map((part) => evaluate(parseExpression(part))));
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
export function createScale({ x: [left], y: [, top] }) {
    return {
        toX: (value) => Number((MARGIN + (value - left) * CELL).toFixed(1)),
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
export function renderGrid({ x, y }, { toX, toY }) {
    const vertical = listIntegers(x).map((value) => `M${toX(value)} ${toY(y[0])}V${toY(y[1])}`);
    const horizontal = listIntegers(y).map((value) => `M${toX(x[0])} ${toY(value)}H${toX(x[1])}`);
    const axes = `M${toX(x[0])} ${toY(0)}H${toX(x[1])}M${toX(0)} ${toY(y[0])}V${toY(y[1])}`;
    const [right, top] = [toX(x[1]), toY(y[1])];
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
export function renderNumbers({ x, y, hasNumbers }, { toX, toY }) {
    const isShown = (value, bounds) =>
        value !== 0 && value < bounds[1] && (hasNumbers || value === 1);
    const writeValue = (value) => formatNumber(value).replace('-', '−');
    const horizontal = listIntegers(x)
        .filter((value) => isShown(value, x) && value > x[0])
        .map(
            (value) =>
                `<text x="${toX(value)}" y="${toY(0) + 15}" text-anchor="middle">${writeValue(value)}</text>`,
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
 * Trace une courbe. Elle est interrompue hors du cadre.
 *
 * @param {string} expression Expression en x.
 * @param {Figure} figure Figure.
 * @param {Object} scale Conversions.
 * @param {number} index Rang de la courbe, qui donne sa couleur.
 * @return {string} SVG.
 */
function renderCurve(expression, { x, y, on }, { toX, toY }, index) {
    const [start, end] = index === 0 && on ? on : x;
    const node = parseExpression(expression);
    const stepCount = (end - start) * STEPS_PER_CELL;
    let path = '';
    let isDrawing = false;
    for (let step = 0; step <= stepCount; step++) {
        const abscissa = start + step / STEPS_PER_CELL;
        const ordinate = evaluate(node, { x: abscissa });
        const isNear = ordinate > y[0] - 4 && ordinate < y[1] + 4;
        if (isNear) {
            path += `${isDrawing ? 'L' : 'M'}${toX(abscissa)} ${toY(ordinate)}`;
        }
        isDrawing = isNear;
    }
    return `<path class="curve c${index}" d="${path}"/>`;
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
    const width = (x[1] - x[0]) * CELL + 2 * MARGIN;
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
                ${curves.map((curve, index) => renderCurve(curve, figure, scale, index)).join('')}
            </svg>
            ${renderNumbers(figure, scale)}
            ${dots.join('')}
        </svg>`;
}
