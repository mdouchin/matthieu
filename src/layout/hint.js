/**
 * @file Aide pour le clavier, sous la carte.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { store } from '../core/state.js';

/** Aide pour le clavier, sous la carte : <m-hint></m-hint>. */
class HintComponent extends Component {
    static slices = ['hint'];

    /**
     * Affiche l'aide.
     *
     * @return {string} HTML.
     */
    render() {
        return `<p class="hint">${store.get('hint')}</p>`;
    }
}

defineComponent('m-hint', HintComponent);
