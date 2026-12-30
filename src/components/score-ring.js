/**
 * @file Note sur 20 dans un anneau.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';

/** Note sur 20 dans un anneau : <m-score-ring mark="15"></m-score-ring>. */
class ScoreRing extends Component {
    /**
     * Dessine l'anneau, rempli en proportion de la note.
     *
     * @return {string} HTML.
     */
    render() {
        const mark = Number(this.getAttribute('mark'));
        return `
            <div class="ring" role="img" aria-label="Note : ${mark} sur 20"
                style="--p:${mark * 5}"><span><b>${mark}</b>/20</span></div>`;
    }
}

defineComponent('m-score-ring', ScoreRing);
