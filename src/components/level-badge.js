/**
 * @file Pastille de niveau.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { LEVEL_LABELS } from '../core/constants.js';

/** Pastille de niveau : <m-level-badge level="bases"></m-level-badge>. */
class LevelBadge extends Component {
    /**
     * Affiche le niveau, sans couleur : elle est réservée aux familles d'exercices.
     *
     * @return {string} HTML.
     */
    render() {
        const level = this.getAttribute('level');
        return `<span class="lvb">${LEVEL_LABELS[level]}</span>`;
    }
}

defineComponent('m-level-badge', LevelBadge);
