/**
 * @file Bandeau : Matthieu, puis titre de l’écran, ou avancement de la série.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { getSeriesLabel, isTestSeries } from '../learning/series.js';
import { SCREENS } from '../screens/registry.js';

/** Bandeau : Matthieu, puis titre de l'écran, ou avancement de la série. <m-page-header></m-page-header> */
class PageHeader extends Component {
    static slices = ['route', 'series', 'runningTest'];

    /**
     * Affiche Matthieu, qui ramène à l'accueil, puis le titre, ou la série en cours et sa barre d'avancement.
     *
     * @return {string} HTML.
     */
    render() {
        const screen = SCREENS[store.get('route').screen];
        if (!screen) {
            return '<div class="band"></div>';
        }
        const { title } = screen;
        const heading = title
            ? `<h1>${title}</h1>`
            : `
                <button class="series-name" data-action="changeExercises" title="Changer d’exercices"></button>
                <span class="series-count"></span>`;
        return `
            <div class="band">
                <div class="bar">
                    <button class="home-link" data-action="showHome" aria-label="Accueil">
                        <m-logo></m-logo>
                    </button>
                    ${heading}
                    <div class="tools">
                        <m-theme-button></m-theme-button>
                        <m-fullscreen-button></m-fullscreen-button>
                    </div>
                </div>
                ${title ? '' : '<div class="prog"><i></i></div>'}
            </div>`;
    }

    /**
     * Redessine le bandeau à chaque changement d'écran ; sinon, seul l'avancement change, pour
     * que la barre avance en douceur.
     *
     * @param {string} slice Tranche changée.
     * @return {void}
     */
    onStoreChange(slice) {
        if (slice === 'route') {
            this.refresh();
        } else {
            this.showProgress();
        }
    }

    /**
     * Affiche l'avancement dès l'ouverture.
     *
     * @return {void}
     */
    afterRender() {
        this.showProgress();
    }

    /**
     * Met à jour le nom de la série, le compteur et la barre.
     *
     * @return {void}
     */
    showProgress() {
        const { phase, position, total } = store.get('series');
        const label = this.find('.series-name');
        if (!label || phase === 'idle' || (isTestSeries() && !store.get('runningTest'))) {
            return;
        }
        const current = Math.min(position + (phase === 'corrected' ? 0 : 1), total);
        label.textContent = getSeriesLabel();
        this.find('.series-count').textContent = total ? `${current} / ${total}` : '';
        this.find('.prog i').style.width = `${total ? (position / total) * 100 : 0}%`;
    }

    /**
     * Revient à l'accueil, quand on touche Matthieu.
     *
     * @return {void}
     */
    showHome() {
        navigate('home');
    }

    /**
     * Ouvre l'écran qui permet de changer d'exercices.
     *
     * @return {void}
     */
    changeExercises() {
        navigate(isTestSeries() ? 'tests' : 'choose');
    }
}

defineComponent('m-page-header', PageHeader);
