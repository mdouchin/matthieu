/**
 * @file Écran « Progrès » : activité, niveau estimé, leçons terminées et exercices retenus.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import {
    LEVEL_DESCRIPTIONS,
    LEVEL_LABELS,
    LEVELS,
    MIN_ANSWERS_FOR_LEVEL,
} from '../../core/constants.js';
import { formatPercent, joinHtml } from '../../core/text.js';
import { getLastWeek, getStreak, getTodayCounts, getTotalCounts } from '../../learning/journal.js';
import { computeLevelStats, estimateLevel } from '../../learning/level.js';
import { countFinishedLessons } from '../../learning/path.js';

const MAX_BAR_HEIGHT = 50;

/** Écran « Progrès » : activité, niveau estimé, leçons terminées et exercices retenus. */
class ProgressScreen extends Component {
    /**
     * Affiche les statistiques.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            ${this.renderActivity()}
            <m-weak-point></m-weak-point>
            ${this.renderLevels()}
            <h2>Leçons terminées</h2>
            <div class="meter"><m-meter label="Tous les chapitres" value="${countFinishedLessons(SHEETS)}" max="${SHEETS.length}"></m-meter></div>
            <h2>Exercices retenus</h2>
            <p class="small mut">Réussis plusieurs fois, à quelques jours d’écart. Ouvrez un chapitre, puis touchez une ligne pour travailler cette compétence.</p>
            <m-skill-progress></m-skill-progress>`;
    }

    /**
     * Affiche les exercices du jour, de la semaine et depuis le début.
     *
     * @return {string} HTML.
     */
    renderActivity() {
        const today = getTodayCounts();
        const total = getTotalCounts();
        const streak = getStreak();
        const todayText = today.answered
            ? `Réussite aujourd’hui : ${formatPercent(today.correct, today.answered)}. `
            : '';
        const totalText = total.answered
            ? `Réussite globale : ${formatPercent(total.correct, total.answered)}.`
            : 'Vos exercices s’afficheront ici.';
        return `
            <div class="tiles">
                <div><b>${today.answered}</b>aujourd’hui</div>
                <div><b>${streak}</b>jour${streak > 1 ? 's' : ''} de suite</div>
                <div><b>${total.answered}</b>en tout</div>
            </div>
            <p class="small mut">${todayText}${totalText}</p>
            ${this.renderWeek()}`;
    }

    /**
     * Affiche une barre par jour de la semaine.
     *
     * @return {string} HTML.
     */
    renderWeek() {
        const week = getLastWeek();
        const maximum = Math.max(1, ...week.map((day) => day.answered));
        const bars = joinHtml(week, ({ name, answered }) => {
            const height = Math.round((answered / maximum) * MAX_BAR_HEIGHT) + 2;
            return `<div>${answered || ''}<i style="height:${height}px"></i>${name}</div>`;
        });
        return `<div class="week">${bars}</div>`;
    }

    /**
     * Affiche le niveau estimé et une jauge par niveau.
     *
     * @return {string} HTML.
     */
    renderLevels() {
        const stats = computeLevelStats();
        const estimate = estimateLevel(stats);
        const description = estimate
            ? LEVEL_DESCRIPTIONS[estimate]
            : 'Faites un test ou quelques séries pour obtenir une estimation.';
        const meters = joinHtml(LEVELS, (level) => {
            const { acquired, total, answered, correct } = stats[level];
            const note = answered ? `note="${formatPercent(correct, answered)} justes"` : '';
            return `
                <div class="meter">
                    <m-meter label="${LEVEL_LABELS[level]}" value="${acquired}" max="${total}" ${note}></m-meter>
                </div>`;
        });
        return `
            <h2>Votre niveau : ${LEVEL_LABELS[estimate] || 'à déterminer'}</h2>
            <p class="small mut">${description}</p>
            ${meters}
            <details>
                <summary>Comment c’est calculé</summary>
                <p class="small mut">Un exercice est retenu après deux ou trois bonnes réponses espacées de suite. Pour la réussite, une bonne réponse ne compte que si l’exercice n’a pas été revu depuis 12 heures. Un niveau est atteint à 70 % de réussite, avec ${MIN_ANSWERS_FOR_LEVEL} réponses au moins, si les précédents le sont aussi.</p>
            </details>`;
    }
}

defineComponent('m-progress-screen', ProgressScreen);
