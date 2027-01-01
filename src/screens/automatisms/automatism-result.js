/**
 * @file Bilan d'une séance d'automatismes.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { getPace } from '../../components/drill-history.js';
import { renderButton, renderHeading } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { renderMistakes } from '../../exercises/registry.js';
import { listDrills, startAutomatisms } from '../../learning/automatism-series.js';

/** Bilan : <m-automatism-result></m-automatism-result>. */
class AutomatismResult extends Component {
    /**
     * Place le clavier sur le premier bouton.
     *
     * @return {void}
     */
    afterRender() {
        this.find('.next').focus({ preventScroll: true });
    }

    /**
     * Affiche les réponses justes, le temps, les progrès et les erreurs.
     *
     * @return {string} HTML.
     */
    render() {
        const { drill, mistakes } = store.get('series');
        const { theme = '', skill = '', correct, count } = drill;
        const isPerfect = correct === count;
        return `
            ${renderHeading('Séance terminée')}
            ${isPerfect ? '<div class="cheer"><m-logo></m-logo><p>Sans faute !</p></div>' : ''}
            <div class="tiles two">
                <div><b>${correct} / ${count}</b>du premier coup</div>
                <div><b>${getPace(drill)} s</b>par question</div>
            </div>
            <p class="mid">${this.compare(theme || skill)}</p>
            <m-drill-history theme="${theme || skill}"></m-drill-history>
            ${renderMistakes(mistakes)}
            ${renderButton('Encore une séance', 'restart')}
            ${renderButton('Tous les thèmes', 'showThemes', 'alt')}`;
    }

    /**
     * Compare la vitesse avec la séance précédente, seulement si l'on a fait au moins aussi bien :
     * aller vite en se trompant n'est pas un progrès.
     *
     * @param {string} theme Thème ou savoir-faire.
     * @return {string} Phrase, vide s'il n'y a rien à dire.
     */
    compare(theme) {
        const [previous, last] = listDrills(theme).slice(-2);
        if (!last || last.correct / last.count < previous.correct / previous.count) {
            return '';
        }
        const gain = getPace(previous) - getPace(last);
        return gain > 0 ? `${gain} s de moins par question que la dernière fois.` : '';
    }

    /**
     * Recommence une séance du même genre.
     *
     * @return {void}
     */
    restart() {
        const { theme, skill } = store.get('series').drill;
        startAutomatisms({ theme, skill });
        scrollTo(0, 0);
    }

    /**
     * Ouvre la liste des thèmes.
     *
     * @return {void}
     */
    showThemes() {
        navigate('automatisms');
    }
}

defineComponent('m-automatism-result', AutomatismResult);
