/**
 * @file Figures : courbe, tableau de variations ou plan, selon le début de la description.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderAxis, renderBars, renderBoxes, renderHistogram, renderPie } from './chart.js';
import { renderSets, renderSigns, renderSmallSets } from './sets.js';
import { renderArcs } from './arcs.js';
import { renderChain } from './chain.js';
import { renderCircle } from './circle.js';
import { renderCloud } from './cloud.js';
import { renderCurves } from './curve.js';
import { renderDarts } from './darts.js';
import { renderGrid } from './grid.js';
import { renderLaw } from './law.js';
import { renderFrame, renderPlan } from './plan.js';
import { renderText } from './rich-text.js';
import { renderProgram } from './program.js';
import { renderTable } from './table.js';
import { renderTree } from './tree.js';
import { renderWinding } from './winding.js';

/** Dessin de chaque sorte de figure. Les clés sont les débuts de description. */
const RENDERERS = {
    curve: renderCurves,
    table: renderTable,
    plan: renderPlan,
    frame: renderFrame,
    tree: renderTree,
    grid: renderGrid,
    cloud: renderCloud,
    circle: renderCircle,
    code: renderProgram,
    bars: renderBars,
    histo: renderHistogram,
    law: renderLaw,
    pie: renderPie,
    box: renderBoxes,
    axis: renderAxis,
    signs: renderSigns,
    venn: renderSets,
    sets: renderSmallSets,
    arcs: renderArcs,
    wind: renderWinding,
    chain: renderChain,
    darts: renderDarts,
    group: renderGroup,
};

/** Début de la description d'une figure. */
const FIGURE_PATTERN = new RegExp(`^(${Object.keys(RENDERERS).join('|')}):`);

/**
 * Dessine de petites figures côte à côte, chacune avec sa légende.
 *
 * @param {string} text Par exemple « group: curve: x^2 => Δ = 0 // curve: x^2 + 1 => Δ < 0 ».
 * @return {string} HTML.
 */
function renderGroup(text) {
    const figures = text
        .replace('group:', '')
        .split(' // ')
        .map((part) => part.trim().split(' => '));
    const items = figures.map(
        ([figure, legend]) =>
            `<figure>${renderFigure(figure)}<figcaption>${renderText(legend)}</figcaption></figure>`,
    );
    return `<div class="figs">${items.join('')}</div>`;
}

/**
 * Dit si un texte décrit une figure.
 *
 * @param {string} text Texte.
 * @return {boolean} Vrai s'il commence par une clé de RENDERERS, comme « curve: ».
 */
export function isFigure(text) {
    return FIGURE_PATTERN.test(text);
}

/**
 * Dessine une figure.
 *
 * @param {string} text Description, dont les valeurs sont déjà remplacées.
 * @return {string} HTML.
 */
export function renderFigure(text) {
    const [, kind] = text.match(FIGURE_PATTERN);
    return RENDERERS[kind](text);
}
