/**
 * @file Écran « Exercices » : une leçon, une difficulté, une durée.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { READY_CHAPTERS } from '../../content/chapters.js';
import { createFilters } from '../../content/filters.js';
import { getSheetExercises, SHEETS } from '../../content/sheets.js';
import { isLong } from '../../content/exercises.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_NAMES, LEVEL_STARS, LEVELS } from '../../core/constants.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { getFilters, planSession, startFilteredSeries } from '../../learning/free-series.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';

/** Durées proposées, en minutes. */
const DURATIONS = [10, 20, 30];

const DEFAULT_DURATION = 20;

/**
 * Écran « Exercices ». Rien ne change dans la série en cours tant qu'on n'a pas touché
 * « Commencer ».
 */
class ChooseScreen extends Component {
    static slices = ['draftFilters'];

    /**
     * Part du dernier choix. Des compétences choisies ailleurs n'ont pas de réglage ici : on les
     * oublie, pour que l'écran montre tout ce qui compte.
     *
     * @return {void}
     */
    onMount() {
        const filters = getFilters();
        store.set('draftFilters', {
            ...filters,
            skill: [],
            chapter: filters.chapter.slice(0, 1),
            level: filters.level.slice(0, 1),
            minutes: DURATIONS.includes(filters.minutes) ? filters.minutes : DEFAULT_DURATION,
        });
    }

    /**
     * Affiche les trois choix, puis les raccourcis.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            <m-practice-tabs></m-practice-tabs>
            <m-running-work kinds="series"></m-running-work>
            <div class="pick">
                ${this.renderPlaces()}
                ${this.renderLevels()}
                ${this.renderDurations()}
                ${this.renderLongChoice()}
                ${this.renderStart()}
            </div>
            <h3 class="sub">Ou directement</h3>
            <m-quick-start></m-quick-start>`;
    }

    /**
     * Affiche la liste des chapitres et de leurs leçons.
     *
     * @return {string} HTML.
     */
    renderPlaces() {
        const { chapter, sheet } = store.get('draftFilters');
        const selected = sheet.length ? `sheet:${sheet[0]}` : `chapter:${chapter[0] || ''}`;
        const renderPlace = (value, name) =>
            `<option value="${value}" ${value === selected ? 'selected' : ''}>${name}</option>`;
        const groups = joinHtml(READY_CHAPTERS, ({ id, name }) => {
            const lessons = SHEETS.filter((item) => item.chapter === id);
            return `
                <optgroup label="${name}">
                    ${renderPlace(`chapter:${id}`, `${name} : tout`)}
                    ${joinHtml(lessons, (lesson) => renderPlace(`sheet:${lesson.id}`, lesson.title))}
                </optgroup>`;
        });
        return `
            <div>
                <label for="place">Leçon</label>
                <select id="place" data-on-change="choosePlace">
                    ${renderPlace('chapter:', 'Tous les chapitres')}
                    ${groups}
                </select>
            </div>`;
    }

    /**
     * Affiche une rangée de boutons, dont un seul est choisi.
     *
     * @param {string} name Titre.
     * @param {string} action Méthode appelée.
     * @param {{value: (string|number), html: string}[]} choices Choix.
     * @param {string|number} selected Valeur choisie.
     * @return {string} HTML.
     */
    renderSegments(name, action, choices, selected) {
        const buttons = joinHtml(
            choices,
            ({ value, html }) =>
                `<button data-action="${action}" data-value="${value}" aria-pressed="${value === selected}">${html}</button>`,
        );
        return `<fieldset><legend>${name}</legend><div class="seg">${buttons}</div></fieldset>`;
    }

    /**
     * Affiche les difficultés.
     *
     * @return {string} HTML.
     */
    renderLevels() {
        const levels = LEVELS.map((level) => ({
            value: level,
            html: `${LEVEL_STARS[level]}<small>${LEVEL_NAMES[level]}</small>`,
        }));
        const [selected = ''] = store.get('draftFilters').level;
        const choices = [{ value: '', html: 'Toutes' }, ...levels];
        return this.renderSegments('Difficulté', 'chooseLevel', choices, selected);
    }

    /**
     * Affiche les durées.
     *
     * @return {string} HTML.
     */
    renderDurations() {
        const choices = DURATIONS.map((value) => ({ value, html: `${value} min` }));
        const { minutes } = store.get('draftFilters');
        return this.renderSegments('Temps disponible', 'chooseDuration', choices, minutes);
    }

    /**
     * Propose de finir par un exercice long, si le choix en a. Une leçon qui n'a que cela le dit.
     *
     * @return {string} HTML.
     */
    renderLongChoice() {
        const filters = store.get('draftFilters');
        const lesson = SHEETS.find(({ id }) => id === filters.sheet[0]);
        if (lesson && getSheetExercises(lesson).every(isLong)) {
            return '<p class="plan-text">Cette leçon n’a que des problèmes ou des démonstrations.</p>';
        }
        const { longCount } = planSession({ ...filters, withLong: true });
        return `
            <label class="tick">
                <input type="checkbox" data-on-change="toggleLong"
                    ${filters.withLong && longCount ? 'checked' : ''} ${longCount ? '' : 'disabled'}>
                Finir par un problème ou une démonstration
            </label>`;
    }

    /**
     * Annonce la séance et permet de la commencer.
     *
     * @return {string} HTML.
     */
    renderStart() {
        const { shortCount, longCount } = planSession(store.get('draftFilters'));
        const parts = [
            shortCount && `${shortCount} ${pluralize(shortCount, 'exercice')}`,
            longCount && `${longCount} ${pluralize(longCount, 'exercice long', 'exercices longs')}`,
        ];
        const summary = parts.filter(Boolean).join(', puis ');
        return `
            <div>
                <p class="plan-text" role="status">${summary || 'Aucun exercice à cette difficulté dans cette leçon.'}</p>
                <button class="next" data-action="start" ${summary ? '' : 'disabled'}>Commencer</button>
            </div>`;
    }

    /**
     * Change le choix en gardant la position dans la page et l'élément sélectionné.
     *
     * @param {Object} changes Critères à changer.
     * @param {string} focusSelector Élément à sélectionner après l'affichage.
     * @return {void}
     */
    changeFilters(changes, focusSelector) {
        const scroll = scrollY;
        store.patch('draftFilters', changes);
        scrollTo(0, scroll);
        this.find(focusSelector).focus({ preventScroll: true });
    }

    /**
     * Choisit tout, un chapitre ou une leçon.
     *
     * @param {HTMLSelectElement} select Liste.
     * @return {void}
     */
    choosePlace(select) {
        const [key, id] = select.value.split(':');
        this.changeFilters({ chapter: [], sheet: [], [key]: id ? [id] : [] }, '#place');
    }

    /**
     * Choisit une difficulté, ou toutes.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    chooseLevel(button) {
        const { value } = button.dataset;
        const selector = `[data-action="chooseLevel"][data-value="${value}"]`;
        this.changeFilters({ level: value ? [value] : [] }, selector);
    }

    /**
     * Choisit une durée.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    chooseDuration(button) {
        const minutes = Number(button.dataset.value);
        this.changeFilters({ minutes }, `[data-action="chooseDuration"][data-value="${minutes}"]`);
    }

    /**
     * Ajoute ou retire l'exercice long de la fin.
     *
     * @param {HTMLInputElement} input Case.
     * @return {void}
     */
    toggleLong(input) {
        this.changeFilters({ withLong: input.checked }, '.tick input');
    }

    /**
     * Enregistre le choix et démarre une série.
     *
     * @return {void}
     */
    start() {
        const filters = createFilters(store.get('draftFilters'));
        startInstead(WORK_KINDS.SERIES, () => startFilteredSeries(filters));
    }
}

defineComponent('m-choose-screen', ChooseScreen);
