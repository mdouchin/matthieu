/**
 * @file Onglet « Automatismes » : la séance du jour, puis les thèmes.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { renderChip } from '../../components/markup.js';
import { renderRow } from '../../components/row.js';
import { getPace } from '../../components/drill-history.js';
import { AUTOMATISM_GROUPS, AUTOMATISM_THEMES } from '../../content/automatism-themes.js';
import { renderThemeIcon } from '../../content/automatisms.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import {
    countAcquired,
    getTodayDrill,
    SESSION_LENGTH,
    startAutomatisms,
} from '../../learning/automatism-series.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';

/** Écran des automatismes. */
class AutomatismsScreen extends Component {
    static slices = ['isTypingAutomatisms'];

    /**
     * Affiche la séance du jour, le réglage et les thèmes.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            <m-running-work kinds="series"></m-running-work>
            ${this.renderToday()}
            <m-drill-history></m-drill-history>
            ${this.renderMode()}
            ${renderRow('openBasics', 'À savoir avant de commencer', 'L’aide-mémoire : carrés, puissances, aires…', 'cours')}
            ${joinHtml(AUTOMATISM_GROUPS, (group) => this.renderGroup(group))}`;
    }

    /**
     * Affiche la séance du jour, à faire ou déjà faite.
     *
     * @return {string} HTML.
     */
    renderToday() {
        const drill = getTodayDrill();
        const details = drill
            ? `Aujourd’hui : ${drill.correct} sur ${drill.count}, ${getPace(drill)} s par question.`
            : `${SESSION_LENGTH} questions de tête, sans calculatrice. Trois minutes suffisent.`;
        return `
            <section class="today">
                <h2>${drill ? 'Séance du jour faite\u00a0✓' : 'Séance du jour'}</h2>
                <p>${details}</p>
                <button class="next" data-action="start">${drill ? 'En faire une autre' : 'Commencer'}</button>
            </section>`;
    }

    /**
     * Affiche le choix de la façon de répondre.
     *
     * @return {string} HTML.
     */
    renderMode() {
        const isTyping = store.get('isTypingAutomatisms');
        const chips = [
            { label: 'choisir', value: 'choose', isPressed: !isTyping },
            { label: 'taper', value: 'type', isPressed: isTyping },
        ].map((chip) => renderChip({ ...chip, action: 'setMode' }));
        return `<div class="chips modes" role="group" aria-label="Façon de répondre"><span>Réponses à</span>${chips.join('')}</div>`;
    }

    /**
     * Affiche les thèmes d'un groupe.
     *
     * @param {{id: string, name: string}} group Groupe.
     * @return {string} HTML.
     */
    renderGroup({ id, name }) {
        const themes = AUTOMATISM_THEMES.filter(({ group }) => group === id);
        return `<h2>${name}</h2><div class="themes">${joinHtml(themes, (theme) => this.renderTheme(theme))}</div>`;
    }

    /**
     * Affiche un thème et sa progression.
     *
     * @param {import('../../content/automatism-themes.js').AutomatismTheme} theme Thème.
     * @return {string} HTML.
     */
    renderTheme({ id, name }) {
        const { acquired, total } = countAcquired({ theme: id });
        return `
            <button class="theme" data-action="openTheme" data-theme="${id}">
                ${renderThemeIcon(id)}
                <b>${name}</b>
                <span class="lb"><i style="width:${(acquired / total) * 100}%"></i></span>
                <small>${acquired} sur ${total} ${pluralize(acquired, 'retenu')}</small>
            </button>`;
    }

    /**
     * Démarre la séance du jour.
     *
     * @return {void}
     */
    start() {
        startInstead(WORK_KINDS.SERIES, () => startAutomatisms());
    }

    /**
     * Choisit entre taper et choisir ses réponses.
     *
     * @param {HTMLElement} button Puce touchée.
     * @return {void}
     */
    setMode(button) {
        store.set('isTypingAutomatisms', button.dataset.value === 'type');
    }

    /**
     * Ouvre l'aide-mémoire.
     *
     * @return {void}
     */
    openBasics() {
        navigate('basics', { from: 'automatisms' });
    }

    /**
     * Ouvre un thème.
     *
     * @param {HTMLElement} button Thème touché.
     * @return {void}
     */
    openTheme(button) {
        navigate('automatismTheme', { id: button.dataset.theme });
    }
}

defineComponent('m-automatisms-screen', AutomatismsScreen);
