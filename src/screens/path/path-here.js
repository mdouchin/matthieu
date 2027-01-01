/**
 * @file « Vous en êtes là » : la leçon en cours, la prochaine étape et l'avancement du chapitre.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderChapterBar } from '../../components/chapter-bar.js';
import { renderButton } from '../../components/markup.js';
import { getChapter } from '../../content/chapters.js';
import { listChapterSheets } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { pluralize } from '../../core/text.js';
import { openStep } from '../../learning/running-work.js';
import {
    findNextLesson,
    getLessonStatus,
    listPendingSteps,
    STATUS,
    STEP_TEXTS,
} from '../../learning/path.js';

/** Haut du parcours : <m-path-here chapter="derivation"></m-path-here>. */
class PathHere extends Component {
    /**
     * Affiche la leçon en cours, ou la fin du chapitre.
     *
     * @return {string} HTML.
     */
    render() {
        const chapter = this.getAttribute('chapter');
        const sheets = listChapterSheets(chapter);
        const next = findNextLesson(chapter);
        const doneCount = sheets.filter(({ id }) => getLessonStatus(id) === STATUS.DONE).length;
        const acquired = `${doneCount} ${pluralize(doneCount, 'acquise', 'acquises')}`;
        const content = next ? this.renderNext(next, sheets) : this.renderEnd(sheets);
        return `
            <section class="here-card">
                <h2 class="top">${getChapter(chapter).name}</h2>
                ${renderChapterBar(sheets, next ? next.id : '')}
                <p class="small mut">${sheets.length} leçons, ${acquired}</p>
                ${content}
            </section>`;
    }

    /**
     * Affiche la leçon en cours et sa prochaine étape.
     *
     * @param {import('../../content/sheets.js').Sheet} lesson Leçon.
     * @param {import('../../content/sheets.js').Sheet[]} sheets Leçons du chapitre.
     * @return {string} HTML.
     */
    renderNext(lesson, sheets) {
        const [step] = listPendingSteps(lesson.id);
        const isStarted = getLessonStatus(lesson.id) !== STATUS.TODO;
        return `
            <p class="here-main">
                <small>Vous en êtes là · Leçon ${sheets.indexOf(lesson) + 1} sur ${sheets.length}</small>
                <b>${lesson.title}</b>
                <span>Prochaine étape : ${STEP_TEXTS[step.key].name}</span>
            </p>
            ${renderButton(isStarted ? 'Continuer' : 'Commencer', 'goOn')}`;
    }

    /**
     * Félicite à la fin du chapitre.
     *
     * @param {import('../../content/sheets.js').Sheet[]} sheets Leçons du chapitre.
     * @return {string} HTML.
     */
    renderEnd(sheets) {
        const isFragile = sheets.some(({ id }) => getLessonStatus(id) === STATUS.FRAGILE);
        const text = isFragile
            ? 'Toutes les étapes sont faites. Quelques-unes sont devenues fragiles : reprenez-les.'
            : 'Tout le chapitre est acquis. Bravo !';
        return `<p class="here-main"><b>${text}</b></p>${renderButton('Passer le devoir blanc', 'openExam')}`;
    }

    /**
     * Ouvre la prochaine étape.
     *
     * @return {void}
     */
    goOn() {
        const { id } = findNextLesson(this.getAttribute('chapter'));
        openStep(id, listPendingSteps(id)[0].key);
    }

    /**
     * Présente le devoir blanc du chapitre.
     *
     * @return {void}
     */
    openExam() {
        navigate('examIntro', { chapter: this.getAttribute('chapter') });
    }
}

defineComponent('m-path-here', PathHere);
