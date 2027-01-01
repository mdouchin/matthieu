/**
 * @file Plan : figure géométrique cotée, dessinée en SVG.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { evaluateText } from './evaluate.js';

const PLAN_PREFIX = 'plan:';

/** Place maximale du dessin, sans les noms qui l'entourent. */
const MAX_SIZE = { width: 250, height: 170 };

const MARGIN = 26;

/** Écart entre un point et son nom. */
const LABEL_GAP = 13;

/** Hauteur à ajouter pour centrer un texte. */
const TEXT_SHIFT = 5;

/** Décalage d'une étiquette, selon les points cardinaux. */
const DIRECTIONS = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], c: [0, 0] };

/**
 * Lit un point.
 *
 * @param {string} text Coordonnées « 2,3 », comptées depuis le coin en haut à gauche.
 * @return {number[]} Abscisse et ordonnée.
 */
function readPoint(text) {
    return text.split(',').map((part) => evaluateText(part));
}

/**
 * Trace une ligne brisée.
 *
 * @param {string} text Points séparés par des espaces.
 * @param {function(number[]): number[]} place Conversion vers le dessin.
 * @return {string} Attribut `points`.
 */
function listPoints(text, place) {
    return text
        .split(' ')
        .map((point) => place(readPoint(point)).join())
        .join(' ');
}

/** Dessin de chaque élément d'un plan. */
const ELEMENTS = {
    zone: (text, place) => `<polygon class="zone" points="${listPoints(text, place)}"/>`,
    shape: (text, place) => `<polygon class="shape" points="${listPoints(text, place)}"/>`,
    line: (text, place) => `<polyline class="shape" points="${listPoints(text, place)}"/>`,
    label: (text, place) => {
        const [point, sides, ...words] = text.split(' ');
        const [left, top] = place(readPoint(point));
        const shift = (axis) =>
            [...sides].reduce((total, side) => total + DIRECTIONS[side][axis] * LABEL_GAP, 0);
        const label = words.join(' ');
        const className = /^[a-z]$/.test(label) ? 'class="unknown"' : '';
        return `<text x="${left + shift(0)}" y="${top + shift(1) + TEXT_SHIFT}" ${className} text-anchor="middle">${escapeHtml(label)}</text>`;
    },
};

/**
 * Dessine un plan.
 *
 * @param {string} text Description, par exemple
 *     « plan: 10 4 | shape: 0,0 10,0 10,4 0,4 | zone: 0,0 1,0 1,1 0,1 | label: 0,0 nw A ».
 * @return {string} HTML.
 */
export function renderPlan(text) {
    const [size, ...elements] = text.replace(PLAN_PREFIX, '').trim().split(' | ');
    const [width, height] = size.split(' ').map((part) => evaluateText(part));
    const scale = Math.min(MAX_SIZE.width / width, MAX_SIZE.height / height);
    const place = (point) => point.map((value) => Number((MARGIN + value * scale).toFixed(1)));
    const drawings = elements.map((element) => {
        const [, name, content] = element.match(/^(\w+): (.+)$/) || [];
        if (!ELEMENTS[name]) {
            throw new Error(`plan : élément inconnu « ${element} »`);
        }
        return ELEMENTS[name](content.trim(), place);
    });
    const [fullWidth, fullHeight] = [width, height].map((value) =>
        Math.round(value * scale + 2 * MARGIN),
    );
    return `
        <svg class="figure plan" viewBox="0 0 ${fullWidth} ${fullHeight}" style="--w:${fullWidth}px"
            role="img" aria-label="Figure de l’énoncé">${drawings.join('')}</svg>`;
}
