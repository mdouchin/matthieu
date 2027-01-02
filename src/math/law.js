/**
 * @file Loi d’une variable aléatoire : une barre par valeur, l’espérance et l’écart type.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { WIDTH, wrap, writeLabel } from './chart.js';
import { evaluateText } from './evaluate.js';

const LAW_PREFIX = 'law:';

/** Largeur d'un petit dessin, à comparer avec un autre. */
const SMALL_WIDTH = 150;

/** Mesures du dessin, en unités SVG. */
const MARGIN = 24;
const TOP = 20;
const PLOT_HEIGHT = 110;
const AXIS = TOP + PLOT_HEIGHT;
const MAX_BAR_WIDTH = 26;

/** Places sous l'axe : les valeurs, le pivot de l'espérance, puis l'écart type. */
const VALUE_LINE = 15;
const PIVOT_LINE = 22;
const PIVOT_SIZE = 9;
const PIVOT_HEIGHT = 34;
const SPREAD_HEIGHT = 26;

/** Longueur d'une flèche assez grande pour porter son nom ; sinon, il est à côté. */
const MIN_NAMED_LENGTH = 34;

/**
 * @typedef {Object} Law Loi à dessiner.
 * @property {{value: number, probability: number, name: string, label: string}[]} items Valeurs et
 *     probabilités, avec leur écriture.
 * @property {number[]} bounds Bornes de l'axe.
 * @property {boolean} isSmall Vrai pour un petit dessin.
 * @property {boolean} hasMean Vrai pour montrer l'espérance.
 * @property {boolean} hasSpread Vrai pour montrer l'écart type.
 */

/**
 * Lit la description d'une loi.
 *
 * @param {string} text Par exemple « law: 0 1/4 ; 1 1/2 ; 2 1/4 | mean | spread | x: 0..4 ».
 * @return {Law} Loi.
 */
export function readLaw(text) {
    const [list, ...options] = text.replace(LAW_PREFIX, '').trim().split(' | ');
    const items = list.split(' ; ').map((item) => {
        const [name, label] = item.trim().split(' ');
        return { name, label, value: evaluateText(name), probability: evaluateText(label) };
    });
    const values = items.map(({ value }) => value);
    const range = options.find((option) => option.startsWith('x: '));
    return {
        items,
        bounds: range
            ? range.replace('x: ', '').split('..').map(Number)
            : [Math.min(...values), Math.max(...values)],
        isSmall: options.includes('small'),
        hasMean: options.includes('mean'),
        hasSpread: options.includes('spread'),
    };
}

/**
 * Calcule l'espérance et l'écart type d'une loi.
 *
 * @param {{value: number, probability: number}[]} items Loi.
 * @return {{mean: number, deviation: number}} Espérance et écart type.
 */
export function measureLaw(items) {
    const sum = (weigh) =>
        items.reduce((total, { value, probability }) => total + probability * weigh(value), 0);
    const mean = sum((value) => value);
    return { mean, deviation: Math.sqrt(sum((value) => (value - mean) ** 2)) };
}

/**
 * Dessine l'espérance : un pivot sous l'axe, là où la loi tient en équilibre.
 *
 * @param {number} left Abscisse.
 * @return {string} SVG.
 */
function renderPivot(left) {
    const top = AXIS + PIVOT_LINE;
    return `
        <path class="mean-line" d="M${left} ${TOP}V${AXIS}"/>
        <path class="pivot" d="M${left} ${top}l${PIVOT_SIZE} ${PIVOT_SIZE * 1.4}h${-2 * PIVOT_SIZE}z"/>
        ${writeLabel(left + PIVOT_SIZE + 4, top + 12, 'E(X)', 'start')}`;
}

/**
 * Dessine l'écart type : une double flèche de chaque côté de l'espérance.
 *
 * @param {number} left Abscisse de l'espérance.
 * @param {number} length Longueur d'un écart type.
 * @return {string} SVG.
 */
function renderSpread(left, length) {
    const top = AXIS + PIVOT_LINE + PIVOT_HEIGHT;
    const arrow = (side) =>
        `<path class="spread" d="M${left} ${top}h${side * length}m${-side * 5} -4l${side * 5} 4l${-side * 5} 4"/>`;
    const labels =
        length < MIN_NAMED_LENGTH
            ? writeLabel(left + length + 5, top + 4, 'σ(X)', 'start')
            : [-1, 1]
                  .map((side) => writeLabel(left + (side * length) / 2, top - 5, 'σ(X)'))
                  .join('');
    return arrow(-1) + arrow(1) + labels;
}

/**
 * Dessine une loi.
 *
 * @param {string} text Description (voir readLaw).
 * @return {string} HTML.
 */
export function renderLaw(text) {
    const { items, bounds, isSmall, hasMean, hasSpread } = readLaw(text);
    const width = isSmall ? SMALL_WIDTH : WIDTH;
    const margin = isSmall ? 4 : MARGIN;
    const [start, end] = bounds;
    const unit = (width - 2 * margin) / (end - start + 1);
    const place = (value) => Number((margin + (value - start + 0.5) * unit).toFixed(1));
    const highest = Math.max(...items.map(({ probability }) => probability));
    const barWidth = Math.min(MAX_BAR_WIDTH, unit * 0.7);
    const bars = items.map(({ name, label, value, probability }) => {
        const height = (probability / highest) * PLOT_HEIGHT;
        return `<rect class="bar" x="${place(value) - barWidth / 2}" y="${AXIS - height}" width="${barWidth}" height="${height}"/>
            ${writeLabel(place(value), AXIS - height - 5, label)}
            ${writeLabel(place(value), AXIS + VALUE_LINE, name)}`;
    });
    const { mean, deviation } = measureLaw(items);
    const height =
        AXIS + PIVOT_LINE + (hasMean ? PIVOT_HEIGHT : 0) + (hasSpread ? SPREAD_HEIGHT - 16 : 0);
    return wrap(
        'Loi de la variable aléatoire',
        height,
        `<path class="axis" d="M${margin / 2} ${AXIS}H${width - margin / 2}"/>
        ${hasMean ? renderPivot(place(mean)) : ''}${bars.join('')}
        ${hasSpread ? renderSpread(place(mean), deviation * unit) : ''}`,
        width,
    );
}
