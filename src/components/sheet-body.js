/**
 * @file Contenu d’une fiche de cours.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderBlocks } from './blocks.js';
import { getSheet } from '../content/sheets.js';
import { Component, defineComponent } from '../core/component.js';
import { joinHtml } from '../core/text.js';
import { renderText } from '../math/rich-text.js';
import { splitExample } from '../math/example.js';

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
     * Affiche le titre, la raison d'être, l'idée, les blocs, les exemples et le piège.
     *
     * @return {string} HTML.
     */
    render() {
        const { level, title, reason, idea, blocks, examples, trap } = getSheet(
            this.getAttribute('sheet'),
        );
        const exampleList = joinHtml(
            examples,
            ([example, explanation]) => `
                <div class="exs"><b>${renderExample(example)}</b><span>${renderExample(explanation)}</span></div>`,
        );
        return `
            <div class="ft"><m-level-badge level="${level}"></m-level-badge></div>
            <h2 class="ftitle">${title}</h2>
            ${joinHtml(reason.split('\n').filter(Boolean), (text) => `<p>${renderText(text)}</p>`)}
            <p class="idea">${renderText(idea)}</p>
            ${renderBlocks(blocks)}
            <h3>Exemples</h3>
            ${exampleList}
            <div class="trap"><b>Attention :</b> ${renderText(trap)}</div>`;
    }
}

defineComponent('m-sheet-body', SheetBody);
