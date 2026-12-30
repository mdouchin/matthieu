/**
 * @file Tuiles des fiches trouvées, par chapitre.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { getSheetExercises, sheetContains, SHEETS } from '../../content/sheets.js';
import { CHAPTERS } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { isAcquired } from '../../learning/progress.js';
import { renderText } from '../../math/display.js';
import { isFigure, renderFigure } from '../../math/figure.js';

/**
 * Affiche l'aperçu d'une fiche : une figure ou une formule.
 *
 * @param {string} preview Aperçu.
 * @return {string} HTML.
 */
function renderPreview(preview) {
    return isFigure(preview) ? renderFigure(preview) : renderText(preview);
}

/** Tuiles des fiches trouvées, par chapitre. */
class SheetMenu extends Component {
    static slices = ['sheetBrowser'];

    /**
     * Affiche les fiches qui correspondent à la recherche.
     *
     * @return {string} HTML.
     */
    render() {
        const { level, query } = store.get('sheetBrowser');
        const found = SHEETS.filter(
            (sheet) => (!level || sheet.level === level) && sheetContains(sheet, query),
        );
        if (!found.length) {
            return '<p>Aucune fiche ne correspond à cette recherche.</p>';
        }
        const chapters = joinHtml(CHAPTERS, ({ id, name }) => {
            const sheets = found.filter((sheet) => sheet.chapter === id);
            const tiles = joinHtml(sheets, (sheet) => this.renderTile(sheet));
            return sheets.length ? `<h2>${name}</h2><div class="tilesf">${tiles}</div>` : '';
        });
        return chapters + (query ? '' : this.renderComingChapters());
    }

    /**
     * Annonce les chapitres qui ne sont pas encore écrits.
     *
     * @return {string} HTML.
     */
    renderComingChapters() {
        const names = CHAPTERS.filter(({ isReady }) => !isReady).map(({ name }) => name);
        return names.length ? `<h2>À venir</h2><p class="small mut">${names.join(' · ')}</p>` : '';
    }

    /**
     * Affiche la tuile d'une fiche, avec la part d'exercices acquis.
     *
     * @param {import('../../content/sheets.js').Sheet} sheet Fiche.
     * @return {string} HTML.
     */
    renderTile(sheet) {
        const exercises = getSheetExercises(sheet);
        const acquiredCount = exercises.filter(isAcquired).length;
        const percent = exercises.length ? Math.round((acquiredCount / exercises.length) * 100) : 0;
        const isRead = store.get('readSheets')[sheet.id];
        return `
            <button class="tilef" data-action="open" data-sheet="${sheet.id}">
                <span class="top">
                    <m-level-badge level="${sheet.level}"></m-level-badge>
                    ${isRead ? '<span class="seen">lue ✓</span>' : ''}
                </span>
                <span class="vig">${renderPreview(sheet.preview)}</span>
                <span class="tt">${sheet.title}</span>
                <span class="lb" role="img" aria-label="${percent} % des exercices acquis">
                    <i style="width:${percent}%"></i>
                </span>
            </button>`;
    }

    /**
     * Ouvre une fiche.
     *
     * @param {HTMLElement} button Tuile touchée.
     * @return {void}
     */
    open(button) {
        navigate('sheet', { id: button.dataset.sheet });
    }
}

defineComponent('m-sheet-menu', SheetMenu);
