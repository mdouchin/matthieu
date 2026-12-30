/**
 * @file Une fiche de cours.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { getSheet, getSheetExercises, SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { pluralize } from '../../core/text.js';
import { startSheetPractice } from '../../learning/free-series.js';
import { hasSeries, resumeSeries } from '../../learning/series.js';

/** Une fiche de cours. */
class SheetScreen extends Component {
    /**
     * Marque la fiche comme lue.
     *
     * @return {void}
     */
    onMount() {
        this.sheet = getSheet(store.get('route').options.id);
        store.patch('readSheets', { [this.sheet.id]: 1 });
    }

    /**
     * Affiche la fiche.
     *
     * @return {string} HTML.
     */
    render() {
        const exerciseCount = getSheetExercises(this.sheet).length;
        const practiceLabel = `M’entraîner · ${exerciseCount} ${pluralize(exerciseCount, 'exercice')}`;
        return `
            <button class="back" data-action="showAll">‹ Toutes les fiches</button>
            <m-sheet-body sheet="${this.sheet.id}"></m-sheet-body>
            ${exerciseCount ? renderButton(practiceLabel, 'practise') : ''}
            ${hasSeries() ? renderButton('Retour à ma série', 'returnToSeries', 'alt') : ''}
            ${this.renderNeighbours()}
            <m-report-form></m-report-form>
            <m-random-sheet></m-random-sheet>`;
    }

    /**
     * Prépare le signalement d'une erreur.
     *
     * @return {void}
     */
    afterRender() {
        this.find('m-report-form').setProps({
            subject: `Fiche « ${this.sheet.title} »`,
            details: `Repère : fiche ${this.sheet.id}`,
        });
    }

    /**
     * Affiche les boutons vers la fiche précédente et la suivante.
     *
     * @return {string} HTML.
     */
    renderNeighbours() {
        const index = SHEETS.indexOf(this.sheet);
        const previous = SHEETS[index - 1];
        const next = SHEETS[index + 1];
        const renderLink = (sheet, label) =>
            `<button class="next alt" data-action="openNeighbour" data-sheet="${sheet.id}">${label}</button>`;
        return `
            <div class="two pn">
                ${previous ? renderLink(previous, `‹\u00a0${previous.title}`) : ''}
                ${next ? renderLink(next, `${next.title}\u00a0›`) : ''}
            </div>`;
    }

    /**
     * Revient au menu des fiches.
     *
     * @return {void}
     */
    showAll() {
        navigate('sheets');
    }

    /**
     * Ouvre une fiche voisine.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    openNeighbour(button) {
        navigate('sheet', { id: button.dataset.sheet });
    }

    /**
     * Démarre les exercices de la fiche.
     *
     * @return {void}
     */
    practise() {
        startSheetPractice(this.sheet);
    }

    /**
     * Revient à la série en cours.
     *
     * @return {void}
     */
    returnToSeries() {
        resumeSeries();
    }
}

defineComponent('m-sheet-screen', SheetScreen);
