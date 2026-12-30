/**
 * @file Lien vers une fiche de cours.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { getSheet } from '../content/sheets.js';
import { Component, defineComponent } from '../core/component.js';
import { navigate } from '../core/router.js';

/** Lien vers une fiche de cours : <m-sheet-link sheet="delta"></m-sheet-link>. */
class SheetLink extends Component {
    /**
     * Affiche le titre de la fiche.
     *
     * @return {string} HTML.
     */
    render() {
        const { title } = getSheet(this.getAttribute('sheet'));
        return `<button class="flink" data-action="open">Fiche : ${title}</button>`;
    }

    /**
     * Ouvre la fiche.
     *
     * @return {void}
     */
    open() {
        navigate('sheet', { id: this.getAttribute('sheet') });
    }
}

defineComponent('m-sheet-link', SheetLink);
