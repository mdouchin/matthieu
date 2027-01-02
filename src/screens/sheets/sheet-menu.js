/**
 * @file Tuiles des fiches trouvées, par chapitre.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderRow } from '../../components/row.js';
import { findBasics, getSheetExercises, sheetContains, SHEETS } from '../../content/sheets.js';
import { CHAPTERS } from '../../content/chapters.js';
import { listBasicsPanels } from './basics.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { isAcquired } from '../../learning/progress.js';
import { renderText } from '../../math/rich-text.js';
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

/**
 * Nomme le volet d'un chapitre. Ceux de l'écran « Progrès » portent déjà le nom du chapitre.
 *
 * @param {string} chapter Chapitre.
 * @return {string} Nom.
 */
function getPanelName(chapter) {
    return `fiches:${chapter}`;
}

/**
 * Déplie un chapitre, et replie les autres.
 *
 * @param {string} openChapter Chapitre à déplier.
 * @return {Object<string, boolean>} Volets, à ajouter à la tranche `openPanels`.
 */
export function listSheetPanels(openChapter) {
    return Object.fromEntries(CHAPTERS.map(({ id }) => [getPanelName(id), id === openChapter]));
}

/** Fiches trouvées : un volet par chapitre. Une recherche les ouvre tous. */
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
        const basics = !level && findBasics(query).length ? this.renderBasicsRow() : '';
        if (!found.length && !basics) {
            return '<p>Aucune fiche ne correspond à cette recherche.</p>';
        }
        const chapters = joinHtml(CHAPTERS, ({ id, name }) => {
            const sheets = found.filter((sheet) => sheet.chapter === id);
            return sheets.length ? this.renderChapter(id, name, sheets, Boolean(query)) : '';
        });
        return basics + chapters + (query ? '' : this.renderComingChapters());
    }

    /**
     * Affiche la ligne qui mène à l'aide-mémoire.
     *
     * @return {string} HTML.
     */
    renderBasicsRow() {
        const details = 'Carrés, puissances, fractions, aires, pièges…';
        return renderRow('openBasics', 'À savoir avant de commencer', details, 'cours');
    }

    /**
     * Ouvre l'aide-mémoire. Après une recherche, seules les parties trouvées sont dépliées.
     *
     * @return {void}
     */
    openBasics() {
        const { query } = store.get('sheetBrowser');
        if (query) {
            store.patch('openPanels', listBasicsPanels(findBasics(query)));
        }
        navigate('basics');
    }

    /**
     * Affiche le volet d'un chapitre.
     *
     * @param {string} id Chapitre.
     * @param {string} name Nom.
     * @param {import('../../content/sheets.js').Sheet[]} sheets Fiches trouvées.
     * @param {boolean} isSearching Vrai pendant une recherche : le volet est ouvert.
     * @return {string} HTML.
     */
    renderChapter(id, name, sheets, isSearching) {
        const isOpen = isSearching || store.get('openPanels')[getPanelName(id)];
        const count = `${sheets.length} ${pluralize(sheets.length, 'fiche')}`;
        return `
            <details class="fold" ${isOpen ? 'open' : ''}>
                <summary class="meter" data-action="togglePanel" data-chapter="${id}">
                    <b>${name}</b><small>${count}</small>
                </summary>
                <div class="tilesf">${joinHtml(sheets, (sheet) => this.renderTile(sheet))}</div>
            </details>`;
    }

    /**
     * Retient si un volet est ouvert. Le navigateur l'ouvre ou le ferme lui-même, juste après.
     *
     * @param {HTMLElement} summary Titre du volet.
     * @return {void}
     */
    togglePanel(summary) {
        const isOpen = !summary.parentElement.open;
        store.patch('openPanels', { [getPanelName(summary.dataset.chapter)]: isOpen });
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
                <span class="vig"><span>${renderPreview(sheet.preview)}</span></span>
                <span class="tt">${sheet.title}</span>
                <span class="lb" role="img" aria-label="${percent} % des exercices retenus">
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
        navigate('sheet', { id: button.dataset.sheet, isFromMenu: true });
    }
}

defineComponent('m-sheet-menu', SheetMenu);
