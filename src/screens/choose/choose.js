/**
 * @file Écran « S’exercer » : niveau et compétences.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderChip } from '../../components/markup.js';
import { READY_CHAPTERS } from '../../content/chapters.js';
import { EXERCISES } from '../../content/exercises.js';
import {
    createFilters,
    describeFilters,
    FILTER_VALUES,
    matchesFilters,
} from '../../content/filters.js';
import { renderFamilyIcon } from '../../content/families.js';
import { SKILL_GROUPS } from '../../content/skills.js';
import { Component, defineComponent } from '../../core/component.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { getFilters, startFilteredSeries } from '../../learning/free-series.js';

/**
 * Écran « S'entraîner » : niveau et compétences. Rien ne change dans la série
 * en cours tant qu'on n'a pas touché « Commencer ».
 */
class ChooseScreen extends Component {
    static slices = ['draftFilters'];

    /**
     * Part du dernier choix enregistré.
     *
     * @return {void}
     */
    onMount() {
        store.set('draftFilters', getFilters());
    }

    /**
     * Affiche tous les critères et le bouton « Commencer ».
     *
     * @return {string} HTML.
     */
    render() {
        const filters = store.get('draftFilters');
        const skillCounts = this.countByValue('skill');
        const shownChapters = READY_CHAPTERS.filter(
            ({ id }) => !filters.chapter.length || filters.chapter.includes(id),
        );
        const groups = joinHtml(shownChapters, ({ id, name }) =>
            this.renderChapterSkills(id, name, skillCounts),
        );
        return `
            <m-practice-tabs></m-practice-tabs>
            <m-quick-start></m-quick-start>
            <h2>Composer une série</h2>
            ${this.renderChapters()}
            <h3 class="sub">Niveau</h3>
            ${this.renderChips('level')}
            ${groups}
            ${this.renderStartBar(filters)}`;
    }

    /**
     * Compte les exercices que donnerait chaque valeur d'un critère, avec le reste du choix.
     *
     * @param {string} key Critère.
     * @return {Object<string, number>} Nombre d'exercices par valeur.
     */
    countByValue(key) {
        const draft = store.get('draftFilters');
        // changer de chapitre retire les compétences de l'ancien : elles ne comptent pas ici
        const filters = key === 'chapter' ? { ...draft, skill: [] } : draft;
        const counts = {};
        for (const exercise of EXERCISES) {
            if (matchesFilters(exercise, filters, key)) {
                counts[exercise[key]] = (counts[exercise[key]] || 0) + 1;
            }
        }
        return counts;
    }

    /**
     * Affiche les puces d'un critère.
     *
     * @param {string} key Critère.
     * @param {string[]} [values] Valeurs à montrer, par défaut toutes.
     * @param {Object<string, number>} [counts] Nombre d'exercices par valeur.
     * @return {string} HTML.
     */
    renderChips(key, values = Object.keys(FILTER_VALUES[key]), counts = this.countByValue(key)) {
        const selected = store.get('draftFilters')[key];
        const chips = joinHtml(values, (value) => {
            const count = counts[value] || 0;
            const isPressed = selected.includes(value);
            return renderChip({
                label: `${FILTER_VALUES[key][value]} <small>${count}</small>`,
                action: 'toggleValue',
                value,
                isPressed,
                attributes: `data-key="${key}" ${count || isPressed ? '' : 'disabled'}`,
            });
        });
        return `<div class="chips">${chips}</div>`;
    }

    /**
     * Affiche les compétences d'un chapitre.
     *
     * @param {string} id Chapitre.
     * @param {string} name Nom du chapitre.
     * @param {Object<string, number>} counts Nombre d'exercices par compétence.
     * @return {string} HTML.
     */
    renderChapterSkills(id, name, counts) {
        const groups = joinHtml(SKILL_GROUPS, (group, index) =>
            group.chapter === id ? this.renderSkillGroup(group, index, counts) : '',
        );
        return `<h3 class="sub">Compétences : ${name}</h3>${groups}`;
    }

    /**
     * Affiche un groupe de compétences.
     *
     * @param {{name: string, skills: Object}} group Groupe.
     * @param {number} index Rang du groupe.
     * @param {Object<string, number>} counts Nombre d'exercices par compétence.
     * @return {string} HTML.
     */
    renderSkillGroup(group, index, counts) {
        const skills = Object.keys(group.skills);
        const label = this.isGroupSelected(skills) ? 'Aucun' : 'Tout';
        return `
            <div class="grp f-${group.family}">
                <div class="gh">
                    <h3>${renderFamilyIcon(group.family)}${group.name}</h3>
                    <button class="all" data-action="toggleGroup" data-group="${index}">${label}</button>
                </div>
                ${this.renderChips('skill', skills, counts)}
            </div>`;
    }

    /**
     * Dit si toutes les compétences d'un groupe sont choisies.
     *
     * @param {string[]} skills Compétences du groupe.
     * @return {boolean} Vrai si elles le sont toutes.
     */
    isGroupSelected(skills) {
        return skills.every((skill) => store.get('draftFilters').skill.includes(skill));
    }

    /**
     * Affiche le choix du chapitre, s'il y en a plusieurs.
     *
     * @return {string} HTML.
     */
    renderChapters() {
        return READY_CHAPTERS.length > 1
            ? `<h3 class="sub">Chapitre</h3>${this.renderChips('chapter')}`
            : '';
    }

    /**
     * Affiche le résumé du choix et les boutons, toujours visibles en bas de l'écran.
     *
     * @param {Object} filters Choix en cours.
     * @return {string} HTML.
     */
    renderStartBar(filters) {
        const hasExercises = EXERCISES.some((exercise) => matchesFilters(exercise, filters));
        const hasFilters = Object.values(filters).some((values) => values.length > 0);
        return `
            <div class="go">
                <p class="sum">${describeFilters(filters)}</p>
                <div class="two">
                    <button class="next alt" data-action="clear" ${hasFilters ? '' : 'disabled'}>Effacer</button>
                    <button class="next" data-action="start" ${hasExercises ? '' : 'disabled'}>
                        ${hasExercises ? 'Commencer' : 'Aucun exercice'}
                    </button>
                </div>
            </div>`;
    }

    /**
     * Change le choix en gardant la position dans la page et le bouton sélectionné.
     *
     * @param {Object} changes Critères à changer.
     * @param {string} [focusSelector] Bouton à sélectionner après l'affichage.
     * @return {void}
     */
    changeFilters(changes, focusSelector) {
        const scroll = scrollY;
        store.patch('draftFilters', changes);
        scrollTo(0, scroll);
        const button = focusSelector ? this.find(focusSelector) : null;
        if (button) {
            button.focus({ preventScroll: true });
        }
    }

    /**
     * Ajoute ou retire une valeur.
     *
     * @param {HTMLElement} button Puce touchée.
     * @return {void}
     */
    toggleValue(button) {
        const { key, value } = button.dataset;
        const values = store.get('draftFilters')[key];
        const newValues = values.includes(value)
            ? values.filter((other) => other !== value)
            : [...values, value];
        const changes = { [key]: newValues };
        if (key === 'chapter' && newValues.length) {
            // les compétences d'un chapitre retiré ne sont plus à l'écran
            const skills = SKILL_GROUPS.filter(({ chapter }) => newValues.includes(chapter));
            const isShown = (skill) => skills.some((group) => skill in group.skills);
            changes.skill = store.get('draftFilters').skill.filter(isShown);
        }
        this.changeFilters(changes, `[data-key="${key}"][data-value="${value}"]`);
    }

    /**
     * Choisit ou retire tout un groupe de compétences.
     *
     * @param {HTMLElement} button Bouton « Tout » ou « Aucun ».
     * @return {void}
     */
    toggleGroup(button) {
        const { group } = button.dataset;
        const skills = Object.keys(SKILL_GROUPS[group].skills);
        const others = store.get('draftFilters').skill.filter((skill) => !skills.includes(skill));
        const newSkills = this.isGroupSelected(skills) ? others : [...others, ...skills];
        this.changeFilters({ skill: newSkills }, `[data-group="${group}"]`);
    }

    /**
     * Efface tout le choix.
     *
     * @return {void}
     */
    clear() {
        this.changeFilters(createFilters());
    }

    /**
     * Enregistre le choix et démarre une série.
     *
     * @return {void}
     */
    start() {
        startFilteredSeries(store.get('draftFilters'));
    }
}

defineComponent('m-choose-screen', ChooseScreen);
