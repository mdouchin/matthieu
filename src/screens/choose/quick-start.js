/**
 * @file Accès rapides en haut de l’écran « S’exercer ».
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { EXERCISES, isLong } from '../../content/exercises.js';
import { NEUTRAL_FAMILY, renderFamilyIcon } from '../../content/families.js';
import { Component, defineComponent } from '../../core/component.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { hasFreeSeries, startActivity, startReviewSeries } from '../../learning/free-series.js';
import { isDue } from '../../learning/progress.js';
import { getSeriesLabel, resumeSeries } from '../../learning/series.js';

/** Activités à lancer d'un geste, au niveau de l'utilisateur ou en dessous. */
const ACTIVITIES = [
    { family: 'chercher', title: 'Problèmes', description: 'guidés pas à pas' },
    { family: 'raisonner', title: 'Raisonner', description: 'des démonstrations' },
    { family: 'lire', title: 'Courbes', description: 'lire un graphique' },
];

/** Accès rapides en haut de l'écran « S'exercer ». */
class QuickStart extends Component {
    /**
     * Affiche la série en cours, les révisions et les activités.
     *
     * @return {string} HTML.
     */
    render() {
        const dueCount = EXERCISES.filter(isDue).length;
        const dueText = `${dueCount} exercice${dueCount > 1 ? 's' : ''}`;
        const activities = joinHtml(
            ACTIVITIES,
            ({ family, title, description }, index) => `
                <button class="f-${family}" data-action="startActivity" data-index="${index}">
                    <b>${renderFamilyIcon(family)}${title}</b>
                    <span>${description}</span>
                </button>`,
        );
        return `
            <div class="quick">
                ${hasFreeSeries() ? this.renderResume() : ''}
                ${activities}
                <button data-action="startReview" ${dueCount ? '' : 'disabled'}>
                    <b>${renderFamilyIcon(NEUTRAL_FAMILY)}À revoir</b>
                    <span>${dueCount ? dueText : 'rien pour l’instant'}</span>
                </button>
            </div>`;
    }

    /**
     * Propose de revenir à la série en cours.
     *
     * @return {string} HTML.
     */
    renderResume() {
        const { position, total } = store.get('series');
        return `
            <button class="f-neutre wide" data-action="resume">
                <b>${renderFamilyIcon(NEUTRAL_FAMILY)}Reprendre ma série</b>
                <span>${getSeriesLabel()} · ${position} sur ${total}</span>
            </button>`;
    }

    /**
     * Revient à la série en cours.
     *
     * @return {void}
     */
    resume() {
        resumeSeries();
    }

    /**
     * Démarre des problèmes, des démonstrations ou des courbes.
     *
     * @param {HTMLElement} button Activité touchée.
     * @return {void}
     */
    startActivity(button) {
        const { family, title } = ACTIVITIES[button.dataset.index];
        startActivity(family, title, (exercise) => family === 'lire' || isLong(exercise));
    }

    /**
     * Démarre les exercices à revoir.
     *
     * @return {void}
     */
    startReview() {
        startReviewSeries();
    }
}

defineComponent('m-quick-start', QuickStart);
