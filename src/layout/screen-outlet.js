/**
 * @file Carte centrale, qui contient l’écran affiché.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { store } from '../core/state.js';
import { SCREENS } from '../screens/registry.js';

/** Carte centrale, qui contient l'écran affiché : <m-screen-outlet></m-screen-outlet>. */
class ScreenOutlet extends Component {
    static slices = ['route'];

    /**
     * Affiche l'écran en cours.
     *
     * @return {string} HTML.
     */
    render() {
        const screen = SCREENS[store.get('route').screen];
        return screen ? `<${screen.tag}></${screen.tag}>` : '';
    }
}

defineComponent('m-screen-outlet', ScreenOutlet);
