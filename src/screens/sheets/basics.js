/**
 * @file Aide-mémoire : ce qu'il faut savoir avant la première.
 * @author Michaël Douchin
 * @date 2027-01-02
 * @license GPL-3.0-or-later
 */

import { renderBlocks } from '../../components/blocks.js';
import { renderButton } from '../../components/markup.js';
import { BASICS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { startAutomatisms } from '../../learning/automatism-series.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';

/** Thème d'automatismes qui exerce cet aide-mémoire. */
const THEME = 'bases';

/**
 * Nomme le volet d'une partie, pour le retenir.
 *
 * @param {string} rank Rang de la partie.
 * @return {string} Nom.
 */
function getPanelName(rank) {
    return `bases:${rank}`;
}

/**
 * Déplie des parties, et replie les autres.
 *
 * @param {import('../../content/sheets.js').BasicsPart[]} parts Parties à déplier.
 * @return {Object<string, boolean>} Volets, à ajouter à la tranche `openPanels`.
 */
export function listBasicsPanels(parts) {
    return Object.fromEntries(
        BASICS.map((part, rank) => [getPanelName(rank), parts.includes(part)]),
    );
}

/** Aide-mémoire, une partie par volet. */
class BasicsScreen extends Component {
    /**
     * Retient d'où l'on vient.
     *
     * @return {void}
     */
    onMount() {
        this.isFromAutomatisms = store.get('route').options.from === 'automatisms';
    }

    /**
     * Affiche les parties. La première est ouverte tant que l'on n'y a pas touché.
     *
     * @return {string} HTML.
     */
    render() {
        const panels = store.get('openPanels');
        const parts = joinHtml(BASICS, ({ title, blocks }, rank) => {
            const isOpen = panels[getPanelName(rank)] ?? rank === 0;
            return `
                <details class="fold" ${isOpen ? 'open' : ''}>
                    <summary class="meter" data-action="togglePanel" data-rank="${rank}"><b>${title}</b></summary>
                    ${renderBlocks(blocks)}
                </details>`;
        });
        return `
            <button class="back" data-action="goBack">‹ ${this.isFromAutomatisms ? 'Automatismes' : 'Toutes les fiches'}</button>
            <h2 class="ftitle">À savoir avant de commencer</h2>
            <p>Ces formules viennent du collège et de la seconde. Elles servent dans tous les chapitres.</p>
            ${parts}
            ${renderButton('M’entraîner sur ces bases', 'practise')}`;
    }

    /**
     * Retient si un volet est ouvert. Le navigateur l'ouvre ou le ferme lui-même, juste après.
     *
     * @param {HTMLElement} summary Titre du volet.
     * @return {void}
     */
    togglePanel(summary) {
        const isOpen = !summary.parentElement.open;
        store.patch('openPanels', { [getPanelName(summary.dataset.rank)]: isOpen });
    }

    /**
     * Pose des questions rapides sur ces formules.
     *
     * @return {void}
     */
    practise() {
        startInstead(WORK_KINDS.SERIES, () => startAutomatisms({ theme: THEME }));
    }

    /**
     * Revient aux fiches ou aux automatismes.
     *
     * @return {void}
     */
    goBack() {
        navigate(this.isFromAutomatisms ? 'automatisms' : 'sheets');
    }
}

defineComponent('m-basics-screen', BasicsScreen);
