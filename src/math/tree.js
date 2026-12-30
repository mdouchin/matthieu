/**
 * @file Arbres pondérés, décrits par une ligne de texte.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { escapeHtml, joinHtml } from '../core/text.js';

const TREE_PREFIX = 'tree:';

/** Largeur d'une épreuve, hauteur d'une branche finale et marges du dessin. */
const COLUMN = 92;
const ROW = 34;
const MARGIN = { left: 8, right: 30, top: 6 };

/** Place laissée autour du nom d'un événement. */
const NAME_GAP = 13;

/** Hauteur à ajouter pour centrer un texte. */
const TEXT_SHIFT = 5;

/** Une branche : nom, étoile facultative si elle est mise en avant, poids facultatif. */
const BRANCH_PATTERN = /^(~?)([A-Za-z]+)(\*?)(?: (\S+))?$/;

/**
 * @typedef {Object} Branch Branche d'un arbre.
 * @property {string} name Événement.
 * @property {boolean} isOpposite Vrai pour l'événement contraire, écrit avec une barre.
 * @property {boolean} isMarked Vrai si la branche est mise en avant.
 * @property {string} weight Probabilité, « ? » si elle est cherchée, vide si elle n'est pas écrite.
 * @property {Branch[]} branches Branches qui en partent.
 */

/**
 * Découpe un texte aux points-virgules, sans couper à l'intérieur des crochets.
 *
 * @param {string} text Texte.
 * @return {string[]} Morceaux.
 */
function splitBranches(text) {
    const parts = [''];
    let depth = 0;
    for (const character of text) {
        if (character === ';' && depth === 0) {
            parts.push('');
            continue;
        }
        depth += { '[': 1, ']': -1 }[character] || 0;
        parts[parts.length - 1] += character;
    }
    return parts.map((part) => part.trim());
}

/**
 * Lit des branches qui partent du même point.
 *
 * @param {string} text Par exemple « A 0,3 [B 0,8 ; ~B 0,2] ; ~A 0,7 ».
 * @return {Branch[]} Branches.
 */
export function readBranches(text) {
    return splitBranches(text).map((part) => {
        const start = part.indexOf('[');
        const own = start < 0 ? part : part.slice(0, start);
        const match = own.trim().match(BRANCH_PATTERN);
        if (!match || (start >= 0 && !part.endsWith(']'))) {
            throw new Error(`arbre : branche mal écrite « ${part} »`);
        }
        const [, bar, name, star, weight = ''] = match;
        return {
            name,
            isOpposite: bar !== '',
            isMarked: star !== '',
            weight: weight.replace(/[()]/g, ''),
            branches: start < 0 ? [] : readBranches(part.slice(start + 1, -1)),
        };
    });
}

/**
 * Place les branches : la hauteur d'un nœud est au milieu de ce qui en part.
 *
 * @param {Branch[]} branches Branches.
 * @param {number} depth Rang de l'épreuve.
 * @param {{count: number}} leaves Branches finales déjà placées.
 * @return {Object[]} Branches avec leur position `x`, `y`.
 */
function placeBranches(branches, depth, leaves) {
    return branches.map((branch) => {
        const children = placeBranches(branch.branches, depth + 1, leaves);
        const height = children.length
            ? (children[0].y + children[children.length - 1].y) / 2
            : MARGIN.top + ROW * (leaves.count++ + 0.5);
        return { ...branch, branches: children, x: MARGIN.left + COLUMN * (depth + 1), y: height };
    });
}

/**
 * Dessine le nom d'un événement, avec une barre s'il s'agit du contraire.
 *
 * @param {Object} branch Branche placée.
 * @return {string} SVG.
 */
function renderName({ name, isOpposite, x, y }) {
    const center = x + NAME_GAP;
    const width = 5 + 3 * (name.length - 1);
    const bar = isOpposite
        ? `<path class="bar" d="M${center - width} ${y - 8}H${center + width}"/>`
        : '';
    return `<text class="event" x="${center}" y="${y + TEXT_SHIFT}" text-anchor="middle">${escapeHtml(name)}</text>${bar}`;
}

/**
 * Dessine des branches, avec leur poids au milieu.
 *
 * @param {Object[]} branches Branches placées.
 * @param {{x: number, y: number}} origin Point de départ.
 * @return {string} SVG.
 */
function renderBranches(branches, origin) {
    return joinHtml(branches, (branch) => {
        const { x, y, weight, isMarked } = branch;
        const middle = { x: (origin.x + x) / 2 + 4, y: (origin.y + y) / 2 };
        const isAsked = weight === '?';
        const text = weight
            ? `<text class="weight ${isAsked ? 'asked' : ''}" x="${middle.x}" y="${middle.y + TEXT_SHIFT}" text-anchor="middle">${escapeHtml(weight)}</text>`
            : '';
        const start = { x: x + 2 * NAME_GAP, y };
        return `
            <path class="branch ${isMarked ? 'marked' : ''}" d="M${origin.x} ${origin.y}L${x} ${y}"/>
            ${text}${renderName(branch)}${renderBranches(branch.branches, start)}`;
    });
}

/**
 * Décrit un arbre pour un lecteur d'écran.
 *
 * @param {Branch[]} branches Branches.
 * @return {string} Texte.
 */
function describeBranches(branches) {
    return branches
        .map(({ name, isOpposite, weight, branches: next }) => {
            const own = `${isOpposite ? 'non ' : ''}${name}${weight ? ` ${weight}` : ''}`;
            return next.length ? `${own} (puis ${describeBranches(next)})` : own;
        })
        .join(', ');
}

/**
 * Mesure le nombre d'épreuves d'un arbre.
 *
 * @param {Branch[]} branches Branches.
 * @return {number} Nombre.
 */
function countLevels(branches) {
    return branches.length
        ? 1 + Math.max(...branches.map((branch) => countLevels(branch.branches)))
        : 0;
}

/**
 * Dessine un arbre pondéré.
 *
 * @param {string} text Description, par exemple « tree: A 0,3 [B* 0,8 ; ~B ?] ; ~A 0,7 ».
 * @return {string} HTML.
 */
export function renderTree(text) {
    const branches = readBranches(text.replace(TREE_PREFIX, '').trim());
    const leaves = { count: 0 };
    const placed = placeBranches(branches, 0, leaves);
    const origin = { x: MARGIN.left, y: (placed[0].y + placed[placed.length - 1].y) / 2 };
    const width = MARGIN.left + COLUMN * countLevels(branches) + MARGIN.right;
    const height = MARGIN.top * 2 + ROW * leaves.count;
    return `
        <svg class="figure tree" viewBox="0 0 ${width} ${height}" style="--w:${width * 1.15}px"
            role="img" aria-label="Arbre : ${escapeHtml(describeBranches(branches))}">${renderBranches(placed, origin)}</svg>`;
}
