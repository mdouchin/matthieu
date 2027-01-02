/**
 * @file Une fiche de cours.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { openStep, startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderLessonDots } from '../../components/lesson-dots.js';
import { renderButton } from '../../components/markup.js';
import { getSheet, SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { startSheetPractice } from '../../learning/free-series.js';
import { listPendingSteps } from '../../learning/path.js';
import { STEP_TEXTS } from '../../learning/lesson-steps.js';
import { hasSeries, resumeSeries } from '../../learning/series.js';

/** Une fiche de cours. */
class SheetScreen extends Component {
    /**
     * Marque la fiche comme lue.
     *
     * @return {void}
     */
    onMount() {
        const { id, isFromMenu } = store.get('route').options;
        this.sheet = getSheet(id);
        this.isFromMenu = isFromMenu;
        store.patch('readSheets', { [this.sheet.id]: 1 });
    }

    /**
     * Affiche la fiche.
     *
     * @return {string} HTML.
     */
    render() {
        const next = this.findNextStep();
        const nextLabel = next ? `C’est lu. Étape suivante : ${STEP_TEXTS[next.key].name}` : '';
        return `
            <button class="back" data-action="goBack">‹ ${this.isFromMenu ? 'Toutes les fiches' : 'Parcours'}</button>
            <m-sheet-body sheet="${this.sheet.id}"></m-sheet-body>
            <p class="mid">${renderLessonDots(this.sheet.id)}</p>
            ${next ? renderButton(nextLabel, 'openNextStep') : renderButton('M’entraîner sur cette leçon', 'practise')}
            ${hasSeries() ? renderButton('Retour à ma série', 'returnToSeries', 'alt') : ''}
            ${this.renderNeighbours()}
            <m-random-sheet></m-random-sheet>`;
    }

    /**
     * Trouve la première étape à valider après la lecture.
     *
     * @return {import('../../learning/lesson-steps.js').LessonStep|undefined} Étape, si la leçon en a une.
     */
    findNextStep() {
        return listPendingSteps(this.sheet.id)[0];
    }

    /**
     * Commence l'étape suivante.
     *
     * @return {void}
     */
    openNextStep() {
        openStep(this.sheet.id, this.findNextStep().key);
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
     * Revient à la liste des fiches si l'on en vient, sinon au parcours du chapitre.
     *
     * @return {void}
     */
    goBack() {
        if (this.isFromMenu) {
            navigate('sheets');
            return;
        }
        store.set('pathChapter', this.sheet.chapter);
        navigate('path');
    }

    /**
     * Ouvre une fiche voisine.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    openNeighbour(button) {
        navigate('sheet', { id: button.dataset.sheet, isFromMenu: this.isFromMenu });
    }

    /**
     * Démarre les exercices de la fiche.
     *
     * @return {void}
     */
    practise() {
        startInstead(WORK_KINDS.SERIES, () => startSheetPractice(this.sheet));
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
