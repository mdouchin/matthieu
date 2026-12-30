/**
 * @file Bilan de départ d'un chapitre, dans le parcours.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton, renderDiscreetLink } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { joinHtml } from '../../core/text.js';
import { startCheck } from '../../learning/path-series.js';
import { getCheckResults, listChecks } from '../../learning/path.js';

/** Bilan à faire, ou ce qu'il a montré : <m-path-check chapter="derivation"></m-path-check>. */
class PathCheck extends Component {
    /**
     * Affiche l'invitation ou les notions à revoir.
     *
     * @return {string} HTML.
     */
    render() {
        const chapter = this.getAttribute('chapter');
        const results = getCheckResults(chapter);
        if (!results) {
            const count = listChecks(chapter).length;
            return `
                <section class="note">
                    <b>Avant de commencer</b>
                    <p>${count} questions sur ce qu’il faut déjà savoir. Rien n’est noté.</p>
                    ${renderButton('Faire le bilan de départ', 'start')}
                </section>`;
        }
        if (!results.missing.length) {
            return `<p class="small ok-line">✓ Bilan de départ : tout est su.</p>`;
        }
        const items = joinHtml(
            results.missing,
            ({ about, sheet }) =>
                `<li>${about}${sheet ? `<m-sheet-link sheet="${sheet}"></m-sheet-link>` : ''}</li>`,
        );
        return `
            <section class="note">
                <b>À revoir avant ce chapitre</b>
                <ul>${items}</ul>
                ${renderDiscreetLink('Refaire le bilan', 'start')}
            </section>`;
    }

    /**
     * Démarre le bilan.
     *
     * @return {void}
     */
    start() {
        startCheck(this.getAttribute('chapter'));
    }
}

defineComponent('m-path-check', PathCheck);
