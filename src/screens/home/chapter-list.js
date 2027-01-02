/**
 * @file Liste des chapitres, avec l'avancement de chacun.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderChapterBar } from '../../components/chapter-bar.js';
import { renderChapterIcon } from '../../content/chapter-icons.js';
import { CHAPTERS, READY_CHAPTERS } from '../../content/chapters.js';
import { listChapterSheets } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import {
    countFinishedLessons,
    findNextLesson,
    getLessonStatus,
    STATUS,
} from '../../learning/path.js';

/** Chapitres à toucher : <m-chapter-list></m-chapter-list>. */
class ChapterList extends Component {
    /**
     * Affiche les chapitres écrits, puis ceux qui viendront.
     *
     * @return {string} HTML.
     */
    render() {
        const coming = CHAPTERS.filter(({ isReady }) => !isReady);
        const comingRows = joinHtml(
            coming,
            ({ id, name }) => `<li>${renderChapterIcon(id)}<span>${name}</span></li>`,
        );
        return `
            <div class="chlist">${joinHtml(READY_CHAPTERS, (chapter) => this.renderChapter(chapter))}</div>
            ${coming.length ? `<h2>À venir</h2><ul class="chcoming">${comingRows}</ul>` : ''}`;
    }

    /**
     * Affiche un chapitre : titre, leçons terminées, barre, puis la leçon en cours.
     *
     * @param {{id: string, name: string}} chapter Chapitre.
     * @return {string} HTML.
     */
    renderChapter({ id, name }) {
        const sheets = listChapterSheets(id);
        const lesson = findNextLesson(id);
        const rank = sheets.indexOf(lesson) + 1;
        const isStarted = sheets.some((sheet) => getLessonStatus(sheet.id) !== STATUS.TODO);
        const finished = `${countFinishedLessons(sheets)} sur ${sheets.length}`;
        const count = isStarted
            ? `<span class="chcount" aria-label="${finished} leçons terminées">${finished}</span>`
            : `<span class="chcount is-new">${sheets.length} leçons</span>`;
        return `
            <button class="chrow" data-action="openChapter" data-chapter="${id}">
                ${renderChapterIcon(id)}
                <span class="chmain">
                    <span class="chtitle"><b>${name}</b>${count}</span>
                    ${renderChapterBar(sheets, lesson ? lesson.id : '')}
                    <small>${lesson ? `Leçon ${rank} · ${lesson.title}` : 'Chapitre terminé ✓'}</small>
                </span>
            </button>`;
    }

    /**
     * Ouvre le parcours d'un chapitre.
     *
     * @param {HTMLElement} button Ligne touchée.
     * @return {void}
     */
    openChapter(button) {
        store.set('pathChapter', button.dataset.chapter);
        navigate('path');
    }
}

defineComponent('m-chapter-list', ChapterList);
