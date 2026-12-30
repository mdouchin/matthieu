/**
 * @file Lignes de conseil de l’accueil : à reprendre, à sauvegarder, à travailler.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { getChapter } from '../../content/chapters.js';
import { getGroupTitle } from '../../content/skills.js';
import { NEUTRAL_FAMILY, renderFamilyIcon } from '../../content/families.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { isBackupDue } from '../../learning/backup.js';
import { getDailySettings } from '../../learning/daily-settings.js';
import { getRunningExam } from '../../learning/exam.js';
import { hasFreeSeries, startPractice } from '../../learning/free-series.js';
import { startCheck } from '../../learning/path-series.js';
import { findNextLesson, getCheckResults, listChecks } from '../../learning/path.js';
import { getSeriesLabel, resumeSeries } from '../../learning/series.js';
import { getTestName } from '../../learning/test-results.js';
import { getRunningTest, resumeTest } from '../../learning/test-series.js';
import { findWeakPoint } from '../../learning/weak-point.js';

/**
 * Affiche une ligne à toucher.
 *
 * @param {string} action Méthode du composant à appeler.
 * @param {string} title Titre.
 * @param {string} details Précision, en petit.
 * @param {string} [family] Famille, qui donne la couleur et l'icône.
 * @return {string} HTML.
 */
function renderRow(action, title, details, family = NEUTRAL_FAMILY) {
    return `
        <button class="hrow f-${family}" data-action="${action}">
            ${renderFamilyIcon(family)}
            <span><b>${title}</b><br><small>${details}</small></span>
        </button>`;
}

/** Lignes de conseil de l'accueil : à reprendre, à sauvegarder, à travailler. */
class HomeAdvice extends Component {
    /**
     * Cherche le point faible une seule fois par visite.
     *
     * @return {void}
     */
    onMount() {
        this.weakPoint = findWeakPoint();
    }

    /**
     * Affiche deux lignes au plus, pour que l'accueil tienne sur un écran.
     *
     * @return {string} HTML.
     */
    render() {
        const backup = isBackupDue()
            ? renderRow(
                  'showBackup',
                  'Faire une sauvegarde',
                  'Vos progrès ne sont que sur cet appareil',
              )
            : '';
        return [this.renderResume(), backup, this.renderWeakPoint()]
            .filter(Boolean)
            .slice(0, 2)
            .join('');
    }

    /**
     * Propose de reprendre un devoir, un test ou une série.
     *
     * @return {string} HTML, vide si rien n'est commencé.
     */
    renderResume() {
        const exam = getRunningExam();
        if (exam) {
            return renderRow('resumeExam', 'Reprendre le devoir', getChapter(exam.chapter).name);
        }
        const test = getRunningTest();
        if (test) {
            const progress = `${test.results.length} sur ${test.exerciseIds.length}`;
            return renderRow(
                'resumeTest',
                'Reprendre le test',
                `${getTestName(test.level)} · ${progress}`,
            );
        }
        if (hasFreeSeries()) {
            const { position, total } = store.get('series');
            const progress = `${getSeriesLabel()} · ${position} sur ${total}`;
            return renderRow('resumeSeries', 'Reprendre ma série', progress);
        }
        return '';
    }

    /**
     * Montre le point faible, ou propose le bilan de départ d'un chapitre à commencer.
     *
     * @return {string} HTML.
     */
    renderWeakPoint() {
        if (this.weakPoint) {
            const { group, sheet } = this.weakPoint;
            const advice = sheet ? `Fiche : ${sheet.title}` : 'Refaire les exercices ratés';
            return renderRow(
                'workOnWeakPoint',
                `À renforcer : ${group.name}`,
                advice,
                group.family,
            );
        }
        const lesson = findNextLesson(getDailySettings().chapter);
        return lesson && !getCheckResults(lesson.chapter)
            ? renderRow(
                  'startCheck',
                  'Suis-je prêt pour ce chapitre ?',
                  `${listChecks(lesson.chapter).length} questions sur ce qu’il faut déjà savoir`,
              )
            : '';
    }

    /**
     * Ouvre la fiche conseillée, ou repose les exercices ratés.
     *
     * @return {void}
     */
    workOnWeakPoint() {
        const { group, sheet, mistakes } = this.weakPoint;
        if (sheet) {
            navigate('sheet', { id: sheet.id });
        } else {
            startPractice(mistakes, getGroupTitle(group));
        }
    }

    /**
     * Ouvre l'écran de sauvegarde.
     *
     * @return {void}
     */
    showBackup() {
        navigate('backup');
    }

    /**
     * Démarre le bilan de départ du chapitre en cours.
     *
     * @return {void}
     */
    startCheck() {
        startCheck(findNextLesson(getDailySettings().chapter).chapter);
    }

    /**
     * Revient à le devoir commencé.
     *
     * @return {void}
     */
    resumeExam() {
        navigate('exam');
    }

    /**
     * Revient au test commencé.
     *
     * @return {void}
     */
    resumeTest() {
        resumeTest();
    }

    /**
     * Revient à la série commencée.
     *
     * @return {void}
     */
    resumeSeries() {
        resumeSeries();
    }
}

defineComponent('m-home-advice', HomeAdvice);
