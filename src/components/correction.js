/**
 * @file Correction de la question affichée, avec les liens utiles.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { findSheetForExercise } from '../content/sheets.js';
import { Component, defineComponent } from '../core/component.js';
import { SERIES_KINDS } from '../core/constants.js';
import { store } from '../core/state.js';
import { describeExercise } from '../learning/report.js';
import { showNextQuestion } from '../learning/series.js';
import { placeFloatingButton, renderFloatingButton } from './floating-button.js';

/** Correction de la question affichée, avec les liens utiles : <m-correction></m-correction>. */
class CorrectionComponent extends Component {
    /**
     * Affiche le résultat, les explications et le bouton pour continuer.
     *
     * @return {string} HTML.
     */
    render() {
        const { answer } = store.get('series');
        const { isCorrect, details = '' } = answer;
        const verdict = answer.verdict || (isCorrect ? 'Correct.' : 'Pas tout à fait.');
        const links = `${this.renderSheetLink()}<m-report-form></m-report-form>`;
        return `
            <div class="fb res ${isCorrect ? 'y' : 'n'}">
                <strong>${verdict}</strong>${details}
            </div>
            ${renderFloatingButton(this.getNextLabel(), 'showNext', links)}`;
    }

    /**
     * Prépare le signalement et place le clavier sur le bouton pour continuer.
     *
     * @return {void}
     */
    afterRender() {
        const { answer, exercise } = store.get('series');
        this.find('m-report-form').setProps(describeExercise(exercise, answer.text));
        placeFloatingButton(this, this.find('.fb'));
    }

    /**
     * Affiche le lien vers la fiche de cours utile.
     *
     * @return {string} HTML.
     */
    renderSheetLink() {
        const { exercise } = store.get('series');
        const sheet = findSheetForExercise(exercise);
        return sheet ? `<m-sheet-link sheet="${sheet.id}"></m-sheet-link>` : '';
    }

    /**
     * Donne le texte du bouton pour continuer.
     *
     * @return {string} Texte.
     */
    getNextLabel() {
        const { kind, position, total } = store.get('series');
        if (position < total) {
            return 'Continuer';
        }
        if (kind === SERIES_KINDS.DAILY) {
            return 'Voir le bilan';
        }
        return 'Voir ma note';
    }

    /**
     * Passe à la question suivante.
     *
     * @return {void}
     */
    showNext() {
        showNextQuestion();
    }
}

defineComponent('m-correction', CorrectionComponent);
