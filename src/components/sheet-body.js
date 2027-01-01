/**
 * @file Contenu d’une fiche de cours.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getSheet } from '../content/sheets.js';
import { Component, defineComponent } from '../core/component.js';
import { joinHtml } from '../core/text.js';
import { renderText } from '../math/display.js';
import { splitExample } from '../math/example.js';
import { renderFigure } from '../math/figure.js';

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
 * Affiche les blocs d'une fiche, dans l'ordre. Les règles qui se suivent forment une liste.
 *
 * @param {Object[]} blocks Blocs.
 * @return {string} HTML.
 */
function renderBlocks(blocks) {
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

/**
 * Affiche un exemple, avec une ligne par égalité.
 *
 * @param {string} text Exemple, ou son explication.
 * @return {string} HTML.
 */
function renderExample(text) {
    return splitExample(text).map(renderText).join('<br>');
}

/** Contenu d'une fiche de cours : <m-sheet-body sheet="delta"></m-sheet-body>. */
class SheetBody extends Component {
    /**
     * Affiche le titre, l'idée, les blocs, les exemples et le piège.
     *
     * @return {string} HTML.
     */
    render() {
        const { level, title, idea, blocks, examples, trap } = getSheet(this.getAttribute('sheet'));
        const exampleList = joinHtml(
            examples,
            ([example, explanation]) => `
                <div class="exs"><b>${renderExample(example)}</b><span>${renderExample(explanation)}</span></div>`,
        );
        return `
            <div class="ft"><m-level-badge level="${level}"></m-level-badge></div>
            <h2 class="ftitle">${title}</h2>
            <p class="idea">${renderText(idea)}</p>
            ${renderBlocks(blocks)}
            <h3>Exemples</h3>
            ${exampleList}
            <div class="trap"><b>Attention :</b> ${renderText(trap)}</div>`;
    }
}

defineComponent('m-sheet-body', SheetBody);
