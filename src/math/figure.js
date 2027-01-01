/**
 * @file Figures : courbe, tableau de variations ou plan, selon le début de la description.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderAxis, renderBars, renderBoxes, renderHistogram, renderPie } from './chart.js';
import { renderSets, renderSigns } from './sets.js';
import { renderCloud } from './cloud.js';
import { renderCurves } from './curve.js';
import { renderGrid } from './grid.js';
import { renderPlan } from './plan.js';
import { renderProgram } from './program.js';
import { renderTable } from './table.js';
import { renderTree } from './tree.js';

/** Dessin de chaque sorte de figure. Les clés sont les débuts de description. */
const RENDERERS = {
    curve: renderCurves,
    table: renderTable,
    plan: renderPlan,
    tree: renderTree,
    grid: renderGrid,
    cloud: renderCloud,
    code: renderProgram,
    bars: renderBars,
    histo: renderHistogram,
    pie: renderPie,
    box: renderBoxes,
    axis: renderAxis,
    signs: renderSigns,
    venn: renderSets,
};

/** Début de la description d'une figure. */
const FIGURE_PATTERN = new RegExp(`^(${Object.keys(RENDERERS).join('|')}):`);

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
