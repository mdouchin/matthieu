/**
 * @file Exercices acquis par compétence, dans un volet par chapitre.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { READY_CHAPTERS } from '../../content/chapters.js';
import { EXERCISES } from '../../content/exercises.js';
import { renderFamilyIcon } from '../../content/families.js';
import { createFilters, matchesFilters } from '../../content/filters.js';
import { SKILL_GROUPS } from '../../content/skills.js';
import { Component, defineComponent } from '../../core/component.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { getFilters, startFilteredSeries } from '../../learning/free-series.js';
import { isAcquired } from '../../learning/progress.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';

/**
 * Affiche la jauge de plusieurs compétences réunies.
 *
 * @param {string} label Nom.
 * @param {string[]} skills Compétences.
 * @param {string} [options] Attributs de plus pour la jauge.
 * @return {string} HTML.
 */
function renderMeter(label, skills, options = '') {
    const exercises = EXERCISES.filter(({ skill }) => skills.includes(skill));
    const acquiredCount = exercises.filter(isAcquired).length;
    return `<m-meter label="${label}" value="${acquiredCount}" max="${exercises.length}" ${options}></m-meter>`;
}

/** Compétences par chapitre : <m-skill-progress></m-skill-progress>. */
class SkillProgress extends Component {
    /**
     * Affiche un volet par chapitre. Ceux que l'on a ouverts le restent quand on revient.
     *
     * @return {string} HTML.
     */
    render() {
        return joinHtml(READY_CHAPTERS, ({ id, name }) => {
            const groups = SKILL_GROUPS.filter(({ chapter }) => chapter === id);
            const skills = groups.flatMap((group) => Object.keys(group.skills));
            return `
                <details class="fold" ${store.get('openPanels')[id] ? 'open' : ''}>
                    <summary class="meter" data-action="togglePanel" data-chapter="${id}">
                        ${renderMeter(name, skills, 'percent')}
                    </summary>
                    ${joinHtml(groups, (group) => this.renderGroup(group))}
                </details>`;
        });
    }

    /**
     * Affiche un groupe de compétences, avec son total.
     *
     * @param {import('../../content/skills.js').SkillGroup} group Groupe.
     * @return {string} HTML.
     */
    renderGroup({ name, family, skills }) {
        const meters = joinHtml(
            Object.entries(skills),
            ([skill, skillName]) => `
                <button class="meter" data-action="practiseSkill" data-skill="${skill}">
                    ${renderMeter(skillName, [skill])}
                </button>`,
        );
        return `
            <div class="grp f-${family}">
                <h3 class="meter total">
                    ${renderFamilyIcon(family)}${renderMeter(name, Object.keys(skills))}
                </h3>
                ${meters}
            </div>`;
    }

    /**
     * Retient si un volet est ouvert. Le navigateur l'ouvre ou le ferme lui-même, juste après.
     *
     * @param {HTMLElement} summary Titre touché.
     * @return {void}
     */
    togglePanel(summary) {
        const isOpen = !summary.parentElement.open;
        store.patch('openPanels', { [summary.dataset.chapter]: isOpen });
    }

    /**
     * Démarre une série sur une compétence, au niveau déjà choisi si c'est possible.
     *
     * @param {HTMLElement} button Ligne touchée.
     * @return {void}
     */
    practiseSkill(button) {
        const filters = createFilters({ level: getFilters().level, skill: [button.dataset.skill] });
        if (!EXERCISES.some((exercise) => matchesFilters(exercise, filters))) {
            filters.level = [];
        }
        startInstead(WORK_KINDS.SERIES, () => startFilteredSeries(filters));
    }
}

defineComponent('m-skill-progress', SkillProgress);
