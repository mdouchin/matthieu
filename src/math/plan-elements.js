/**
 * @file Éléments d’une figure de géométrie : polygones, flèches, angles, points et noms.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { evaluateText } from './evaluate.js';

/** Écart entre un point et son nom. */
const LABEL_GAP = 13;

/** Hauteur à ajouter pour centrer un texte. */
const TEXT_SHIFT = 5;

/** Décalage d'une étiquette, selon les points cardinaux. */
const DIRECTIONS = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], c: [0, 0] };

/** Taille d'une pointe de flèche, du carré d'un angle droit, et rayon d'un arc qui montre un angle. */
const HEAD_SIZE = 9;
const SQUARE_SIZE = 10;
const ARC_RADIUS = 24;

/** Début du nom d'un vecteur : on dessine une flèche au-dessus. */
const VECTOR_PREFIX = 'vec ';

/** Largeur d'une lettre, pour la flèche au-dessus d'un nom. */
const LETTER_WIDTH = 9;

/**
 * Lit un point.
 *
 * @param {string} text Coordonnées « 2,3 ».
 * @return {number[]} Abscisse et ordonnée.
 */
function readPoint(text) {
    return text.split(',').map((part) => evaluateText(part));
}

/**
 * Lit des points séparés par des espaces, et les place dans le dessin.
 *
 * @param {string} text Points.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {number[][]} Points du dessin.
 */
function placePoints(text, place) {
    return text.split(' ').map((point) => place(readPoint(point)));
}

/**
 * Avance depuis un point, dans la direction d'un autre.
 *
 * @param {number[]} start Départ.
 * @param {number[]} target Point visé.
 * @param {number} distance Longueur du pas.
 * @return {number[]} Point atteint.
 */
function moveTowards([left, top], [targetLeft, targetTop], distance) {
    const length = Math.hypot(targetLeft - left, targetTop - top) || 1;
    return [
        left + ((targetLeft - left) * distance) / length,
        top + ((targetTop - top) * distance) / length,
    ];
}

/**
 * Écrit un tracé qui passe par des points.
 *
 * @param {number[][]} points Points.
 * @return {string} Attribut `d`.
 */
function tracePath(points) {
    return `M${points.map((point) => point.map((value) => value.toFixed(1)).join(' ')).join('L')}`;
}

/**
 * Dessine une flèche : un trait, puis sa pointe.
 *
 * @param {number[][]} points Départ et arrivée.
 * @return {string} Attribut `d`.
 */
function traceArrow([start, end]) {
    const [back, side] = [moveTowards(end, start, HEAD_SIZE), HEAD_SIZE * 0.45];
    const [left, top] = [end[0] - back[0], end[1] - back[1]].map((value) => value / HEAD_SIZE);
    const head = [
        [back[0] - top * side, back[1] + left * side],
        end,
        [back[0] + top * side, back[1] - left * side],
    ];
    return tracePath([start, end]) + tracePath(head);
}

/**
 * Écrit un nom près d'un point. Une lettre minuscule est en italique.
 *
 * @param {string} text Point, côté, puis nom : « 2,3 ne A », ou « 1,1 n vec u » pour un vecteur.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} SVG.
 */
function drawLabel(text, place) {
    const [point, sides, ...words] = text.split(' ');
    const [left, top] = place(readPoint(point));
    const shift = (axis) =>
        [...sides].reduce((total, side) => total + DIRECTIONS[side][axis] * LABEL_GAP, 0);
    const fullName = words.join(' ');
    const isVector = fullName.startsWith(VECTOR_PREFIX);
    const name = (isVector ? fullName.slice(VECTOR_PREFIX.length) : fullName)
        .replace(/'/g, '′')
        .replace(/-/g, '−');
    const className = /^[a-zαθ]′?$/.test(name) ? 'class="unknown"' : '';
    const [middle, base] = [left + shift(0), top + shift(1) + TEXT_SHIFT];
    const half = (name.replace('′', '').length * LETTER_WIDTH) / 2; // un prime est étroit
    const arrow = isVector
        ? `<path class="over" d="M${middle - half} ${base - 15}h${2 * half}m-4-3l4 3l-4 3"/>`
        : '';
    return `<text x="${middle}" y="${base}" ${className} text-anchor="middle">${escapeHtml(name)}</text>${arrow}`;
}

/**
 * Montre un angle : un arc entre deux côtés, et sa mesure au milieu.
 *
 * @param {string} text Sommet, deux points sur les côtés, puis un nom facultatif.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} SVG.
 */
function drawAngle(text, place) {
    const words = text.split(' ');
    const [corner, ...sides] = placePoints(words.slice(0, 3).join(' '), place);
    const [start, end] = sides.map((side) => moveTowards(corner, side, ARC_RADIUS));
    const middle = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
    const cross =
        (start[0] - corner[0]) * (end[1] - corner[1]) -
        (start[1] - corner[1]) * (end[0] - corner[0]);
    const [nameLeft, nameTop] = moveTowards(corner, middle, ARC_RADIUS + LABEL_GAP);
    const name = words.slice(3).join(' ');
    const arc = `A${ARC_RADIUS} ${ARC_RADIUS} 0 0 ${cross > 0 ? 1 : 0} ${end.map((value) => value.toFixed(1)).join(' ')}`;
    return `<path class="arc" d="${tracePath([start])}${arc}"/>
        <text x="${nameLeft.toFixed(1)}" y="${(nameTop + TEXT_SHIFT).toFixed(1)}" ${/^[a-zαθ]$/.test(name) ? 'class="unknown"' : ''} text-anchor="middle">${escapeHtml(name)}</text>`;
}

/** Dessin de chaque élément, à partir de son texte. */
const ELEMENTS = {
    zone: (text, place) => `<polygon class="zone" points="${placePoints(text, place).join(' ')}"/>`,
    gap: (text, place) =>
        `<polygon class="missing" points="${placePoints(text, place).join(' ')}"/>`,
    shape: (text, place) =>
        `<polygon class="shape" points="${placePoints(text, place).join(' ')}"/>`,
    line: (text, place) =>
        `<polyline class="shape" points="${placePoints(text, place).join(' ')}"/>`,
    dash: (text, place) =>
        `<polyline class="missing" points="${placePoints(text, place).join(' ')}"/>`,
    arrow: (text, place) =>
        `<path class="arrow-line" d="${traceArrow(placePoints(text, place))}"/>`,
    force: (text, place) =>
        `<path class="arrow-line second" d="${traceArrow(placePoints(text, place))}"/>`,
    right: (text, place) => {
        const [corner, ...sides] = placePoints(text, place);
        const [first, second] = sides.map((side) => moveTowards(corner, side, SQUARE_SIZE));
        const opposite = [first[0] + second[0] - corner[0], first[1] + second[1] - corner[1]];
        return `<path class="corner" d="${tracePath([first, opposite, second])}"/>`;
    },
    angle: drawAngle,
    round: (text, place) => {
        const [center, radius] = text.split(' ');
        const [left, top] = place(readPoint(center));
        const [edge] = place([readPoint(center)[0] + evaluateText(radius), 0]);
        return `<circle class="shape" cx="${left}" cy="${top}" r="${(edge - left).toFixed(1)}"/>`;
    },
    point: (text, place) => {
        const [left, top] = place(readPoint(text.split(' ')[0]));
        return `<circle cx="${left}" cy="${top}" r="4"/>${drawLabel(text, place)}`;
    },
    label: drawLabel,
};

/**
 * Dessine les éléments d'une figure.
 *
 * @param {string[]} elements Éléments, comme « shape: 0,0 10,0 10,4 ».
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} SVG.
 */
export function drawElements(elements, place) {
    return elements
        .map((element) => {
            const [, name, content] = element.match(/^(\w+): (.+)$/) || [];
            if (!ELEMENTS[name]) {
                throw new Error(`figure : élément inconnu « ${element} »`);
            }
            return ELEMENTS[name](content.trim(), place);
        })
        .join('');
}
