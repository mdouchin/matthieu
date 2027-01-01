/**
 * @file Choix d’un niveau, ou de tous.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { LEVEL_LABELS, LEVELS } from '../core/constants.js';
import { joinHtml } from '../core/text.js';
import { renderChip } from './markup.js';

/**
 * Choix d'un niveau, ou de tous.
 *
 * Props : `level` (niveau choisi, vide pour tous), `counts` (nombre affiché à côté de chaque
 * niveau, facultatif), `levels` (niveaux proposés, par défaut tous) et `onSelect`, qui reçoit
 * le niveau.
 */
class LevelFilter extends Component {
    /**
     * Affiche une puce par niveau.
     *
     * @return {string} HTML.
     */
    render() {
        const { level: selectedLevel = '', counts, levels = LEVELS } = this.props;
        const chips = joinHtml(['', ...levels], (level) => {
            const count = counts ? ` <small>${counts[level]}</small>` : '';
            return renderChip({
                label: `${LEVEL_LABELS[level] || 'Tous'}${count}`,
                action: 'select',
                value: level,
                isPressed: level === selectedLevel,
            });
        });
        return `<div class="chips lvf">${chips}</div>`;
    }

    /**
     * Retient le niveau touché.
     *
     * @param {HTMLElement} button Puce.
     * @return {void}
     */
    select(button) {
        const level = button.dataset.value;
        this.setProps({ level });
        this.find(`[data-value="${level}"]`).focus();
        this.props.onSelect(level);
    }
}

defineComponent('m-level-filter', LevelFilter);
