/**
 * @file Écran « Progrès » : activité, niveau estimé, compétences et outils.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { APP_INFO } from '../../content/app-info.js';
import { EXERCISES } from '../../content/exercises.js';
import { createFilters, matchesFilters } from '../../content/filters.js';
import { renderFamilyIcon } from '../../content/families.js';
import { READY_CHAPTERS } from '../../content/chapters.js';
import { SKILL_GROUPS } from '../../content/skills.js';
import { Component, defineComponent } from '../../core/component.js';
import {
    LEVEL_DESCRIPTIONS,
    LEVEL_NAMES,
    LEVELS,
    MIN_ANSWERS_FOR_LEVEL,
} from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { formatPercent, joinHtml } from '../../core/text.js';
import { getFilters, startFilteredSeries } from '../../learning/free-series.js';
import { getLastWeek, getStreak, getTodayCounts, getTotalCounts } from '../../learning/journal.js';
import { computeLevelStats, estimateLevel } from '../../learning/level.js';
import { isAcquired } from '../../learning/progress.js';

const MAX_BAR_HEIGHT = 50;

/** Écran « Progrès » : activité, niveau estimé, compétences et outils. */
class ProgressScreen extends Component {
    /**
     * Affiche les statistiques et les outils.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            ${this.renderActivity()}
            ${this.renderLevels()}
            <h2>Exercices acquis par compétence</h2>
            <p class="small mut">Touchez une ligne pour travailler cette compétence.</p>
            ${joinHtml(READY_CHAPTERS, (chapter) => this.renderChapter(chapter))}
            <h2>Outils</h2>
            ${renderButton('Passer un test', 'showTests', 'alt')}
            ${renderButton('Sauvegarder ou restaurer', 'showBackup', 'alt')}
            ${renderButton(`À propos de ${APP_INFO.name}`, 'showAbout', 'alt')}
            <m-erase-button></m-erase-button>`;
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
            const note = answered ? `note="${formatPercent(correct, answered)} de réussite"` : '';
            return `
                <div class="meter">
                    <m-meter label="${LEVEL_NAMES[level]}" value="${acquired}" max="${total}" ${note}></m-meter>
                </div>`;
        });
        return `
            <h2>Niveau estimé : ${LEVEL_NAMES[estimate] || 'à déterminer'}</h2>
            <p class="small mut">${description}</p>
            ${meters}
            <details>
                <summary>Comment c’est calculé</summary>
                <p class="small mut">Un exercice est acquis après deux ou trois bonnes réponses espacées de suite. Pour la réussite, une bonne réponse ne compte que si l’exercice n’a pas été revu depuis 12 heures. Un niveau est retenu à 70 % de réussite, avec ${MIN_ANSWERS_FOR_LEVEL} réponses au moins, si les précédents le sont aussi.</p>
            </details>`;
    }

    /**
     * Affiche les jauges d'un chapitre.
     *
     * @param {{id: string, name: string}} chapter Chapitre.
     * @return {string} HTML.
     */
    renderChapter({ id, name }) {
        const groups = SKILL_GROUPS.filter(({ chapter }) => chapter === id);
        return `<h3 class="sub">${name}</h3>${joinHtml(groups, (group) => this.renderSkillGroup(group))}`;
    }

    /**
     * Affiche les jauges d'un groupe de compétences.
     *
     * @param {{name: string, skills: Object}} group Groupe.
     * @return {string} HTML.
     */
    renderSkillGroup(group) {
        const meters = joinHtml(Object.entries(group.skills), ([skill, name]) => {
            const exercises = EXERCISES.filter((exercise) => exercise.skill === skill);
            const acquiredCount = exercises.filter(isAcquired).length;
            return `
                <button class="meter" data-action="practiseSkill" data-skill="${skill}">
                    <m-meter label="${name}" value="${acquiredCount}" max="${exercises.length}"></m-meter>
                </button>`;
        });
        return `<div class="grp f-${group.family}"><h3>${renderFamilyIcon(group.family)}${group.name}</h3>${meters}</div>`;
    }

    /**
     * Démarre une série sur une compétence, au niveau déjà choisi si c'est possible.
     *
     * @param {HTMLElement} button Ligne touchée.
     * @return {void}
     */
    practiseSkill(button) {
        const filters = createFilters({ level: getFilters().level, skill: [button.dataset.skill] });
        if (!EXERCISES.some((exercise) => matchesFilters(exercise, filters))) {
            filters.level = [];
        }
        startFilteredSeries(filters);
    }

    /**
     * Ouvre l'écran des tests.
     *
     * @return {void}
     */
    showTests() {
        navigate('tests');
    }

    /**
     * Ouvre l'écran de sauvegarde.
     *
     * @return {void}
     */
    showBackup() {
        navigate('backup');
    }

    /**
     * Ouvre l'écran « À propos ».
     *
     * @return {void}
     */
    showAbout() {
        navigate('about');
    }
}

defineComponent('m-progress-screen', ProgressScreen);
