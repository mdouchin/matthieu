/**
 * @file Raccourcis sous le choix d’exercices.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { isLong } from '../../content/exercises.js';
import { NEUTRAL_FAMILY, renderFamilyIcon } from '../../content/families.js';
import { Component, defineComponent } from '../../core/component.js';
import { joinHtml } from '../../core/text.js';
import { startActivity } from '../../learning/free-series.js';
import { getReviewSummary, startReviews } from '../../learning/reviews.js';

/** Activités à lancer d'un geste, au niveau de l'utilisateur ou en dessous. */
const ACTIVITIES = [
    { family: 'chercher', title: 'Problèmes' },
    { family: 'raisonner', title: 'Démonstrations' },
    { family: 'lire', title: 'Graphiques' },
];

/** Raccourcis sous le choix d'exercices. */
class QuickStart extends Component {
    /**
     * Affiche les activités et les révisions.
     *
     * @return {string} HTML.
     */
    render() {
        const { count, minutes } = getReviewSummary();
        const reviewText = count ? `${count} · ${minutes} min` : 'rien';
        const activities = joinHtml(
            ACTIVITIES,
            ({ family, title }, index) => `
                <button class="f-${family}" data-action="startActivity" data-index="${index}">
                    <b>${renderFamilyIcon(family)}${title}</b>
                </button>`,
        );
        return `
            <div class="shortcuts">
                ${activities}
                <button data-action="startReview" ${count ? '' : 'disabled'}>
                    <b>${renderFamilyIcon(NEUTRAL_FAMILY)}À revoir</b> <small>${reviewText}</small>
                </button>
            </div>`;
    }

    /**
     * Démarre des problèmes, des démonstrations ou des courbes.
     *
     * @param {HTMLElement} button Activité touchée.
     * @return {void}
     */
    startActivity(button) {
        const { family, title } = ACTIVITIES[button.dataset.index];
        startInstead(WORK_KINDS.SERIES, () =>
            startActivity(family, title, (exercise) => family === 'lire' || isLong(exercise)),
        );
    }

    /**
     * Démarre les révisions du jour, ou les reprend.
     *
     * @return {void}
     */
    startReview() {
        startReviews();
    }
}

defineComponent('m-quick-start', QuickStart);
