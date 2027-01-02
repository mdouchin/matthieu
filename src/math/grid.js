/**
 * @file Tableaux croisés : effectifs ou probabilités de deux événements.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';
import { renderText } from './rich-text.js';

const GRID_PREFIX = 'grid:';

/** Nombre négatif seul dans une case. */
const NEGATIVE_PATTERN = /^-(?=[\d,]+$)/;

/**
 * Affiche un tableau croisé. Une case « ? » est mise en avant.
 *
 * @param {string} text Description, par exemple
 *     « grid: ; $B$ ; Total | $A$ ; 12 ; 30 | Total ; 32 ; 100 ».
 * @return {string} HTML.
 */
export function renderGrid(text) {
    const [header, ...rows] = text
        .replace(GRID_PREFIX, '')
        .split('|')
        .map((row) => row.split(';').map((cell) => cell.trim().replace(NEGATIVE_PATTERN, '−')));
    if (rows.some((row) => row.length !== header.length)) {
        throw new Error(`tableau croisé : lignes de longueurs différentes « ${text} »`);
    }
    const headers = joinHtml(header, (cell) =>
        cell ? `<th scope="col">${renderText(cell)}</th>` : '<td></td>',
    );
    const lines = joinHtml(rows, ([title, ...cells]) => {
        const values = joinHtml(
            cells,
            (cell) => `<td ${cell === '?' ? 'class="asked"' : ''}>${renderText(cell)}</td>`,
        );
        return `<tr><th scope="row">${renderText(title)}</th>${values}</tr>`;
    });
    return `
        <div class="scrollx">
            <table class="crossed"><thead><tr>${headers}</tr></thead><tbody>${lines}</tbody></table>
        </div>`;
}
