/**
 * @file Diagrammes de statistiques, et droite graduée.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { evaluateText } from './evaluate.js';
import { formatDecimal } from './numbers.js';

/** Mesures communes, en unités du dessin. */
export const WIDTH = 280;
const SMALL_WIDTH = 150;
const PLOT_HEIGHT = 150;
const LEFT = 34;
const TOP = 12;
const TEXT_LINE = 18;

/** Place d'une boite, et de son nom s'il y en a plusieurs. */
const BOX_HEIGHT = 26;
const BOX_GAP = 14;

/** Rayon et centre d'un diagramme circulaire. */
const RADIUS = 62;
const PIE_CENTER = 70;

/**
 * Lit une description : la liste, puis les options « nom: valeur ».
 *
 * @param {string} text Description, sans son premier mot.
 * @return {{list: string, options: Object<string, string>}} Liste et options.
 */
function readParts(text) {
    const [list, ...options] = text
        .replace(/\u00a0/g, ' ')
        .replace(/^\w+:/, '')
        .split(' | ');
    return {
        list: list.trim(),
        options: Object.fromEntries(
            options.map((option) => option.split(': ').map((part) => part.trim())),
        ),
    };
}

/**
 * Lit des valeurs séparées par des points-virgules.
 *
 * @param {string} text Valeurs.
 * @return {number[]} Nombres.
 */
function readValues(text) {
    return text.split(';').map((value) => evaluateText(value.trim()));
}

/**
 * Lit une liste d'éléments nommés, dont le dernier mot est la valeur.
 *
 * @param {string} text Par exemple « Bus 40 ; À pied 60 ».
 * @return {Array<{name: string, value: number, isHidden: boolean}>} Éléments ; une valeur suivie de
 *     « ? » est à trouver.
 */
function readItems(text) {
    return text.split(' ; ').map((item) => {
        const words = item.trim().split(' ');
        const last = words.pop();
        const value = evaluateText(last.replace('?', ''));
        return { name: words.join(' '), value, isHidden: last.endsWith('?') };
    });
}

/**
 * Écrit un texte dans le dessin.
 *
 * @param {number} left Abscisse.
 * @param {number} top Ordonnée.
 * @param {string|number} content Texte.
 * @param {string} [anchor] Alignement.
 * @return {string} SVG.
 */
export function writeLabel(left, top, content, anchor = 'middle') {
    const label = escapeHtml(String(content).replace('-', '−'));
    return `<text x="${left}" y="${top}" text-anchor="${anchor}">${label}</text>`;
}

/**
 * Entoure un dessin.
 *
 * @param {string} label Nom du diagramme.
 * @param {number} height Hauteur.
 * @param {string} content SVG.
 * @param {number} [width] Largeur.
 * @return {string} HTML.
 */
export function wrap(label, height, content, width = WIDTH) {
    return `
        <svg class="figure chart" viewBox="0 0 ${width} ${height}" style="--w:${width}px" role="img"
            aria-label="${label}">${content}</svg>`;
}

/**
 * Dessine les graduations verticales d'un diagramme.
 *
 * @param {number} maximum Plus grande graduation.
 * @param {number} step Écart entre deux graduations.
 * @param {number} [width] Largeur du dessin.
 * @param {boolean} [hasNumbers] Faux pour cacher l'échelle.
 * @return {string} SVG.
 */
function renderScale(maximum, step, width = WIDTH, hasNumbers = true) {
    const count = Math.round(maximum / step);
    const lines = Array.from({ length: count + 1 }, (empty, index) => {
        const top = TOP + PLOT_HEIGHT - (index / count) * PLOT_HEIGHT;
        const label = hasNumbers ? writeLabel(LEFT - 6, top + 4, index * step, 'end') : '';
        return `<path class="grid" d="M${LEFT} ${top}H${width - 6}"/>${label}`;
    });
    return lines.join('');
}

/**
 * Dessine les axes d'un diagramme.
 *
 * @param {number} [width] Largeur du dessin.
 * @return {string} SVG.
 */
function renderAxes(width = WIDTH) {
    return `<path class="axis" d="M${LEFT} ${TOP - 4}V${TOP + PLOT_HEIGHT}H${width - 6}"/>`;
}

/**
 * Dessine un diagramme en barres.
 *
 * @param {string} text Par exemple « bars: Lun. 10 ; Mar. 20 | step: 5 ». `y` fixe la hauteur, et
 *     donne un petit dessin, à comparer avec d'autres.
 * @return {string} HTML.
 */
export function renderBars(text) {
    const { list, options } = readParts(text);
    const items = readItems(list);
    const step = Number(options.step || 1);
    const highest = Math.max(...items.map(({ value }) => value));
    const maximum = options.y ? Number(options.y.split('..')[1]) : highest + step;
    const width = options.y ? SMALL_WIDTH : WIDTH;
    const slot = (width - LEFT - 10) / items.length;
    const bars = items.map(({ name, value }, index) => {
        const height = (value / maximum) * PLOT_HEIGHT;
        const left = LEFT + index * slot + slot * 0.2;
        return `<rect class="bar" x="${left}" y="${TOP + PLOT_HEIGHT - height}" width="${slot * 0.6}" height="${height}"/>
            ${writeLabel(left + slot * 0.3, TOP + PLOT_HEIGHT + 15, name)}`;
    });
    return wrap(
        'Diagramme en barres',
        TOP + PLOT_HEIGHT + TEXT_LINE + 4,
        renderScale(maximum, step, width) + bars.join('') + renderAxes(width),
        width,
    );
}

/**
 * Dessine un histogramme aux classes de même largeur.
 *
 * @param {string} text Par exemple « histo: 0 ; 10 ; 20 | 4 ; 7 » : bornes, puis effectifs.
 *     « | blank » à la fin cache l'échelle.
 * @return {string} HTML.
 */
export function renderHistogram(text) {
    const [list, heights, option] = text.replace('histo:', '').split(' | ');
    const [bounds, counts] = [list, heights].map(readValues);
    const maximum = Math.max(...counts) + 1;
    const slot = (WIDTH - LEFT - 16) / counts.length;
    const bars = counts.map((count, index) => {
        const height = (count / maximum) * PLOT_HEIGHT;
        return `<rect class="bar" x="${LEFT + index * slot}" y="${TOP + PLOT_HEIGHT - height}" width="${slot}" height="${height}"/>`;
    });
    const labels = bounds.map((bound, index) =>
        writeLabel(LEFT + index * slot, TOP + PLOT_HEIGHT + 15, bound),
    );
    return wrap(
        'Histogramme',
        TOP + PLOT_HEIGHT + TEXT_LINE + 4,
        renderScale(maximum, 1, WIDTH, option !== 'blank') +
            bars.join('') +
            renderAxes() +
            labels.join(''),
    );
}

/**
 * Dessine un diagramme circulaire, avec ses pourcentages en légende.
 *
 * @param {string} text Par exemple « pie: Bus 40 ; À pied 60 », pour un total de 100.
 * @return {string} HTML.
 */
export function renderPie(text) {
    const items = readItems(readParts(text).list);
    let start = 0;
    /**
     * Place un pourcentage sur le cercle, à partir du haut.
     *
     * @param {number} percent Pourcentage.
     * @return {string} Coordonnées.
     */
    const getPoint = (percent) => {
        const angle = (percent / 100) * 2 * Math.PI - Math.PI / 2;
        const [left, top] = [Math.cos(angle), Math.sin(angle)].map((value) =>
            (PIE_CENTER + RADIUS * value).toFixed(1),
        );
        return `${left} ${top}`;
    };
    const slices = items.map(({ name, value, isHidden }, index) => {
        const path = `M${PIE_CENTER} ${PIE_CENTER}L${getPoint(start)}A${RADIUS} ${RADIUS} 0 ${value > 50 ? 1 : 0} 1 ${getPoint(start + value)}Z`;
        start += value;
        const top = PIE_CENTER + (index - (items.length - 1) / 2) * 28;
        return `<path class="slice s${index}" d="${path}"/>
            <rect class="slice s${index}" x="152" y="${top - 8}" width="16" height="16" rx="4"/>
            ${writeLabel(176, top + 4, `${name} : ${isHidden ? '?' : formatDecimal(value)} %`, 'start')}`;
    });
    return wrap('Diagramme circulaire', 2 * PIE_CENTER, slices.join(''));
}

/**
 * Dessine une ou plusieurs boites à moustaches au-dessus d'un axe gradué.
 *
 * @param {string} text Par exemple « box: 2 ; 5 ; 8 ; 11 ; 16 | x: 0..20 » : minimum, premier
 *     quartile, médiane, troisième quartile et maximum. Deux boites sont séparées par « & ».
 * @return {string} HTML.
 */
export function renderBoxes(text) {
    const { list, options } = readParts(text);
    const [start, end] = options.x.split('..').map(Number);
    const toX = (value) =>
        Number((14 + ((value - start) / (end - start)) * (WIDTH - 28)).toFixed(1));
    const boxes = list.split('&').map(readValues);
    const bottom = TOP + boxes.length * (BOX_HEIGHT + BOX_GAP);
    const ticks = Array.from({ length: end - start + 1 }, (empty, index) => {
        const isLabelled = index % 2 === 0;
        const line = `<path class="grid" d="M${toX(start + index)} ${TOP - 6}V${bottom}"/>`;
        return (
            line + (isLabelled ? writeLabel(toX(start + index), bottom + 15, start + index) : '')
        );
    });
    const drawings = boxes.map((values, index) => {
        const top = TOP + index * (BOX_HEIGHT + BOX_GAP);
        const middle = top + BOX_HEIGHT / 2;
        const [low, first, median, third, high] = values.map(toX);
        return `<rect class="bar" x="${first}" y="${top}" width="${third - first}" height="${BOX_HEIGHT}"/>
            <path class="mark" d="M${low} ${middle}H${first}M${third} ${middle}H${high}M${low} ${middle - 6}v12M${high} ${middle - 6}v12M${median} ${top}v${BOX_HEIGHT}"/>`;
    });
    const axis = `<path class="axis" d="M8 ${bottom}H${WIDTH - 8}"/>`;
    return wrap(
        'Diagramme en boite',
        bottom + TEXT_LINE + 4,
        ticks.join('') + axis + drawings.join(''),
    );
}

/**
 * Dessine une droite graduée et le point M.
 *
 * @param {string} text Par exemple « axis: -2..2 | parts: 4 | point: 3/4 » : `parts` donne le nombre
 *     de graduations par unité.
 * @return {string} HTML.
 */
export function renderAxis(text) {
    const { list, options } = readParts(text);
    const [start, end] = list.split('..').map(Number);
    const parts = Number(options.parts);
    const toX = (value) =>
        Number((14 + ((value - start) / (end - start)) * (WIDTH - 28)).toFixed(1));
    const ticks = Array.from({ length: (end - start) * parts + 1 }, (empty, index) => {
        const isUnit = index % parts === 0;
        const left = toX(start + index / parts);
        const size = isUnit ? 9 : 5;
        const label = isUnit ? writeLabel(left, 62, start + index / parts) : '';
        return `<path class="axis" d="M${left} ${40 - size}V${40 + size}"/>${label}`;
    });
    const point = toX(evaluateText(options.point));
    return wrap(
        'Droite graduée',
        70,
        `<path class="axis" d="M6 40H${WIDTH - 6}"/>${ticks.join('')}
            <circle cx="${point}" cy="40" r="5"/>${writeLabel(point, 22, 'M')}`,
    );
}
