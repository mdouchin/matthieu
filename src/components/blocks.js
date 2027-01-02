/**
 * @file Blocs d'une fiche ou de l'aide-mémoire : tableaux, figures, règles et textes.
 * @author Michaël Douchin
 * @date 2027-01-02
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';
import { renderFigure } from '../math/figure.js';
import { renderText } from '../math/rich-text.js';

/**
 * Affiche un tableau. La première ligne et la première colonne sont des titres.
 *
 * @param {string[][]} rows Lignes.
 * @return {string} HTML.
 */
function renderTable([header, ...rows]) {
    const headerCells = joinHtml(header, (cell) => `<th>${renderText(cell)}</th>`);
    const bodyRows = joinHtml(rows, ([title, ...cells]) => {
        const otherCells = joinHtml(cells, (cell) => `<td>${renderText(cell)}</td>`);
        return `<tr><th scope="row">${renderText(title)}</th>${otherCells}</tr>`;
    });
    return `
        <div class="scrollx">
            <table class="gt">
                <thead><tr>${headerCells}</tr></thead>
                <tbody>${bodyRows}</tbody>
            </table>
        </div>`;
}

/** HTML de chaque sorte de bloc, sauf les règles, réunies en liste. */
const BLOCK_RENDERERS = {
    table: ({ rows }) => renderTable(rows),
    figure: ({ text }) => renderFigure(text),
    title: ({ text }) => `<h3>${renderText(text)}</h3>`,
    text: ({ text }) => `<p>${renderText(text)}</p>`,
};

/**
 * Affiche des blocs, dans l'ordre. Les règles qui se suivent forment une liste.
 *
 * @param {Object[]} blocks Blocs.
 * @return {string} HTML.
 */
export function renderBlocks(blocks) {
    const parts = [];
    let rules = [];
    for (const block of [...blocks, null]) {
        if (block && block.type === 'rule') {
            rules.push(`<li>${renderText(block.text)}</li>`);
            continue;
        }
        if (rules.length) {
            parts.push(`<ul class="rules">${rules.join('')}</ul>`);
            rules = [];
        }
        if (block) {
            parts.push(BLOCK_RENDERERS[block.type](block));
        }
    }
    return parts.join('');
}
