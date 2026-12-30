/**
 * @file Logo de l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { LOGO } from 'matthieu:content';

/** Logo de l'application : <m-logo></m-logo>. */
class LogoComponent extends Component {
    /**
     * Dessine le logo, sans texte pour les lecteurs d'écran.
     *
     * @return {string} HTML.
     */
    render() {
        return `<span class="logo" aria-hidden="true">${LOGO}</span>`;
    }
}

defineComponent('m-logo', LogoComponent);
