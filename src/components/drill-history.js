/**
 * @file Dernières séances d'automatismes.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { joinHtml } from '../core/text.js';
import { listDrills } from '../learning/automatism-series.js';

/** Séances montrées. */
const SHOWN_COUNT = 10;

/** Hauteur de la plus grande barre, en pixels. */
const BAR_HEIGHT = 46;

/**
 * Donne la vitesse d'une séance.
 *
 * @param {import('../learning/automatism-series.js').DrillResult} drill Séance.
 * @return {number} Secondes par question.
 */
export function getPace({ seconds, count }) {
    return Math.round(seconds / count);
}

/**
 * Progrès des dernières séances : <m-drill-history theme="calcul"></m-drill-history>. Sans thème, ce
 * sont les séances du jour. Rien ne s'affiche avant la deuxième.
 */
class DrillHistory extends Component {
    /**
     * Affiche une barre par séance, avec le temps par question en dessous.
     *
     * @return {string} HTML.
     */
    render() {
        const drills = listDrills(this.getAttribute('theme') || '').slice(-SHOWN_COUNT);
        if (drills.length < 2) {
            return '';
        }
        const bars = joinHtml(drills, (drill) => {
            const height = Math.round((drill.correct / drill.count) * BAR_HEIGHT) + 3;
            return `<li><b>${drill.correct}</b><i style="height:${height}px"></i><small>${getPace(drill)} s</small></li>`;
        });
        return `
            <div class="history">
                <p class="small mut">Vos dernières séances : réponses justes, et temps par question</p>
                <ol>${bars}</ol>
            </div>`;
    }
}

defineComponent('m-drill-history', DrillHistory);
