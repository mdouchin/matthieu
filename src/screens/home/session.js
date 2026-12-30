/**
 * @file Programme et réglages de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { planTodaySession } from '../../learning/daily-session.js';

/** Programme et réglages de la séance du jour. */
class SessionScreen extends Component {
    static slices = ['dailySettings'];

    /**
     * Prépare la séance du jour.
     *
     * @return {void}
     */
    onMount() {
        planTodaySession();
    }

    /**
     * Recompose la séance quand un réglage change.
     *
     * @return {void}
     */
    onStoreChange() {
        planTodaySession();
        this.refresh();
    }

    /**
     * Affiche le programme.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            <button class="back" data-action="showHome">‹ Aujourd’hui</button>
            <m-daily-plan></m-daily-plan>`;
    }

    /**
     * Revient à l'accueil.
     *
     * @return {void}
     */
    showHome() {
        navigate('home');
    }
}

defineComponent('m-session-screen', SessionScreen);
