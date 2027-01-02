/**
 * @file Thème d'automatismes : ses savoir-faire et leurs méthodes.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import {
    AUTOMATISM_SKILLS,
    getAutomatismTheme,
    renderThemeIcon,
} from '../../content/automatisms.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import {
    countAcquired,
    SESSION_LENGTH,
    startAutomatisms,
} from '../../learning/automatism-series.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderText } from '../../math/rich-text.js';

/** Écran d'un thème. */
class AutomatismThemeScreen extends Component {
    /**
     * Retient le thème ouvert.
     *
     * @return {void}
     */
    onMount() {
        this.theme = getAutomatismTheme(store.get('route').options.id);
    }

    /**
     * Affiche les savoir-faire, chacun avec sa méthode rapide.
     *
     * @return {string} HTML.
     */
    render() {
        const { id, name } = this.theme;
        const skills = AUTOMATISM_SKILLS.filter(({ chapter }) => chapter === id);
        return `
            ${renderHeading(renderThemeIcon(id) + name)}
            ${renderButton(`${SESSION_LENGTH} questions sur ce thème`, 'startTheme')}
            <m-drill-history theme="${id}"></m-drill-history>
            <h2>Savoir-faire et méthodes</h2>
            ${joinHtml(skills, (skill) => this.renderSkill(skill))}
            ${renderButton('Tous les thèmes', 'showThemes', 'alt')}`;
    }

    /**
     * Affiche un savoir-faire.
     *
     * @param {import('../../content/automatisms.js').AutomatismSkill} skill Savoir-faire.
     * @return {string} HTML.
     */
    renderSkill({ id, name, method }) {
        const { acquired, total } = countAcquired({ skill: id });
        return `
            <section class="skill">
                <h3>${name}</h3>
                <p>${renderText(method)}</p>
                <div class="skill-end">
                    <small>${acquired} sur ${total} ${pluralize(acquired, 'retenu')}</small>
                    <button class="fc" data-action="startSkill" data-skill="${id}">S’entraîner</button>
                </div>
            </section>`;
    }

    /**
     * Démarre une séance sur le thème.
     *
     * @return {void}
     */
    startTheme() {
        startInstead(WORK_KINDS.SERIES, () => startAutomatisms({ theme: this.theme.id }));
    }

    /**
     * Démarre une séance sur un savoir-faire.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    startSkill(button) {
        const { skill } = button.dataset;
        startInstead(WORK_KINDS.SERIES, () => startAutomatisms({ skill }));
    }

    /**
     * Revient à la liste des thèmes.
     *
     * @return {void}
     */
    showThemes() {
        navigate('automatisms');
    }
}

defineComponent('m-automatism-theme-screen', AutomatismThemeScreen);
