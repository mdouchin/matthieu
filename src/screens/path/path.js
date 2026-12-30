/**
 * @file Écran « Parcours » : les leçons d'un chapitre et leurs étapes.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton, renderChip } from '../../components/markup.js';
import { CHAPTERS, getChapter, READY_CHAPTERS } from '../../content/chapters.js';
import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { getDailySettings } from '../../learning/daily-settings.js';
import { findNextLesson, getLessonStatus, STATUS, STATUS_NAMES } from '../../learning/path.js';

/** Carte d'un chapitre, leçon par leçon. */
class PathScreen extends Component {
    static slices = ['pathChapter'];

    /**
     * Affiche le chapitre choisi.
     *
     * @return {string} HTML.
     */
    render() {
        const chapter = this.getChapterId();
        const sheets = SHEETS.filter((sheet) => sheet.chapter === chapter);
        const next = findNextLesson(chapter);
        const lessons = joinHtml(
            sheets,
            (sheet) =>
                `<m-path-lesson sheet="${sheet.id}" ${sheet === next ? 'open' : ''}></m-path-lesson>`,
        );
        const coming = CHAPTERS.filter(({ isReady }) => !isReady).map(({ name }) => name);
        return `
            <div class="chips above">${this.renderChapters(chapter)}</div>
            ${this.renderSummary(sheets)}
            <m-path-check chapter="${chapter}"></m-path-check>
            ${renderButton('À retenir : toutes les formules', 'openSummary', 'alt')}
            <div class="plessons">${lessons}</div>
            ${renderButton('Devoir blanc du chapitre', 'openExam', 'alt')}
            ${renderButton('Chercher dans toutes les fiches', 'openSheets', 'alt')}
            ${coming.length ? `<h2>À venir</h2><p class="small mut">${coming.join(' · ')}</p>` : ''}`;
    }

    /**
     * Donne le chapitre à montrer : le dernier choisi, sinon celui de la leçon à travailler.
     *
     * @return {string} Chapitre.
     */
    getChapterId() {
        const next = findNextLesson(getDailySettings().chapter);
        const [first] = READY_CHAPTERS;
        return store.get('pathChapter') || (next ? next.chapter : first.id);
    }

    /**
     * Affiche le choix du chapitre.
     *
     * @param {string} current Chapitre montré.
     * @return {string} HTML.
     */
    renderChapters(current) {
        return joinHtml(READY_CHAPTERS, ({ id, name }) =>
            renderChip({
                label: name,
                action: 'chooseChapter',
                value: id,
                isPressed: id === current,
            }),
        );
    }

    /**
     * Compte les leçons acquises, et explique les couleurs.
     *
     * @param {import('../../content/sheets.js').Sheet[]} sheets Leçons du chapitre.
     * @return {string} HTML.
     */
    renderSummary(sheets) {
        const count = sheets.filter(({ id }) => getLessonStatus(id) === STATUS.DONE).length;
        const legend = joinHtml(
            [STATUS.DONE, STATUS.STARTED, STATUS.FRAGILE, STATUS.TODO],
            (status) => `<span><i class="st-${status}"></i>${STATUS_NAMES[status]}</span>`,
        );
        return `
            <h2 class="top">${getChapter(sheets[0].chapter).name}</h2>
            <p class="small mut">${count} ${pluralize(count, 'leçon acquise', 'leçons acquises')} sur ${sheets.length}</p>
            <p class="plegend pdots">${legend}</p>`;
    }

    /**
     * Montre un autre chapitre.
     *
     * @param {HTMLElement} button Puce touchée.
     * @return {void}
     */
    chooseChapter(button) {
        const { value } = button.dataset;
        store.set('pathChapter', value);
        this.find(`[data-action="chooseChapter"][data-value="${value}"]`).focus();
    }

    /**
     * Présente le devoir blanc du chapitre.
     *
     * @return {void}
     */
    openExam() {
        navigate('examIntro', { chapter: this.getChapterId() });
    }

    /**
     * Ouvre le résumé du chapitre.
     *
     * @return {void}
     */
    openSummary() {
        navigate('summary', { chapter: this.getChapterId() });
    }

    /**
     * Ouvre la recherche dans les fiches.
     *
     * @return {void}
     */
    openSheets() {
        navigate('sheets');
    }
}

defineComponent('m-path-screen', PathScreen);
