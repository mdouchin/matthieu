/**
 * @file Écran « À retenir » : les formules et les propriétés d'un chapitre, leçon par leçon.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderButton } from '../../components/markup.js';
import { getChapter } from '../../content/chapters.js';
import { FORMULAS } from '../../content/exercises.js';
import { isProperty, writeEquality } from '../../content/formulas.js';
import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { startPractice } from '../../learning/free-series.js';
import { renderText } from '../../math/rich-text.js';

/**
 * Affiche une formule, ou une propriété avec sa réponse.
 *
 * @param {import('../../content/formulas.js').Formula} formula Formule.
 * @return {string} HTML.
 */
function renderFormulaCard(formula) {
    const { name, question, answer, note } = formula;
    const content = isProperty(formula) ? answer : writeEquality(formula, answer);
    return `
        <div class="recall">
            <p>${renderText(name || question)}</p>
            <p class="recall-main">${renderText(content)}</p>
            <p class="small mut">${renderText(note)}</p>
        </div>`;
}

/** Résumé d'un chapitre, à relire avant un contrôle. */
class SummaryScreen extends Component {
    /**
     * Retient le chapitre et ses formules.
     *
     * @return {void}
     */
    onMount() {
        this.chapter = getChapter(store.get('route').options.chapter);
        this.formulas = FORMULAS.filter(({ chapter }) => chapter === this.chapter.id);
    }

    /**
     * Affiche les formules sous le titre de leur leçon.
     *
     * @return {string} HTML.
     */
    render() {
        const lessons = joinHtml(SHEETS, ({ id, title }) => {
            const formulas = this.formulas.filter(({ sheet }) => sheet === id);
            return formulas.length
                ? `<h3>${title}</h3>${joinHtml(formulas, renderFormulaCard)}<m-sheet-link sheet="${id}"></m-sheet-link>`
                : '';
        });
        return `
            <button class="back" data-action="showPath">‹ Parcours</button>
            <h2 class="top">${this.chapter.name}</h2>
            <p class="small mut">Tout ce qu’il faut savoir par cœur dans ce chapitre.</p>
            ${renderButton('Me tester de mémoire', 'practise')}
            ${lessons}`;
    }

    /**
     * Revient au parcours, sur ce chapitre.
     *
     * @return {void}
     */
    showPath() {
        store.set('pathChapter', this.chapter.id);
        navigate('path');
    }

    /**
     * Interroge sur les formules du chapitre, sans modèle.
     *
     * @return {void}
     */
    practise() {
        startInstead(WORK_KINDS.SERIES, () =>
            startPractice(this.formulas, `À retenir · ${this.chapter.name}`),
        );
    }
}

defineComponent('m-summary-screen', SummaryScreen);
