/**
 * @file Semaine de travail et objectif, sur l’accueil.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { joinHtml } from '../../core/text.js';
import { getDailySettings } from '../../learning/daily-settings.js';
import { getCurrentWeek, getStreak } from '../../learning/journal.js';

/** Jours travaillés, jours de suite et objectif de la semaine. */
class HomeStats extends Component {
    /**
     * Affiche la semaine. Tout le bloc ouvre l'écran « Progrès ».
     *
     * @return {string} HTML.
     */
    render() {
        return `<button class="hstats" data-action="showProgress">${this.renderWeek()}</button>`;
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
        const streak = getStreak();
        const streakText = streak > 1 ? ` · ${streak} jours de suite` : '';
        const days = joinHtml(week, ({ initial, isActive, isToday }) => {
            const status = `${isActive ? 'on' : ''} ${isToday ? 'now' : ''}`;
            return `<i class="${status}">${initial}</i>`;
        });
        return `
            <span class="hweek">
                <span>${summary}${streakText}</span>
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
