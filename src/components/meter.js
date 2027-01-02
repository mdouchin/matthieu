/**
 * @file Jauge avec un nom et un compte.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { formatPercent } from '../core/text.js';

/**
 * Jauge avec un nom et un compte : <m-meter label="Équations" value="3" max="10"></m-meter>.
 * L'attribut `note` ajoute une précision, et `percent` le pourcentage, avant le compte.
 */
class MeterComponent extends Component {
    /**
     * Dessine la jauge.
     *
     * @return {string} HTML.
     */
    render() {
        const value = Number(this.getAttribute('value'));
        const max = Number(this.getAttribute('max'));
        const width = max ? (value / max) * 100 : 0;
        const percent = this.hasAttribute('percent') ? `${formatPercent(value, max)} · ` : '';
        const note = this.hasAttribute('note') ? `${this.getAttribute('note')} · ` : '';
        return `
            <span class="mn">${this.getAttribute('label')}</span>
            <span class="mv">${note}${percent}${value} sur ${max}</span>
            <span class="lb"><i style="width:${width}%"></i></span>`;
    }
}

defineComponent('m-meter', MeterComponent);
