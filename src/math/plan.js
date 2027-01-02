/**
 * @file Plan : figure géométrique cotée, dessinée en SVG, avec ou sans repère.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { CELL, createScale, MARGIN as GRID_MARGIN, renderGrid, renderNumbers } from './curve.js';
import { evaluateText } from './evaluate.js';
import { drawElements } from './plan-elements.js';

const PLAN_PREFIX = 'plan:';
const FRAME_PREFIX = 'frame:';

/** Place maximale du dessin, sans les noms qui l'entourent. */
const MAX_SIZE = { width: 250, height: 170 };

const MARGIN = 26;

/**
 * Dessine un plan. Les points se comptent depuis le coin en haut à gauche.
 *
 * @param {string} text Description, par exemple
 *     « plan: 10 4 | shape: 0,0 10,0 10,4 0,4 | zone: 0,0 1,0 1,1 0,1 | label: 0,0 nw A ».
 * @return {string} HTML.
 */
export function renderPlan(text) {
    const [size, ...elements] = text.replace(PLAN_PREFIX, '').trim().split(' | ');
    const [width, height] = size.split(' ').map((part) => evaluateText(part));
    const scale = Math.min(MAX_SIZE.width / width, MAX_SIZE.height / height);
    const place = (point) => point.map((value) => Number((MARGIN + value * scale).toFixed(1)));
    const [fullWidth, fullHeight] = [width, height].map((value) =>
        Math.round(value * scale + 2 * MARGIN),
    );
    return `
        <svg class="figure plan" viewBox="0 0 ${fullWidth} ${fullHeight}" style="--w:${fullWidth}px"
            role="img" aria-label="Figure de l’énoncé">${drawElements(elements, place)}</svg>`;
}

/**
 * Dessine une figure dans un repère orthonormé.
 *
 * @param {string} text Bornes des deux axes, puis les mêmes éléments qu'un plan : par exemple
 *     « frame: -1..5 -1..4 | arrow: 0,0 3,1 | label: 3/2,1/2 n vec u ».
 * @return {string} HTML.
 */
export function renderFrame(text) {
    const [window, ...elements] = text.replace(FRAME_PREFIX, '').trim().split(' | ');
    const bounds = window.split(' ').map((pair) => pair.split('..').map(Number));
    const figure = { x: bounds[0], y: bounds[1] };
    const scale = createScale(figure);
    const place = ([left, top]) => [scale.toX(left), scale.toY(top)];
    const [width, height] = bounds.map(([start, end]) => (end - start) * CELL + 2 * GRID_MARGIN);
    return `
        <svg class="figure plan" viewBox="0 0 ${width} ${height}" style="--w:${width}px" role="img"
            aria-label="Figure dans un repère">
            ${renderGrid(figure, scale)}<g class="numbers">${renderNumbers(figure, scale)}</g>
            ${drawElements(elements, place)}
        </svg>`;
}
