/**
 * @file Angles et arcs de cercle, de mêmes longueurs ou non, dessinés en SVG.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { evaluateText } from './evaluate.js';

const ARCS_PREFIX = 'arcs:';

/** Place maximale du dessin, sans les noms qui l'entourent. */
const MAX_SIZE = { width: 216, height: 190 };

/** Place des noms, autour du dessin. */
const MARGIN = { side: 46, top: 26 };

/** Écart entre un trait et son nom, et hauteur à ajouter pour centrer un texte. */
const LABEL_GAP = 16;
const TEXT_SHIFT = 4;

/** Rayon du secteur qui montre un angle. */
const WEDGE_RADIUS = 34;

/** Angle entre deux points calculés sur un arc. */
const ARC_STEP = 0.05;

/** Nombre de valeurs que lit chaque élément, avant son nom. */
const VALUE_COUNTS = { round: 1, side: 2, ray: 2, arc: 3, angle: 1, mark: 1 };

/**
 * @typedef {Object} ArcElement Élément du dessin.
 * @property {string} kind round, side, ray, arc, angle ou mark.
 * @property {number[]} values Rayon, puis angles ; un angle seul pour `angle`.
 * @property {string} name Nom écrit à côté.
 */

/**
 * Lit la description d'un dessin.
 *
 * @param {string} text Par exemple « arcs: round 1 | ray 1 0 rayon 1 | arc 1 0 π arc ».
 * @return {ArcElement[]} Éléments.
 */
export function readArcs(text) {
    return text
        .replace(ARCS_PREFIX, '')
        .split(' | ')
        .map((element) => {
            const [kind, ...words] = element.trim().split(' ');
            const count = VALUE_COUNTS[kind];
            if (!count) {
                throw new Error(`arcs : élément inconnu « ${element} »`);
            }
            return {
                kind,
                values: words.slice(0, count).map((word) => evaluateText(word)),
                name: words.slice(count).join(' '),
            };
        });
}

/**
 * Calcule des points le long d'un arc, autour de l'origine.
 *
 * @param {number} radius Rayon.
 * @param {number} start Angle de départ.
 * @param {number} end Angle d'arrivée.
 * @return {number[][]} Points.
 */
function listArcPoints(radius, start, end) {
    const count = Math.ceil(Math.abs(end - start) / ARC_STEP) || 1;
    return Array.from({ length: count + 1 }, (empty, index) => {
        const angle = start + ((end - start) * index) / count;
        return [radius * Math.cos(angle), radius * Math.sin(angle)];
    });
}

/**
 * Liste les points par lesquels passe un élément.
 *
 * @param {ArcElement} element Élément.
 * @return {number[][]} Points, dans le repère du cercle.
 */
function listElementPoints({ kind, values }) {
    const [radius, start = 0, end] = values;
    if (kind === 'round') {
        return listArcPoints(radius, 0, 2 * Math.PI);
    }
    if (kind === 'arc') {
        return listArcPoints(radius, start, end);
    }
    return kind === 'angle' ? [[0, 0]] : [[0, 0], ...listArcPoints(radius, start, start)];
}

/**
 * Écrit un nom.
 *
 * @param {number} left Abscisse.
 * @param {number} top Ordonnée du milieu du texte.
 * @param {string} name Nom, vide pour n'écrire rien.
 * @param {string} [anchor] Alignement : start, middle ou end.
 * @return {string} SVG.
 */
function writeName(left, top, name, anchor = 'middle') {
    const place = `x="${left.toFixed(1)}" y="${(top + TEXT_SHIFT).toFixed(1)}"`;
    return name ? `<text ${place} text-anchor="${anchor}">${escapeHtml(name)}</text>` : '';
}

/**
 * Dessine le secteur qui montre un angle, à partir de la demi-droite de droite.
 *
 * @param {ArcElement} element Élément.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} SVG.
 */
function renderAngle({ values: [angle], name }, place) {
    const [left, top] = place([0, 0]);
    const [edge] = listArcPoints(WEDGE_RADIUS, angle, angle);
    const [shift] = listArcPoints(WEDGE_RADIUS + LABEL_GAP + 4, angle / 2, angle / 2);
    const end = `${(left + edge[0]).toFixed(1)} ${(top - edge[1]).toFixed(1)}`;
    const arc = `A${WEDGE_RADIUS} ${WEDGE_RADIUS} 0 ${angle > Math.PI ? 1 : 0} 0 ${end}`;
    return `<path class="wedge" d="M${left} ${top}h${WEDGE_RADIUS}${arc}Z"/>
        ${writeName(left + shift[0], top - shift[1], name)}`;
}

/**
 * Écrit le nom d'un arc à côté de son milieu, à l'extérieur.
 *
 * @param {ArcElement} element Élément.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} SVG.
 */
function writeArcName({ values: [radius, start, end], name }, place) {
    const angle = (start + end) / 2;
    const [left, top] = place(listArcPoints(radius, angle, angle)[0]);
    const [shift] = listArcPoints(LABEL_GAP, angle, angle);
    if (Math.abs(Math.cos(angle)) < 0.3) {
        return writeName(left + shift[0], top - shift[1], name);
    }
    const anchor = Math.cos(angle) > 0 ? 'start' : 'end';
    return writeName(left + shift[0] * 0.6, top - shift[1], name, anchor);
}

/**
 * Dessine un élément.
 *
 * @param {ArcElement} element Élément.
 * @param {number} rank Rang parmi les éléments de même sorte : les arcs alternent de couleur.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} SVG.
 */
function renderElement(element, rank, place) {
    const { kind, values, name } = element;
    const line = `M${listElementPoints(element)
        .map((point) => place(point).join(' '))
        .join('L')}`;
    if (kind === 'angle') {
        return renderAngle(element, place);
    }
    if (kind === 'arc') {
        return `<path class="curve ${rank % 2 ? 'c0' : 'c1'}" d="${line}"/>${writeArcName(element, place)}`;
    }
    if (kind === 'ray') {
        const [left, top] = place([values[0] / 2, 0]);
        return `<path class="curve c1" d="${line}"/>${writeName(left, top + LABEL_GAP, name)}`;
    }
    if (kind === 'mark') {
        const [left, top] = place([values[0], 0]);
        return `<path class="axis" d="M${left} ${top - 4}v8"/>${writeName(left, top + LABEL_GAP, name)}`;
    }
    return `<path class="axis" d="${line}"/>`;
}

/**
 * Dessine des arcs de cercle autour d'un même centre.
 *
 * @param {string} text Description (voir readArcs et data/README.md).
 * @return {string} HTML.
 */
export function renderArcs(text) {
    const elements = readArcs(text);
    const points = elements.flatMap(listElementPoints);
    const [lefts, tops] = [0, 1].map((axis) => points.map((point) => point[axis]));
    const [minLeft, maxTop] = [Math.min(...lefts), Math.max(...tops)];
    const size = [Math.max(...lefts) - minLeft, maxTop - Math.min(...tops)];
    const scale = Math.min(MAX_SIZE.width / size[0], MAX_SIZE.height / size[1]);
    const place = ([left, top]) => [
        Number((MARGIN.side + (left - minLeft) * scale).toFixed(1)),
        Number((MARGIN.top + (maxTop - top) * scale).toFixed(1)),
    ];
    const ranks = {};
    const drawings = elements.map((element) => {
        ranks[element.kind] = (ranks[element.kind] ?? -1) + 1;
        return renderElement(element, ranks[element.kind], place);
    });
    const width = Math.round(size[0] * scale + 2 * MARGIN.side);
    const height = Math.round(size[1] * scale + 2 * MARGIN.top);
    const [left, top] = place([0, 0]);
    const names = elements.map(({ name }) => name).filter(Boolean);
    return `
        <svg class="figure arcs" viewBox="0 0 ${width} ${height}" style="--w:${width}px" role="img"
            aria-label="Arcs de cercle : ${escapeHtml(names.join(', '))}">
            ${drawings.join('')}<circle cx="${left}" cy="${top}" r="3.5"/>
        </svg>`;
}
