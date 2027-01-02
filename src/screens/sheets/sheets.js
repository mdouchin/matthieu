/**
 * @file Menu des fiches de cours, avec recherche et filtre par niveau.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { listSheetPanels } from './sheet-menu.js';
import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVELS } from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { escapeHtml, pluralize } from '../../core/text.js';

/** Menu des fiches de cours, avec recherche et filtre par niveau. */
class SheetsScreen extends Component {
    /**
     * Retient d'où l'on vient. Depuis un parcours, seules les fiches de ce chapitre sont dépliées.
     *
     * @return {void}
     */
    onMount() {
        this.chapter = store.get('route').options.chapter;
        if (this.chapter) {
            store.set('sheetBrowser', { level: '', query: '' });
            store.patch('openPanels', listSheetPanels(this.chapter));
        }
    }

    /**
     * Affiche la recherche et le menu.
     *
     * @return {string} HTML.
     */
    render() {
        const readCount = SHEETS.filter((sheet) => store.get('readSheets')[sheet.id]).length;
        const readText = `${readCount} ${pluralize(readCount, 'fiche lue', 'fiches lues')} sur ${SHEETS.length}`;
        return `
            <button class="back" data-action="goBack">‹ ${this.chapter ? 'Parcours' : 'Chapitres'}</button>
            <input class="inp" type="search" data-on-input="search" autocomplete="off"
                placeholder="Chercher : racine, sommet, signe…" aria-label="Chercher une fiche"
                value="${escapeHtml(store.get('sheetBrowser').query)}">
            <m-level-filter></m-level-filter>
            <p class="small mut">${readCount ? readText : 'Touchez une fiche pour la lire.'}</p>
            <m-sheet-menu></m-sheet-menu>
            <m-random-sheet></m-random-sheet>`;
    }

    /**
     * Revient au parcours du chapitre, ou à l'accueil.
     *
     * @return {void}
     */
    goBack() {
        navigate(this.chapter ? 'path' : 'home');
    }

    /**
     * Installe le filtre par niveau.
     *
     * @return {void}
     */
    afterRender() {
        const counts = { '': SHEETS.length };
        for (const level of LEVELS) {
            counts[level] = SHEETS.filter((sheet) => sheet.level === level).length;
        }
        this.find('m-level-filter').setProps({
            level: store.get('sheetBrowser').level,
            counts,
            onSelect: (level) => store.patch('sheetBrowser', { level }),
        });
    }

    /**
     * Cherche une fiche.
     *
     * @param {HTMLInputElement} field Champ de recherche.
     * @return {void}
     */
    search(field) {
        store.patch('sheetBrowser', { query: field.value });
    }
}

defineComponent('m-sheets-screen', SheetsScreen);
