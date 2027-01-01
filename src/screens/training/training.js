/**
 * @file Écran des exercices.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { SERIES_KINDS } from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { getExerciseComponent } from '../../exercises/registry.js';
import { isTestSeries } from '../../learning/series.js';

/** Bilan des séries qui ont le leur. */
const RESULTS = {
    [SERIES_KINDS.PATH]: '<m-path-result></m-path-result>',
    [SERIES_KINDS.AUTOMATISM]: '<m-automatism-result></m-automatism-result>',
};

/** Écran « S'entraîner » : la question en cours, sa correction, puis le bilan. */
class TrainingScreen extends Component {
    static slices = ['series'];

    shownQuestion = null;

    /**
     * Affiche la phase en cours de la série.
     *
     * @return {string} HTML.
     */
    render() {
        switch (store.get('series').phase) {
            case 'question':
            case 'corrected':
                return ''; // l'exercice est ajouté dans afterRender()
            case 'finished':
                return RESULTS[store.get('series').kind] || '<m-series-result></m-series-result>';
            case 'empty':
                return this.renderEmptySeries();
            default:
                return '';
        }
    }

    /**
     * Ajoute l'exercice en cours et retient son numéro.
     *
     * @return {void}
     */
    afterRender() {
        const { phase, exercise, questionNumber } = store.get('series');
        this.shownQuestion = questionNumber;
        if (phase === 'question') {
            const ExerciseClass = getExerciseComponent(exercise);
            this.appendChild(new ExerciseClass());
        }
    }

    /**
     * Ajoute la correction sous la question, ou affiche la question suivante.
     *
     * @return {void}
     */
    onStoreChange() {
        const { phase, questionNumber } = store.get('series');
        const isSameQuestion = questionNumber === this.shownQuestion;
        if (phase === 'question' && isSameQuestion) {
            return;
        }
        if (phase !== 'corrected' || !isSameQuestion) {
            this.refresh();
            return;
        }
        this.firstElementChild.classList.add('is-answered');
        if (!isTestSeries()) {
            this.appendChild(document.createElement('m-correction'));
        }
    }

    /**
     * Affiche un message quand il n'y a aucun exercice.
     *
     * @return {string} HTML.
     */
    renderEmptySeries() {
        const heading = renderHeading('Aucun exercice', 'Aucun exercice ne correspond à ce choix.');
        return heading + renderButton('Choisir des exercices', 'chooseExercises');
    }

    /**
     * Ouvre l'écran de choix.
     *
     * @return {void}
     */
    chooseExercises() {
        navigate('choose');
    }
}

defineComponent('m-training-screen', TrainingScreen);
