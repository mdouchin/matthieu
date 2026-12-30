/**
 * @file Accueil : la séance du jour, la progression, un conseil et des raccourcis.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { renderFamilyIcon } from '../../content/families.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import {
    getRemainingMinutes,
    planTodaySession,
    startDailySession,
    startExtraSession,
} from '../../learning/daily-session.js';
import { startActivity } from '../../learning/free-series.js';

/** Raccourcis : écran à ouvrir, ou activité à lancer. */
const SHORTCUTS = [
    { label: 'Cours', family: 'cours', screen: 'sheets' },
    { label: 'Calculs', family: 'calculer' },
    { label: 'Courbes', family: 'lire' },
    { label: 'Problèmes', family: 'chercher' },
];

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
        const shortcuts = joinHtml(
            SHORTCUTS,
            ({ label, family }, index) => `
                <button class="f-${family}" data-action="openShortcut" data-index="${index}">
                    ${renderFamilyIcon(family)}${label}
                </button>`,
        );
        return `
            ${store.get('daily').isDone ? this.renderDone() : this.renderSession()}
            <m-home-advice></m-home-advice>
            <m-home-stats></m-home-stats>
            <div class="hcuts">${shortcuts}</div>`;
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
            ? `Étape ${position + 1} sur ${steps.length}`
            : getSheet(sheetId).title;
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

    /**
     * Ouvre un raccourci.
     *
     * @param {HTMLElement} button Raccourci touché.
     * @return {void}
     */
    openShortcut(button) {
        const { screen, family, label } = SHORTCUTS[button.dataset.index];
        if (screen) {
            navigate(screen);
        } else {
            startActivity(family, label);
        }
    }
}

defineComponent('m-home-screen', HomeScreen);
