/**
 * @file Bilan d’une série.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_NAMES } from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { renderExerciseSummary } from '../../exercises/registry.js';
import { restartSeries } from '../../learning/free-series.js';
import { estimateLevel, isHigherLevel } from '../../learning/level.js';

/** Appréciations selon la note sur 20, de la meilleure à la plus basse. */
const APPRECIATIONS = [
    { minimum: 18, text: 'Très bien' },
    { minimum: 14, text: 'Bien' },
    { minimum: 10, text: 'À consolider' },
    { minimum: 0, text: 'À retravailler' },
];

/** Bilan d'une série. */
class SeriesResult extends Component {
    /**
     * Place le clavier sur le premier bouton.
     *
     * @return {void}
     */
    afterRender() {
        this.find('.next').focus();
    }

    /**
     * Affiche la note et les réponses à retenir.
     *
     * @return {string} HTML.
     */
    render() {
        const { score, total, mistakes, startingLevel } = store.get('series');
        const mark = Math.round((score / total) * 20);
        const appreciation = APPRECIATIONS.find(({ minimum }) => mark >= minimum).text;
        const plural = score > 1 ? 's' : '';
        const level = estimateLevel();
        const levelHtml = isHigherLevel(level, startingLevel)
            ? `<p><b>Nouveau niveau estimé : ${LEVEL_NAMES[level]}</b></p>`
            : '';
        const mistakesHtml = mistakes.length
            ? `<div class="fb"><strong>À retenir</strong>${joinHtml(mistakes, (exercise) => `<div class="cor">${renderExerciseSummary(exercise)}</div>`)}</div>`
            : '';
        return `
            ${renderHeading('Série terminée')}
            <m-score-ring mark="${mark}"></m-score-ring>
            <p class="mid"><b>${appreciation}.</b> ${score} réponse${plural} juste${plural} sur ${total}.</p>
            ${levelHtml}
            ${mistakesHtml}
            ${renderButton('Nouvelle série', 'restart')}
            ${renderButton('Choisir d’autres exercices', 'chooseExercises', 'alt')}`;
    }

    /**
     * Recommence une série de même sorte.
     *
     * @return {void}
     */
    restart() {
        restartSeries();
        scrollTo(0, 0);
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

defineComponent('m-series-result', SeriesResult);
