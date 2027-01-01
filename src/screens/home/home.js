/**
 * @file Accueil : ce qui est à revoir ou à reprendre, puis les chapitres.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';

/** Accueil. */
class HomeScreen extends Component {
    /**
     * Affiche la page.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            <m-home-advice></m-home-advice>
            <m-chapter-list></m-chapter-list>`;
    }
}

defineComponent('m-home-screen', HomeScreen);
