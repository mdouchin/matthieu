/**
 * @file Écran « Parcours » : le chemin d'un chapitre, du bilan de départ au devoir.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { READY_CHAPTERS } from '../../content/chapters.js';
import { listChapterSheets } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { getExamDuration } from '../../learning/exam-parts.js';
import { findNextLesson, STATUS, STATUS_MARKS, STATUS_NAMES } from '../../learning/path.js';

/** Chemin d'un chapitre, leçon par leçon. */
class PathScreen extends Component {
    static slices = ['pathChapter'];

    /**
     * Affiche le chapitre choisi.
     *
     * @return {string} HTML.
     */
    render() {
        const chapter = this.getChapterId();
        const current = findNextLesson(chapter);
        const lessons = joinHtml(
            listChapterSheets(chapter),
            (sheet, index) => `
                <m-path-lesson class="tnode" sheet="${sheet.id}" rank="${index + 1}"
                    ${sheet === current ? 'current' : ''}></m-path-lesson>`,
        );
        return `
            <button class="back" data-action="showChapters">‹ Chapitres</button>
            <m-path-here chapter="${chapter}"></m-path-here>
            <div class="duo">
                ${renderButton('Formules', 'openSummary', 'alt')}
                ${renderButton('Fiches', 'openSheets', 'alt')}
            </div>
            <div class="trail">
                <m-path-check class="tnode" chapter="${chapter}"></m-path-check>
                ${lessons}
                <div class="tnode">
                    <button class="plesson" data-action="openExam">
                        <i class="pmark st-todo">⚑</i><span><b>Devoir du chapitre</b><small>${getExamDuration()} minutes, noté sur 20</small></span>
                    </button>
                </div>
            </div>
            ${this.renderLegend()}`;
    }

    /**
     * Donne le chapitre à montrer : le dernier ouvert, sinon le premier à finir.
     *
     * @return {string} Chapitre.
     */
    getChapterId() {
        const next = findNextLesson();
        const [first] = READY_CHAPTERS;
        return store.get('pathChapter') || (next ? next.chapter : first.id);
    }

    /**
     * Explique les marques du chemin.
     *
     * @return {string} HTML.
     */
    renderLegend() {
        const legend = joinHtml(
            [STATUS.DONE, STATUS.STARTED, STATUS.FRAGILE, STATUS.TODO],
            (status) =>
                `<span><i class="pmark tiny st-${status}">${STATUS_MARKS[status] || ''}</i>${STATUS_NAMES[status]}</span>`,
        );
        return `<p class="plegend">${legend}</p>`;
    }

    /**
     * Revient à la liste des chapitres.
     *
     * @return {void}
     */
    showChapters() {
        navigate('home');
    }

    /**
     * Présente le devoir du chapitre.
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
     * Ouvre les fiches, celles du chapitre dépliées.
     *
     * @return {void}
     */
    openSheets() {
        navigate('sheets', { chapter: this.getChapterId() });
    }
}

defineComponent('m-path-screen', PathScreen);
