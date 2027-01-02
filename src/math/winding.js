/**
 * @file Droite des réels que l'on enroule autour du cercle trigonométrique, dessinée en SVG.
 * @author Michaël Douchin
 * @date 2027-01-02
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { evaluateText } from './evaluate.js';

/** Morceau de droite dessiné. */
const LINE = { min: -1.3, max: 3.3 };

/** Place du dessin, en rayons du cercle : la même à chaque étape, pour les comparer. */
const BOX = { left: -1.95, right: 1.7, top: 3.4, bottom: -1.5 };

/** Nombre de pixels pour un rayon. */
const SCALE = 38;

/** Écart entre la droite et un nombre, demi-longueur d'une graduation, et pas du tracé, en rayons. */
const LABEL_GAP = 0.36;
const TICK_SIZE = 0.1;
const STEP = 0.1;

/** Hauteur à ajouter pour centrer un texte. */
const TEXT_SHIFT = 5;

/**
 * Trouve la place d'un réel quand la droite est enroulée jusqu'à une certaine longueur, des deux
 * côtés du point I. Le reste est encore droit, et touche le cercle.
 *
 * @param {number} real Réel.
 * @param {number} wound Longueur enroulée.
 * @param {number} [gap] Distance à la droite, vers l'extérieur.
 * @return {number[]} Point, dans le repère du cercle.
 */
export function placeReal(real, wound, gap = 0) {
    const angle = Math.max(-wound, Math.min(wound, real));
    const rest = real - angle;
    return [
        (1 + gap) * Math.cos(angle) - rest * Math.sin(angle),
        (1 + gap) * Math.sin(angle) + rest * Math.cos(angle),
    ];
}

/**
 * Convertit un point vers le dessin.
 *
 * @param {number[]} point Point, dans le repère du cercle.
 * @return {string[]} Abscisse et ordonnée, en pixels.
 */
function toPixels([left, top]) {
    return [(left - BOX.left) * SCALE, (BOX.top - top) * SCALE].map((value) => value.toFixed(1));
}

/**
 * Trace un morceau de la droite.
 *
 * @param {number} end Dernier réel, à partir de 0.
 * @param {number} wound Longueur enroulée.
 * @param {string} color Classe de couleur.
 * @return {string} SVG.
 */
function renderPart(end, wound, color) {
    const count = Math.ceil(Math.abs(end) / STEP);
    const points = Array.from({ length: count + 1 }, (empty, index) =>
        toPixels(placeReal((end * index) / count, wound)).join(' '),
    );
    return `<path class="curve ${color}" d="M${points.join('L')}"/>`;
}

/**
 * Écrit un nom à l'extérieur de la droite.
 *
 * @param {number} real Réel.
 * @param {number} wound Longueur enroulée.
 * @param {string} name Nom.
 * @return {string} SVG.
 */
function writeName(real, wound, name) {
    const [left, top] = toPixels(placeReal(real, wound, LABEL_GAP));
    return `<text x="${left}" y="${Number(top) + TEXT_SHIFT}" text-anchor="middle">${escapeHtml(name)}</text>`;
}

/**
 * Dessine la droite des réels, enroulée en partie autour du cercle.
 *
 * @param {string} text Longueur enroulée, puis un réel à suivre et son nom : « wind: 1,5 | point: 2 M ».
 * @return {string} HTML.
 */
export function renderWinding(text) {
    const [length, point = ''] = text.replace('wind:', '').split(' | ');
    const wound = evaluateText(length.trim());
    const [followed, name] = point.replace('point:', '').trim().split(' ');
    const marks = [-1, 0, 1, 2, 3].map((real) => {
        const inside = toPixels(placeReal(real, wound, -TICK_SIZE));
        const outside = toPixels(placeReal(real, wound, TICK_SIZE));
        const label = String(real) === followed ? name : String(real).replace('-', '−');
        return `<path class="axis" d="M${inside.join(' ')}L${outside.join(' ')}"/>${writeName(real, wound, label)}`;
    });
    const [left, top] = toPixels([0, 0]);
    const [dotLeft, dotTop] = toPixels(placeReal(Number(followed), wound));
    const dot = followed ? `<circle cx="${dotLeft}" cy="${dotTop}" r="5"/>` : '';
    const [startLeft, startTop] = toPixels([1 - LABEL_GAP, 0]);
    const width = Math.round((BOX.right - BOX.left) * SCALE);
    const height = Math.round((BOX.top - BOX.bottom) * SCALE);
    return `
        <svg class="figure arcs" viewBox="0 0 ${width} ${height}" style="--w:${width}px" role="img"
            aria-label="Droite des réels, enroulée autour du cercle sur une longueur ${escapeHtml(length.trim())}">
            <path class="axis" d="M${left} ${Number(top) - SCALE}a${SCALE} ${SCALE} 0 1 0 0.1 0Z"/>
            ${renderPart(LINE.min, wound, 'c0')}${renderPart(LINE.max, wound, 'c1')}
            ${marks.join('')}${dot}
            <text x="${startLeft}" y="${Number(startTop) + TEXT_SHIFT}" text-anchor="middle">I</text>
        </svg>`;
}
