/**
 * @file Points lancés au hasard dans un carré, pour estimer une aire (méthode de Monte-Carlo).
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { createRandom } from '../core/random.js';

const DARTS_PREFIX = 'darts:';

/** Côté du carré et marge, en unités du dessin. */
const SIDE = 200;
const MARGIN = 22;

/** Graine des tirages : le dessin est toujours le même, et le texte de la fiche peut le décrire. */
const SEED = 1;

/** Points calculés le long de la courbe. */
const STEP_COUNT = 40;

/** Zones dont on estime l'aire : hauteur de la courbe qui les borde, pour x entre 0 et 1. */
const ZONES = {
    circle: { name: 'un quart de disque', getHeight: (left) => Math.sqrt(1 - left ** 2) },
    parabola: { name: 'la parabole', getHeight: (left) => left ** 2 },
};

/**
 * Lance les points d'un dessin.
 *
 * @param {string} text « darts: circle 200 » ou « darts: parabola 200 » : zone, puis nombre de points.
 * @return {{zone: {name: string, getHeight: function(number): number}, points: number[][],
 *     hits: number[][]}} Zone, points lancés, et ceux qui sont tombés dedans.
 */
export function throwDarts(text) {
    const [name, count] = text.replace(DARTS_PREFIX, '').trim().split(' ');
    const zone = ZONES[name];
    if (!zone) {
        throw new Error(`points au hasard : zone inconnue « ${name} »`);
    }
    const random = createRandom(SEED);
    const points = Array.from({ length: Number(count) }, () => [random(), random()]);
    return { zone, points, hits: points.filter(([left, top]) => top <= zone.getHeight(left)) };
}

/**
 * Dessine les points lancés au hasard. Ceux de la zone sont en couleur.
 *
 * @param {string} text Description (voir throwDarts).
 * @return {string} HTML.
 */
export function renderDarts(text) {
    const { zone, points, hits } = throwDarts(text);
    const place = ([left, top]) => [
        (MARGIN + left * SIDE).toFixed(1),
        (MARGIN + (1 - top) * SIDE).toFixed(1),
    ];
    const border = Array.from({ length: STEP_COUNT + 1 }, (empty, index) => {
        const left = index / STEP_COUNT;
        return place([left, zone.getHeight(left)]).join(' ');
    });
    const dots = points.map((point) => {
        const [left, top] = place(point);
        return `<circle ${hits.includes(point) ? 'class="hit"' : ''} cx="${left}" cy="${top}" r="2.6"/>`;
    });
    const size = SIDE + 2 * MARGIN;
    const bottom = MARGIN + SIDE;
    return `
        <svg class="figure darts" viewBox="0 0 ${size} ${size}" style="--w:${size}px" role="img"
            aria-label="${points.length} points au hasard dans un carré, dont ${hits.length} sous ${zone.name}">
            <path class="wedge" d="M${border.join('L')}V${bottom}H${MARGIN}Z"/>
            <rect class="axis" x="${MARGIN}" y="${MARGIN}" width="${SIDE}" height="${SIDE}"/>
            <path class="curve c0" d="M${border.join('L')}"/>${dots.join('')}
            <text x="${MARGIN - 6}" y="${bottom + 14}" text-anchor="middle">0</text>
            <text x="${bottom}" y="${bottom + 16}" text-anchor="middle">1</text>
            <text x="${MARGIN - 7}" y="${MARGIN + 5}" text-anchor="end">1</text>
        </svg>`;
}
