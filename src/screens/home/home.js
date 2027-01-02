/**
 * @file Accueil : ce qui est à revoir ou à reprendre, les fiches, puis les chapitres.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderRow } from '../../components/row.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';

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
            ${renderRow('openSheets', 'Fiches de cours', 'Lire ou chercher une leçon', 'cours')}
            <m-chapter-list></m-chapter-list>`;
    }

    /**
     * Ouvre les fiches de cours.
     *
     * @return {void}
     */
    openSheets() {
        navigate('sheets');
    }
}

defineComponent('m-home-screen', HomeScreen);
