/**
 * @file Bilan de départ d'un chapitre, dans le parcours.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderDiscreetLink } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { startCheck } from '../../learning/path-series.js';
import { getCheckResults, listChecks } from '../../learning/chapter-check.js';

/** Départ du chemin : <m-path-check chapter="derivation"></m-path-check>. */
class PathCheck extends Component {
    state = { isOpen: false };

    /**
     * Affiche le bilan à faire, ou ce qu'il a montré.
     *
     * @return {string} HTML.
     */
    render() {
        const chapter = this.getAttribute('chapter');
        const results = getCheckResults(chapter);
        if (!results) {
            const text = `${listChecks(chapter).length} questions sur ce qu’il faut déjà savoir`;
            return this.renderTitle('start', 'todo', '?', text);
        }
        const count = results.missing.length;
        if (!count) {
            return this.renderTitle('start', 'done', '✓', 'Tout est su');
        }
        const text = `${count} ${pluralize(count, 'notion')} à revoir`;
        const title = this.renderTitle('toggle', 'fragile', '!', text);
        return this.state.isOpen
            ? `<div class="pcard">${title}${this.renderMissing(results)}</div>`
            : title;
    }

    /**
     * Affiche la ligne du bilan.
     *
     * @param {string} action Méthode appelée au toucher.
     * @param {string} status État (voir STATUS).
     * @param {string} mark Signe de la pastille.
     * @param {string} text Résumé.
     * @return {string} HTML.
     */
    renderTitle(action, status, mark, text) {
        const expanded = action === 'toggle' ? `aria-expanded="${this.state.isOpen}"` : '';
        return `
            <button class="plesson" data-action="${action}" ${expanded}>
                <i class="pmark st-${status}">${mark}</i><span><b>Suis-je prêt ?</b><small>${text}</small></span>
            </button>`;
    }

    /**
     * Liste les notions à revoir, avec leur fiche s'il y en a une.
     *
     * @param {{missing: Object[]}} results Résultats du bilan.
     * @return {string} HTML.
     */
    renderMissing({ missing }) {
        const items = joinHtml(
            missing,
            ({ about, sheet }) =>
                `<li>${about}${sheet ? `<m-sheet-link sheet="${sheet}"></m-sheet-link>` : ''}</li>`,
        );
        return `<div class="psteps"><ul>${items}</ul>${renderDiscreetLink('Refaire ces questions', 'start')}</div>`;
    }

    /**
     * Montre ou cache les notions à revoir.
     *
     * @return {void}
     */
    toggle() {
        this.setState({ isOpen: !this.state.isOpen });
        this.find('.plesson').focus({ preventScroll: true });
    }

    /**
     * Démarre le bilan.
     *
     * @return {void}
     */
    start() {
        startInstead(WORK_KINDS.SERIES, () => startCheck(this.getAttribute('chapter')));
    }
}

defineComponent('m-path-check', PathCheck);
