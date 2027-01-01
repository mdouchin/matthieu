/**
 * @file Tableau de signes, et diagramme de deux ensembles.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { WIDTH, wrap, writeLabel } from './chart.js';
import { evaluateText } from './evaluate.js';
import { formatNumber } from './numbers.js';

/** Tableau de signes : largeur de la colonne des noms, et hauteur d'une ligne. */
const NAME_WIDTH = 58;
const ROW_HEIGHT = 30;

/** Cercles du diagramme d'ensembles. */
const CIRCLE_RADIUS = 56;
const CIRCLES = [108, 172];
const VENN_HEIGHT = 168;

/**
 * Dessine une ligne de signes. Un signe est entre deux bornes, un zéro sous une borne.
 *
 * @param {string} text Par exemple « x - 2: - 0 + . + » ; un point laisse la borne vide.
 * @param {number} index Rang de la ligne, à partir de 1.
 * @return {string} SVG.
 */
function renderSignRow(text, index) {
    const [name, signs] = text.split(': ');
    const marks = signs.trim().split(/\s+/);
    const step = (WIDTH - NAME_WIDTH) / (marks.length + 1);
    const top = index * ROW_HEIGHT;
    const cells = marks.map((mark, rank) => {
        const left = NAME_WIDTH + (rank + 1) * step;
        const isBound = rank % 2 === 1;
        const line = isBound ? `<path class="grid" d="M${left} ${top}v${ROW_HEIGHT}"/>` : '';
        const label = mark === '.' ? '' : `<g class="sign">${writeLabel(left, top + 21, mark)}</g>`;
        return line + label;
    });
    return `${writeLabel(NAME_WIDTH / 2, top + 20, name)}${cells.join('')}`;
}

/**
 * Dessine un tableau de signes, de -∞ à +∞.
 *
 * @param {string} text Par exemple « signs: 2 ; 5 | f(x): + 0 - 0 + » : les bornes, puis une ligne par
 *     expression.
 * @return {string} HTML.
 */
export function renderSigns(text) {
    const [bounds, ...rows] = text
        .replace(/\u00a0/g, ' ')
        .replace('signs:', '')
        .split(' | ');
    const values = bounds
        .split(';')
        .map((bound) => formatNumber(evaluateText(bound.trim())).replace(/[()]/g, ''));
    const step = (WIDTH - NAME_WIDTH) / (2 * values.length + 2);
    const height = (rows.length + 1) * ROW_HEIGHT;
    const labels = values.map((value, index) =>
        writeLabel(NAME_WIDTH + 2 * (index + 1) * step, 20, value),
    );
    const lines = rows.map((row, index) => `M1 ${(index + 1) * ROW_HEIGHT}H${WIDTH - 1}`);
    const frame = `M1 1H${WIDTH - 1}V${height - 1}H1ZM${NAME_WIDTH} 1V${height - 1}`;
    return wrap(
        'Tableau de signes',
        height,
        `<g class="signs">${rows.map((row, index) => renderSignRow(row, index + 1)).join('')}
            <path class="axis" d="${frame}${lines.join('')}"/>
            ${writeLabel(NAME_WIDTH / 2, 20, 'x')}
            ${writeLabel(NAME_WIDTH + 5, 20, '-∞', 'start')}
            ${writeLabel(WIDTH - 6, 20, '+∞', 'end')}
            ${labels.join('')}</g>`,
    );
}

/**
 * Dessine deux ensembles A et B dans un cadre, avec l'effectif de chaque partie.
 *
 * @param {string} text Par exemple « venn: 30 ; 10 ; 40 ; 20 » : A seul, les deux, B seul, aucun.
 * @return {string} HTML.
 */
export function renderSets(text) {
    const [onlyA, both, onlyB, none] = text
        .replace('venn:', '')
        .split(';')
        .map((value) => evaluateText(value.trim()));
    const middle = VENN_HEIGHT / 2;
    const circles = CIRCLES.map(
        (left) => `<circle class="set" cx="${left}" cy="${middle}" r="${CIRCLE_RADIUS}"/>`,
    );
    return wrap(
        'Diagramme de deux ensembles, A et B',
        VENN_HEIGHT,
        `<rect class="frame" x="1" y="1" width="${WIDTH - 2}" height="${VENN_HEIGHT - 2}" rx="12"/>
            ${circles.join('')}
            <g class="name">${writeLabel(58, 34, 'A')}${writeLabel(222, 34, 'B')}</g>
            <g class="sign">${writeLabel(82, middle + 5, onlyA)}${writeLabel(WIDTH / 2, middle + 5, both)}
            ${writeLabel(198, middle + 5, onlyB)}${writeLabel(WIDTH - 24, VENN_HEIGHT - 14, none)}</g>`,
    );
}
