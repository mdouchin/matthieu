/**
 * @file Nuage de points d'une suite : un point par terme.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { CELL, createScale, MARGIN, renderGrid, renderNumbers } from './curve.js';
import { evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';

const CLOUD_PREFIX = 'cloud:';

/** Place des graduations, à gauche et en dessous du repère. */
const NUMBERS_SPACE = 14;

/**
 * Lit la description d'un nuage.
 *
 * @param {string} text Par exemple « cloud: 1 ; 3 ; 5 | y: 0..6 | from: 1 ». `y` donne la hauteur du
 *     repère, `from` le rang du premier terme, 0 par défaut, et `level` une hauteur à dépasser.
 * @return {{terms: number[], first: number, level: number, x: number[], y: number[], hasNumbers: boolean}} Nuage,
 *     avec la fenêtre où le dessiner.
 */
function readCloud(text) {
    const [list, ...options] = text.replace(CLOUD_PREFIX, '').split(' | ');
    const terms = list.split(';').map((term) => evaluate(parseExpression(term)));
    const values = Object.fromEntries(options.map((option) => option.trim().split(': ')));
    const first = Number(values.from || 0);
    const lowest = Math.min(0, Math.floor(Math.min(...terms)));
    const highest = Math.ceil(Math.max(...terms)) + 1;
    return {
        terms,
        first,
        level: values.level ? Number(values.level) : NaN,
        x: [0, first + terms.length],
        y: values.y ? values.y.split('..').map(Number) : [lowest, highest],
        hasNumbers: true,
    };
}

/**
 * Dessine un nuage de points.
 *
 * @param {string} text Description (voir readCloud).
 * @return {string} HTML.
 */
export function renderCloud(text) {
    const cloud = readCloud(text);
    const scale = createScale(cloud);
    const width = (cloud.x[1] - cloud.x[0]) * CELL + 2 * MARGIN + NUMBERS_SPACE;
    const height = (cloud.y[1] - cloud.y[0]) * CELL + 2 * MARGIN + NUMBERS_SPACE;
    const isAbove = (term) => term > cloud.level;
    const dots = cloud.terms.map(
        (term, index) =>
            `<circle ${isAbove(term) ? 'class="over-level" ' : ''}cx="${scale.toX(cloud.first + index)}" cy="${scale.toY(term)}" r="4.5"/>`,
    );
    const line = Number.isNaN(cloud.level)
        ? ''
        : `<path class="dashed" d="M${scale.toX(0)} ${scale.toY(cloud.level)}H${scale.toX(cloud.x[1])}"/>`;
    return `
        <svg class="figure" viewBox="${-NUMBERS_SPACE} 0 ${width} ${height}" style="--w:${width}px" role="img"
            aria-label="Nuage de points d’une suite">
            ${renderGrid(cloud, scale)}${line}
            ${renderNumbers(cloud, scale)}
            ${dots.join('')}
        </svg>`;
}
