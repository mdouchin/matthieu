/**
 * @file Progression en bref sur l’accueil, avec l’objectif de la semaine.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { EXERCISES } from '../../content/exercises.js';
import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { getDailySettings } from '../../learning/daily-settings.js';
import { getCurrentWeek, getStreak } from '../../learning/journal.js';
import { isAcquired } from '../../learning/progress.js';

/** Progression en bref : fiches lues, exercices acquis, jours de suite et objectif de la semaine. */
class HomeStats extends Component {
    /**
     * Affiche les trois chiffres et la semaine. Tout le bloc ouvre l'écran « Progrès ».
     *
     * @return {string} HTML.
     */
    render() {
        const acquiredCount = EXERCISES.filter(isAcquired).length;
        const readCount = SHEETS.filter(({ id }) => store.get('readSheets')[id]).length;
        const streak = getStreak();
        return `
            <button class="hstats" data-action="showProgress">
                <span class="hnum">
                    <span><b>${readCount}/${SHEETS.length}</b>fiches lues</span>
                    <span><b>${acquiredCount}</b>acquis</span>
                    <span><b>${streak}</b>${pluralize(streak, 'jour')} de suite</span>
                </span>
                ${this.renderWeek()}
            </button>`;
    }

    /**
     * Affiche les jours de la semaine et l'objectif.
     *
     * @return {string} HTML.
     */
    renderWeek() {
        const week = getCurrentWeek();
        const goal = Number(getDailySettings().goal);
        const count = week.filter(({ isActive }) => isActive).length;
        const summary =
            count >= goal
                ? `Objectif atteint : ${count} sur ${goal}`
                : `Semaine : ${count} sur ${goal}`;
        const days = joinHtml(week, ({ initial, isActive, isToday }) => {
            const status = `${isActive ? 'on' : ''} ${isToday ? 'now' : ''}`;
            return `<i class="${status}">${initial}</i>`;
        });
        return `
            <span class="hweek">
                <span>${summary}</span>
                <span class="hdays" aria-hidden="true">${days}</span>
            </span>`;
    }

    /**
     * Ouvre l'écran des progrès.
     *
     * @return {void}
     */
    showProgress() {
        navigate('progress');
    }
}

defineComponent('m-home-stats', HomeStats);
