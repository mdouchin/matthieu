/**
 * @file Cercle trigonométrique, dessiné en SVG.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { escapeHtml, joinHtml } from '../core/text.js';
import { evaluateText } from './evaluate.js';

const CIRCLE_PREFIX = 'circle:';

const RADIUS = 84;

/** Centre du dessin : il laisse la place des noms autour du cercle. */
const CENTER = { left: 138, top: 112 };

/** Longueur des axes au-delà du cercle. */
const AXIS_END = 22;

/** Écart entre le cercle et le nom d'un point. */
const LABEL_GAP = 9;

/** Hauteur à ajouter pour centrer un texte. */
const TEXT_SHIFT = 4;

/** Départ de la flèche qui montre un angle, et écart entre deux de ses tours. */
const TURN_RADIUS = 30;
const TURN_GAP = 11;

/** Angle entre deux points calculés sur un arc : assez petit pour une courbe lisse. */
const ARC_STEP = 0.08;

/**
 * @typedef {Object} CirclePoint Point du cercle.
 * @property {string} name Nom.
 * @property {number} angle Réel associé, en radians.
 */

/**
 * @typedef {Object} CircleFigure Cercle et ce qu'il montre.
 * @property {CirclePoint[]} points Points marqués.
 * @property {number} parts Nombre de parts égales marquées sur le cercle, 0 pour aucune.
 * @property {number} polygon Nombre de côtés du polygone régulier dessiné dans le cercle, 0 sans lui.
 * @property {number} turn Angle montré par une flèche au centre, 0 pour aucune.
 * @property {number[][]} zones Arcs colorés : [début, fin].
 * @property {string[]} x Abscisses où tracer une droite verticale.
 * @property {string[]} y Ordonnées où tracer une droite horizontale.
 * @property {boolean} hasDrops Vrai pour montrer le cosinus et le sinus de chaque point.
 */

/**
 * Lit un point : son nom, puis son angle. Sans nom, l'angle sert de nom.
 *
 * @param {string} text Par exemple « M 2π/3 », ou « 2π/3 ».
 * @return {CirclePoint} Point.
 */
function readPoint(text) {
    const words = text.trim().split(' ');
    return { name: words[0].replace(/-/g, '−'), angle: evaluateText(words[words.length - 1]) };
}

/**
 * Lit la description d'un cercle.
 *
 * @param {string} text Par exemple « circle: M 2π/3 ; N -π/4 | parts: 12 | zone: 0 ; π/3 ». Les
 *     options sont `parts`, `polygon`, `turn`, `zone`, `x`, `y` et `drop`.
 * @return {CircleFigure} Cercle.
 */
function readCircle(text) {
    const [points, ...options] = text.replace(CIRCLE_PREFIX, '').split('|');
    const figure = {
        points: points
            .split(';')
            .filter((point) => point.trim())
            .map(readPoint),
        parts: 0,
        polygon: 0,
        turn: 0,
        zones: [],
        x: [],
        y: [],
        hasDrops: false,
    };
    for (const option of options) {
        const [, name, value = ''] = option.trim().match(/^(\w+)(?:: (.+))?$/) || [];
        if (['parts', 'turn', 'polygon'].includes(name)) {
            figure[name] = evaluateText(value);
        } else if (['x', 'y'].includes(name)) {
            figure[name].push(value);
        } else if (name === 'zone') {
            figure.zones.push(value.split(';').map((bound) => evaluateText(bound)));
        } else if (name === 'drop') {
            figure.hasDrops = true;
        } else {
            throw new Error(`cercle : option inconnue « ${option} »`);
        }
    }
    return figure;
}

/**
 * Place un point, à une distance donnée du centre.
 *
 * @param {number} angle Angle en radians.
 * @param {number} [distance] Distance au centre.
 * @return {number[]} Position dans le dessin.
 */
function place(angle, distance = RADIUS) {
    return [
        Number((CENTER.left + distance * Math.cos(angle)).toFixed(1)),
        Number((CENTER.top - distance * Math.sin(angle)).toFixed(1)),
    ];
}

/**
 * Trace un arc, ou une spirale si la distance au centre change.
 *
 * @param {number} start Angle de départ.
 * @param {number} end Angle d'arrivée.
 * @param {function(number): number} getDistance Distance au centre, selon l'angle.
 * @return {string} Attribut `d`.
 */
function traceArc(start, end, getDistance) {
    const count = Math.ceil(Math.abs(end - start) / ARC_STEP) || 1;
    const points = Array.from({ length: count + 1 }, (empty, index) => {
        const angle = start + ((end - start) * index) / count;
        return place(angle, getDistance(angle)).join(' ');
    });
    return `M${points.join('L')}`;
}

/**
 * Dessine la flèche qui va de la demi-droite de départ jusqu'à un angle. Au-delà d'un tour, elle
 * s'écarte du centre.
 *
 * @param {number} turn Angle, négatif dans le sens des aiguilles d'une montre.
 * @return {string} SVG, vide si l'angle est nul.
 */
function renderTurn(turn) {
    if (!turn) {
        return '';
    }
    const getDistance = (angle) => TURN_RADIUS + (TURN_GAP * Math.abs(angle)) / (2 * Math.PI);
    const distance = getDistance(turn);
    const back = turn - (Math.sign(turn) * 8) / distance;
    const head = [place(back, distance - 5), place(turn, distance), place(back, distance + 5)];
    return `<path class="turn" d="${traceArc(0, turn, getDistance)}M${head.map((point) => point.join(' ')).join('L')}"/>`;
}

/**
 * Dessine le cosinus et le sinus d'un point : un trait épais sur chaque axe, et les pointillés qui
 * y mènent.
 *
 * @param {CirclePoint} point Point.
 * @return {string} SVG.
 */
function renderDrop({ angle }) {
    const [left, top] = place(angle);
    return `
        <path class="drop" d="M${CENTER.left} ${top}H${left}V${CENTER.top}"/>
        <path class="cosine" d="M${CENTER.left} ${CENTER.top}H${left}"/>
        <path class="sine" d="M${CENTER.left} ${CENTER.top}V${top}"/>`;
}

/**
 * Écrit un nom dans le dessin.
 *
 * @param {number} left Abscisse.
 * @param {number} top Ordonnée.
 * @param {string} name Nom.
 * @param {string} [anchor] Alignement : start, middle ou end.
 * @return {string} SVG.
 */
function writeLabel(left, top, name, anchor = 'middle') {
    return `<text x="${left}" y="${top}" text-anchor="${anchor}">${escapeHtml(name)}</text>`;
}

/**
 * Dessine un point du cercle et son nom, à l'extérieur. Sur un axe, le nom s'écarte du trait.
 *
 * @param {CirclePoint} point Point.
 * @return {string} SVG.
 */
function renderPoint({ name, angle }) {
    const [left, top] = place(angle);
    const [labelLeft, labelTop] = place(angle, RADIUS + LABEL_GAP);
    const [cosine, sine] = [Math.cos(angle), Math.sin(angle)];
    const isOnAxis = Math.abs(cosine * sine) < 0.01;
    const side = isOnAxis ? 0.01 : 0.3;
    const anchor = cosine < -side ? 'end' : 'start';
    const isCentered = !isOnAxis && Math.abs(cosine) < side;
    const shiftLeft = isOnAxis && Math.abs(cosine) < side ? LABEL_GAP - 3 : 0;
    const shiftTop = isOnAxis && Math.abs(sine) < side ? -LABEL_GAP : 0;
    return `<circle cx="${left}" cy="${top}" r="4.5"/>${writeLabel(
        labelLeft + shiftLeft,
        labelTop + shiftTop + TEXT_SHIFT - 2 * sine,
        name,
        isCentered ? 'middle' : anchor,
    )}`;
}

/**
 * Dessine les axes, le cercle et les points O, I et J.
 *
 * @return {string} SVG.
 */
function renderFrame() {
    const { left, top } = CENTER;
    const length = RADIUS + AXIS_END;
    const axes = `M${left - length} ${top}h${2 * length}M${left} ${top + length}v${-2 * length}`;
    const arrows = `M${left + length - 6} ${top - 4}l6 4l-6 4M${left - 4} ${top - length + 6}l4-6l4 6`;
    return `<path class="axis" d="${axes}${arrows}"/>
        <circle class="round" cx="${left}" cy="${top}" r="${RADIUS}"/>
        ${writeLabel(left - 8, top + 14, 'O')}${writeLabel(left + RADIUS + 8, top + 14, 'I')}
        ${writeLabel(left - 9, top - RADIUS - 6, 'J')}`;
}

/**
 * Mesure la moitié d'une droite, qui s'arrête au bord du cercle pour ne pas barrer les noms.
 *
 * @param {string} value Cosinus ou sinus de ses points.
 * @return {number} Longueur.
 */
function getHalfChord(value) {
    return Number((RADIUS * Math.sqrt(1 - evaluateText(value) ** 2)).toFixed(1));
}

/**
 * Dessine les droites de points de même cosinus, ou de même sinus, avec leur valeur sur l'axe.
 *
 * @param {CircleFigure} figure Cercle.
 * @return {string} SVG.
 */
function renderLines({ x, y }) {
    const { left, top } = CENTER;
    const write = (value) => value.replace(/-/g, '−').replace(/[()]/g, '');
    const vertical = joinHtml(x, (value) => {
        const position = Number((left + evaluateText(value) * RADIUS).toFixed(1));
        const half = getHalfChord(value);
        return `<path class="level" d="M${position} ${top - half}v${2 * half}"/>
            ${writeLabel(position + 4, top + 14, write(value), 'start')}`;
    });
    const horizontal = joinHtml(y, (value) => {
        const position = Number((top - evaluateText(value) * RADIUS).toFixed(1));
        const half = getHalfChord(value);
        return `<path class="level" d="M${left - half} ${position}h${2 * half}"/>
            ${writeLabel(left - 5, position - 5, write(value), 'end')}`;
    });
    return vertical + horizontal;
}

/**
 * Dessine un cercle trigonométrique.
 *
 * @param {string} text Description (voir readCircle).
 * @return {string} HTML.
 */
export function renderCircle(text) {
    const figure = readCircle(text);
    const { points, parts, polygon, turn, zones, hasDrops } = figure;
    const corners = Array.from({ length: polygon }, (empty, index) =>
        place((2 * Math.PI * index) / polygon).join(),
    );
    const marks = Array.from({ length: parts }, (empty, index) => {
        const angle = (2 * Math.PI * index) / parts;
        return `M${place(angle, RADIUS - 4).join(' ')}L${place(angle, RADIUS + 4).join(' ')}`;
    });
    const arcs = zones.map(
        ([start, end]) => `<path class="arc" d="${traceArc(start, end, () => RADIUS)}"/>`,
    );
    const names = points.map(({ name }) => name).join(', ');
    return `
        <svg class="figure trig" viewBox="0 0 ${2 * CENTER.left} ${2 * CENTER.top}" style="--w:${2 * CENTER.left}px"
            role="img" aria-label="Cercle trigonométrique${names ? ` : ${escapeHtml(names)}` : ''}">
            ${renderFrame()}<path class="axis" d="${marks.join('')}"/>
            ${polygon ? `<polygon class="sides" points="${corners.join(' ')}"/>` : ''}
            ${renderLines(figure)}${arcs.join('')}${renderTurn(turn)}
            ${hasDrops ? joinHtml(points, renderDrop) : ''}${joinHtml(points, renderPoint)}
        </svg>`;
}
