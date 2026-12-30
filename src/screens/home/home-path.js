/**
 * @file Accueil : le chapitre en cours, une couleur par leçon.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getChapter } from '../../content/chapters.js';
import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { getDailySettings } from '../../learning/daily-settings.js';
import { findNextLesson, getLessonStatus, STATUS } from '../../learning/path.js';

/** Résumé du parcours, à toucher pour l'ouvrir. */
class HomePath extends Component {
    /**
     * Affiche le chapitre en cours, ou rien si tout est acquis.
     *
     * @return {string} HTML.
     */
    render() {
        const lesson = findNextLesson(getDailySettings().chapter);
        if (!lesson) {
            return '';
        }
        const statuses = SHEETS.filter(({ chapter }) => chapter === lesson.chapter).map(({ id }) =>
            getLessonStatus(id),
        );
        const doneCount = statuses.filter((status) => status === STATUS.DONE).length;
        return `
            <button class="hrow hpath" data-action="showPath">
                <span>
                    <b>${getChapter(lesson.chapter).name}</b><small>${doneCount} sur ${statuses.length} leçons acquises</small>
                    <span class="pbar" aria-hidden="true">${joinHtml(statuses, (status) => `<i class="st-${status}"></i>`)}</span>
                </span>
            </button>`;
    }

    /**
     * Ouvre le parcours sur ce chapitre.
     *
     * @return {void}
     */
    showPath() {
        store.set('pathChapter', findNextLesson(getDailySettings().chapter).chapter);
        navigate('path');
    }
}

defineComponent('m-home-path', HomePath);
