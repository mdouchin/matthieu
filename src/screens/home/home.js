/**
 * @file Accueil : la séance du jour, la progression, un conseil et des raccourcis.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { pluralize } from '../../core/text.js';
import { STEP_MODES } from '../../learning/daily-composer.js';
import {
    getRemainingMinutes,
    planTodaySession,
    startDailySession,
    startExtraSession,
} from '../../learning/daily-session.js';
import { STEP_TEXTS } from '../../learning/path.js';

/** Accueil, prévu pour tenir sur un écran de téléphone. */
class HomeScreen extends Component {
    /**
     * Prépare la séance du jour.
     *
     * @return {void}
     */
    onMount() {
        planTodaySession();
    }

    /**
     * Affiche la page.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            ${store.get('daily').isDone ? this.renderDone() : this.renderSession()}
            <m-home-path></m-home-path>
            <m-home-advice></m-home-advice>
            <m-home-stats></m-home-stats>`;
    }

    /**
     * Affiche la séance à commencer ou à reprendre.
     *
     * @return {string} HTML.
     */
    renderSession() {
        const { steps, position, sheetId } = store.get('daily');
        const isStarted = position > 0;
        const summary = isStarted
            ? `Question ${position + 1} sur ${steps.length}`
            : this.describeSession(steps, sheetId);
        const label = `${isStarted ? 'Reprendre' : 'Commencer'} · environ ${getRemainingMinutes()} min`;
        return `
            <section class="hday">
                <h2>Ma séance du jour</h2>
                <p>${summary}</p>
                ${renderButton(label, 'start')}
                <button class="hlink" data-action="showSession">Programme et réglages</button>
            </section>`;
    }

    /**
     * Annonce les révisions, puis la prochaine étape du parcours.
     *
     * @param {Object[]} steps Étapes de la séance.
     * @param {string} sheetId Leçon travaillée.
     * @return {string} HTML.
     */
    describeSession(steps, sheetId) {
        const reviewCount = steps.filter(({ mode }) => mode === STEP_MODES.REVIEW).length;
        const { stepKey } = steps[reviewCount] || {};
        const step = stepKey ? `${STEP_TEXTS[stepKey].name} · ` : '';
        const reviews = `${reviewCount} ${pluralize(reviewCount, 'révision')}, puis<br>`;
        return `${reviewCount ? reviews : ''}<b>${step}${getSheet(sheetId).title}</b>`;
    }

    /**
     * Félicite après une séance terminée.
     *
     * @return {string} HTML.
     */
    renderDone() {
        return `
            <section class="hday">
                <h2>Séance terminée, bravo !</h2>
                <p>La prochaine vous attend demain.</p>
                ${renderButton('Faire une autre séance', 'startExtra')}
                <button class="hlink" data-action="showResult">Revoir le bilan</button>
            </section>`;
    }

    /**
     * Démarre ou reprend la séance.
     *
     * @return {void}
     */
    start() {
        startDailySession();
    }

    /**
     * Démarre une séance supplémentaire.
     *
     * @return {void}
     */
    startExtra() {
        startExtraSession();
    }

    /**
     * Ouvre le programme détaillé de la séance.
     *
     * @return {void}
     */
    showSession() {
        navigate('session');
    }

    /**
     * Rouvre le bilan de la séance terminée.
     *
     * @return {void}
     */
    showResult() {
        navigate('dailyResult');
    }
}

defineComponent('m-home-screen', HomeScreen);
