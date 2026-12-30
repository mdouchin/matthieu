/**
 * @file Bilan de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderLessonDots } from '../../components/lesson-dots.js';
import { renderButton, renderHeading } from '../../components/markup.js';
import { getExercise } from '../../content/exercises.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_NAMES } from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { renderExerciseSummary } from '../../exercises/registry.js';
import { startExtraSession } from '../../learning/daily-session.js';
import { getStreak } from '../../learning/journal.js';
import { estimateLevel, isHigherLevel } from '../../learning/level.js';

/** Note sur 20 à partir de laquelle Matthieu félicite. */
const SUCCESS_MARK = 14;

/** Bilan de la séance du jour. */
class DailyResultScreen extends Component {
    /**
     * Affiche la note, les erreurs et l'avancement de la leçon.
     *
     * @return {string} HTML.
     */
    render() {
        const { correct, answered, sheetId } = store.get('daily');
        const streak = getStreak();
        const mark = answered ? Math.round((correct / answered) * 20) : 20;
        return `
            ${renderHeading('Séance terminée')}
            ${mark >= SUCCESS_MARK ? '<div class="cheer"><m-logo></m-logo><p>Bravo !</p></div>' : ''}
            <m-score-ring mark="${mark}"></m-score-ring>
            <p class="mid">
                <b>${correct} sur ${answered}</b> du premier coup${streak > 1 ? ` · ${streak} jours de suite` : ''}
            </p>
            ${this.renderNewLevel()}
            ${this.renderMistakes()}
            <h2>${getSheet(sheetId).title}</h2>
            <p class="mid">${renderLessonDots(sheetId)}</p>
            ${renderButton('Voir mon parcours', 'showPath')}
            ${renderButton('Faire une autre séance', 'startExtra', 'alt')}`;
    }

    /**
     * Annonce un niveau gagné pendant la séance.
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
     * Ouvre le parcours.
     *
     * @return {void}
     */
    showPath() {
        navigate('path');
    }

    /**
     * Démarre une séance supplémentaire.
     *
     * @return {void}
     */
    startExtra() {
        startExtraSession();
    }
}

defineComponent('m-daily-result-screen', DailyResultScreen);
