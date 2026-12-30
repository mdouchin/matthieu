/**
 * @file Écran « Tests » : tests de niveau, devoirs blancs et tableau des résultats.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderChip } from '../../components/markup.js';
import { getChapter, READY_CHAPTERS } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { ALL_LEVELS, EXAM_PART_IDS, LEVELS } from '../../core/constants.js';
import { formatShortDate } from '../../core/dates.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { CHAPTER_CHOICES, getDailySettings } from '../../learning/daily-settings.js';
import { getRunningExam } from '../../learning/exam.js';
import { EXAM_PARTS, getExamDuration } from '../../learning/exam-parts.js';
import { getTestLength } from '../../learning/test-builder.js';
import {
    getMark,
    getShortName,
    getTestName,
    getVerdict,
    isExam,
    isPassed,
} from '../../learning/test-results.js';
import { getRunningTest, resumeTest, startTest } from '../../learning/test-series.js';

/**
 * Affiche la meilleure note d'une liste de tests.
 *
 * @param {Object[]} tests Tests du même type.
 * @return {string} HTML, vide si la liste l'est.
 */
function renderBestMark(tests) {
    if (!tests.length) {
        return '';
    }
    return `<br>Meilleure note : ${Math.max(...tests.map(getMark))}/20`;
}

/** Écran « Tests » : tests de niveau, devoirs blancs et tableau des résultats. */
class TestsScreen extends Component {
    static slices = ['testChapter'];

    /**
     * Oublie un test ou un devoir commencé avec des données qui n'existent plus.
     *
     * @return {void}
     */
    onMount() {
        if (store.get('exam') && !getRunningExam()) {
            store.set('exam', null);
        }
        if (store.get('runningTest') && !getRunningTest()) {
            store.set('runningTest', null);
        }
    }

    /**
     * Affiche les trois parties de l'écran.
     *
     * @return {string} HTML.
     */
    render() {
        const runningTest = getRunningTest();
        return `
            <m-practice-tabs></m-practice-tabs>
            ${runningTest ? this.renderRunningTest(runningTest) : ''}
            <h2 class="${runningTest ? '' : 'top'}">Passer un test</h2>
            ${this.renderChapters()}
            <div class="quick">
                ${joinHtml([ALL_LEVELS, ...LEVELS], (level) => this.renderTestButton(level))}
            </div>
            <p class="small mut">Les questions changent à chaque test. La correction s’affiche à la fin.</p>
            <h2>Passer un devoir blanc</h2>
            ${this.renderRunningExam()}
            <div class="quick">
                ${joinHtml(READY_CHAPTERS, (chapter) => this.renderExamButton(chapter))}
            </div>
            <p class="small mut">Des questions flash, puis des problèmes, avec un chronomètre et une note sur 20.</p>
            <h2>Mes tests</h2>
            ${this.renderHistory()}`;
    }

    /**
     * Propose de reprendre le test commencé.
     *
     * @param {Object} test Test en cours.
     * @return {string} HTML.
     */
    renderRunningTest({ level, results, exerciseIds }) {
        const progress = `${results.length} sur ${exerciseIds.length}`;
        return `
            <div class="fb first">
                <strong>${getTestName(level)} en cours : ${progress}</strong>
                ${renderButton('Reprendre', 'resumeTest')}
                <p class="small mut">Commencer un autre test abandonne celui-ci.</p>
            </div>`;
    }

    /**
     * Propose de reprendre le devoir commencé.
     *
     * @return {string} HTML, vide s'il n'y en a pas.
     */
    renderRunningExam() {
        const exam = getRunningExam();
        if (!exam) {
            return '';
        }
        const partName = EXAM_PARTS[EXAM_PART_IDS[exam.partIndex]].name.toLowerCase();
        return `
            <div class="fb first">
                <strong>Devoir « ${getChapter(exam.chapter).name} » en cours : ${partName}</strong>
                ${renderButton('Reprendre le devoir', 'resumeExam')}
                <p class="small mut">Commencer un autre devoir abandonne celui-ci.</p>
            </div>`;
    }

    /**
     * Donne le chapitre des tests : le dernier touché, sinon celui de la séance.
     *
     * @return {string} Chapitre, ou ALL_CHAPTERS.
     */
    getChapterChoice() {
        return store.get('testChapter') || getDailySettings().chapter;
    }

    /**
     * Affiche le choix du chapitre.
     *
     * @return {string} HTML.
     */
    renderChapters() {
        const current = this.getChapterChoice();
        const chips = joinHtml(CHAPTER_CHOICES, (id) => {
            const chapter = getChapter(id);
            return renderChip({
                label: chapter ? chapter.name : 'Tous les chapitres',
                action: 'chooseChapter',
                value: id,
                isPressed: id === current,
            });
        });
        return `<div class="chips above">${chips}</div>`;
    }

    /**
     * Change le chapitre des tests.
     *
     * @param {HTMLElement} button Puce touchée.
     * @return {void}
     */
    chooseChapter(button) {
        const { value } = button.dataset;
        store.set('testChapter', value);
        this.find(`[data-action="chooseChapter"][data-value="${value}"]`).focus();
    }

    /**
     * Affiche le bouton d'un test de niveau.
     *
     * @param {string} level Niveau, ou ALL_LEVELS.
     * @return {string} HTML.
     */
    renderTestButton(level) {
        const isGeneral = level === ALL_LEVELS;
        const name = isGeneral ? 'Test général, tous niveaux' : getTestName(level);
        const previousTests = store
            .get('tests')
            .filter((test) => test.level === level && test.results);
        return `
            <button class="${isGeneral ? 'wide' : ''}" data-action="startTest" data-level="${level}">
                <b>${name}</b>
                <span>${getTestLength(level)} questions${renderBestMark(previousTests)}</span>
            </button>`;
    }

    /**
     * Affiche le bouton d'un devoir blanc.
     *
     * @param {{id: string, name: string}} chapter Chapitre.
     * @return {string} HTML.
     */
    renderExamButton({ id, name }) {
        const previousExams = store
            .get('tests')
            .filter((test) => isExam(test) && test.chapter === id);
        return `
            <button data-action="introduceExam" data-chapter="${id}">
                <b>${name}</b>
                <span>${getExamDuration()} min${renderBestMark(previousExams)}</span>
            </button>`;
    }

    /**
     * Affiche le tableau des résultats, le plus récent en premier.
     *
     * @return {string} HTML.
     */
    renderHistory() {
        const tests = store.get('tests');
        if (!tests.length) {
            return '<p class="mut">Aucun test pour l’instant. Vos notes s’afficheront ici.</p>';
        }
        const rows = tests.map((test, index) => this.renderHistoryRow(test, index)).reverse();
        return `
            <table class="tests">
                <thead>
                    <tr><th>Date</th><th>Test</th><th>Note</th><th>Résultat</th></tr>
                </thead>
                <tbody>${rows.join('')}</tbody>
            </table>
            <p class="small mut">Touchez une ligne pour revoir le détail et les corrections.</p>`;
    }

    /**
     * Affiche une ligne du tableau.
     *
     * @param {Object} test Test terminé.
     * @param {number} index Position dans la liste.
     * @return {string} HTML.
     */
    renderHistoryRow(test, index) {
        let verdictClass = '';
        if (isExam(test) || test.level !== ALL_LEVELS) {
            verdictClass = isPassed(test) ? 'yes' : 'nope';
        }
        return `
            <tr data-action="showResult" data-index="${index}">
                <td><button>${formatShortDate(test.date)}</button></td>
                <td>${getShortName(test)}</td>
                <td>${getMark(test)}/20</td>
                <td class="${verdictClass}">${getVerdict(test)}</td>
            </tr>`;
    }

    /**
     * Démarre un nouveau test.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    startTest(button) {
        startTest(button.dataset.level, this.getChapterChoice());
    }

    /**
     * Reprend le test commencé.
     *
     * @return {void}
     */
    resumeTest() {
        resumeTest();
    }

    /**
     * Présente un devoir avant de le commencer.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    introduceExam(button) {
        navigate('examIntro', { chapter: button.dataset.chapter });
    }

    /**
     * Reprend le devoir commencé.
     *
     * @return {void}
     */
    resumeExam() {
        navigate('exam');
    }

    /**
     * Ouvre le détail d'un résultat.
     *
     * @param {HTMLElement} row Ligne touchée.
     * @return {void}
     */
    showResult(row) {
        navigate('testResult', { index: Number(row.dataset.index) });
    }
}

defineComponent('m-tests-screen', TestsScreen);
