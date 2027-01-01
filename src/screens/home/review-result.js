/**
 * @file Bilan d'une série de révisions.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { getExercise } from '../../content/exercises.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_NAMES } from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { renderExerciseSummary } from '../../exercises/registry.js';
import { getStreak } from '../../learning/journal.js';
import { estimateLevel, isHigherLevel } from '../../learning/level.js';
import { getReviewSummary, startReviews } from '../../learning/reviews.js';

/** Note sur 20 à partir de laquelle Matthieu félicite. */
const SUCCESS_MARK = 14;

/** Bilan des révisions. */
class ReviewResultScreen extends Component {
    /**
     * Affiche la note, les erreurs et ce qui reste à revoir.
     *
     * @return {string} HTML.
     */
    render() {
        const { correct, answered } = store.get('daily');
        const streak = getStreak();
        const mark = answered ? Math.round((correct / answered) * 20) : 20;
        const { count } = getReviewSummary();
        const homeButton = renderButton('Voir les chapitres', 'showHome', count ? 'alt' : '');
        return `
            ${renderHeading('Révisions terminées')}
            ${mark >= SUCCESS_MARK ? '<div class="cheer"><m-logo></m-logo><p>Bravo !</p></div>' : ''}
            <m-score-ring mark="${mark}"></m-score-ring>
            <p class="mid">
                <b>${correct} sur ${answered}</b> du premier coup${streak > 1 ? ` · ${streak} jours de suite` : ''}
            </p>
            ${this.renderNewLevel()}
            ${this.renderMistakes()}
            ${count ? renderButton(`Continuer : ${count} à revoir`, 'startAgain') : '<p class="mid">Tout est revu pour aujourd’hui.</p>'}
            ${homeButton}`;
    }

    /**
     * Annonce un niveau gagné pendant les révisions.
     *
     * @return {string} HTML, vide si le niveau n'a pas changé.
     */
    renderNewLevel() {
        const { startingLevel } = store.get('route').options;
        const level = estimateLevel();
        if (!startingLevel || !isHigherLevel(level, startingLevel)) {
            return '';
        }
        return `<p class="mid"><b>Nouveau niveau estimé : ${LEVEL_NAMES[level]}</b></p>`;
    }

    /**
     * Rappelle les réponses à retenir.
     *
     * @return {string} HTML.
     */
    renderMistakes() {
        const exercises = store.get('daily').mistakes.map(getExercise).filter(Boolean);
        if (!exercises.length) {
            return '';
        }
        const renderMistake = (exercise) =>
            `<div class="cor">${renderExerciseSummary(exercise)}</div>`;
        return `<h2>À retenir</h2>${joinHtml(exercises, renderMistake)}`;
    }

    /**
     * Revient aux chapitres.
     *
     * @return {void}
     */
    showHome() {
        navigate('home');
    }

    /**
     * Démarre une autre série de révisions.
     *
     * @return {void}
     */
    startAgain() {
        startReviews();
    }
}

defineComponent('m-review-result-screen', ReviewResultScreen);
