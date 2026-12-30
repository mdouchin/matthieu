/**
 * @file Réglages de la séance : chapitre, niveau, durée, exercice long, objectif.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderChip } from '../../components/markup.js';
import { getChapter } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_NAMES, LEVELS } from '../../core/constants.js';
import { store } from '../../core/state.js';
import { capitalize, joinHtml } from '../../core/text.js';
import {
    changeDailySettings,
    CHAPTER_CHOICES,
    getDailyLevel,
    getDailySettings,
    SESSION_SIZES,
    PROBLEM_CHOICES,
    WEEKLY_GOALS,
} from '../../learning/daily-settings.js';

/** Réglages de la séance : niveau, durée, exercice long, objectif. */
class DailySettings extends Component {
    /**
     * Affiche les réglages dans un volet.
     *
     * @return {string} HTML.
     */
    render() {
        const { chapter, size, problems, goal } = getDailySettings();
        const isOpen = store.get('openPanels').dailySettings;
        return `
            <details ${isOpen ? 'open' : ''}>
                <summary>Régler ma séance</summary>
                <h3>Chapitre</h3>
                ${this.renderChoices('chapter', CHAPTER_CHOICES, chapter)}
                <h3>Niveau</h3>
                ${this.renderChoices('level', LEVELS, getDailyLevel())}
                <h3>Durée</h3>
                ${this.renderChoices('size', Object.keys(SESSION_SIZES), size)}
                <h3>Un problème à la fin</h3>
                ${this.renderChoices('problems', PROBLEM_CHOICES, problems)}
                <h3>Jours par semaine</h3>
                ${this.renderChoices('goal', WEEKLY_GOALS, goal)}
            </details>`;
    }

    /**
     * Retient si le volet est ouvert, car changer un réglage redessine l'écran.
     *
     * @return {void}
     */
    afterRender() {
        const panel = this.find('details');
        panel.addEventListener('toggle', () => {
            store.patch('openPanels', { dailySettings: panel.open });
        });
    }

    /**
     * Affiche les valeurs possibles d'un réglage.
     *
     * @param {string} setting Nom du réglage.
     * @param {string[]} values Valeurs possibles.
     * @param {string} current Valeur actuelle.
     * @return {string} HTML.
     */
    renderChoices(setting, values, current) {
        const chips = joinHtml(values, (value) =>
            renderChip({
                label: this.getLabel(setting, value),
                action: 'change',
                value,
                isPressed: value === current,
                attributes: `data-setting="${setting}"`,
            }),
        );
        return `<div class="chips">${chips}</div>`;
    }

    /**
     * Nomme une valeur.
     *
     * @param {string} setting Nom du réglage.
     * @param {string} value Valeur.
     * @return {string} Nom.
     */
    getLabel(setting, value) {
        const chapter = setting === 'chapter' && getChapter(value);
        return chapter ? chapter.name : LEVEL_NAMES[value] || capitalize(value);
    }

    /**
     * Change un réglage, puis rend le clavier au même bouton.
     *
     * @param {HTMLElement} button Puce touchée.
     * @return {void}
     */
    change(button) {
        const { setting, value } = button.dataset;
        changeDailySettings({ [setting]: value });
        const newButton = document.querySelector(
            `m-daily-settings [data-setting="${setting}"][data-value="${value}"]`,
        );
        if (newButton) {
            newButton.focus({ preventScroll: true });
        }
    }
}

defineComponent('m-daily-settings', DailySettings);
