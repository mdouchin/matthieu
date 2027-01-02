/**
 * @file Écran « S’évaluer » : épreuve blanche, devoir, test et tableau des résultats.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { renderSegments } from '../../components/segments.js';
import { READY_CHAPTERS } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { ALL_LEVELS, LEVEL_NAMES, LEVEL_STARS, LEVELS } from '../../core/constants.js';
import { formatShortDate } from '../../core/dates.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { getRunningExam } from '../../learning/exam.js';
import { EXAM_KINDS, getExamDuration } from '../../learning/exam-parts.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { getTestLength } from '../../learning/test-builder.js';
import {
    getMark,
    getShortName,
    getVerdict,
    isExam,
    isMockExam,
    isPassed,
} from '../../learning/test-results.js';
import { getRunningTest, startTest } from '../../learning/test-series.js';

/** Niveaux du test. */
const LEVEL_CHOICES = [
    { value: ALL_LEVELS, html: 'Tous' },
    ...LEVELS.map((level) => ({
        value: level,
        html: `${LEVEL_STARS[level]}<small>${LEVEL_NAMES[level]}</small>`,
    })),
];

/**
 * Affiche le nom d'une évaluation, et sa longueur à droite.
 *
 * @param {string} name Nom.
 * @param {string} length Durée, ou nombre de questions.
 * @return {string} HTML.
 */
function renderTitle(name, length) {
    return `<div class="assess-title"><h2>${name}</h2><span>${length}</span></div>`;
}

/**
 * Affiche la meilleure note déjà obtenue.
 *
 * @param {function(Object): boolean} isWanted Dit si un résultat compte.
 * @return {string} Phrase, vide s'il n'y en a pas.
 */
function renderBestMark(isWanted) {
    const marks = store.get('tests').filter(isWanted).map(getMark);
    return marks.length ? ` <b>Meilleure note : ${Math.max(...marks)}/20.</b>` : '';
}

/** Écran « S'évaluer » : épreuve blanche, devoir, test et résultats. */
class TestsScreen extends Component {
    static slices = ['examChapter', 'testLevel'];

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
     * Affiche les trois façons de s'évaluer, de la plus longue à la plus courte, puis les résultats.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            <m-practice-tabs></m-practice-tabs>
            <m-running-work kinds="exam test"></m-running-work>
            ${this.renderMockExam()}
            ${this.renderExam()}
            ${this.renderTest()}
            <h2>Mes résultats</h2>
            ${this.renderHistory()}`;
    }

    /**
     * Affiche l'épreuve blanche, mise en avant.
     *
     * @return {string} HTML.
     */
    renderMockExam() {
        const hours = getExamDuration(EXAM_KINDS.MOCK) / 60;
        return `
            <section class="assess is-main">
                ${renderTitle('Épreuve blanche', `${hours} heures`)}
                <p>Tout le programme, comme le jour du bac.${renderBestMark(isMockExam)}</p>
                ${renderButton('Préparer l’épreuve', 'openMockExam')}
            </section>`;
    }

    /**
     * Affiche le devoir, et le choix de son chapitre.
     *
     * @return {string} HTML.
     */
    renderExam() {
        const current = this.getExamChapter();
        const isSame = (test) => isExam(test) && test.chapter === current;
        const options = joinHtml(
            READY_CHAPTERS,
            ({ id, name }) =>
                `<option value="${id}" ${id === current ? 'selected' : ''}>${name}</option>`,
        );
        return `
            <section class="assess">
                ${renderTitle('Devoir', `${getExamDuration()} minutes`)}
                <p>Un chapitre, noté sur 20 : des questions flash, puis deux problèmes.${renderBestMark(isSame)}</p>
                <select aria-label="Chapitre du devoir" data-on-change="chooseChapter">${options}</select>
                ${renderButton('Commencer le devoir', 'openExam')}
            </section>`;
    }

    /**
     * Affiche le test, et le choix de son niveau.
     *
     * @return {string} HTML.
     */
    renderTest() {
        const level = store.get('testLevel');
        const isSame = (test) => test.level === level && Boolean(test.results);
        return `
            <section class="assess">
                ${renderTitle('Test', `${getTestLength(level)} questions`)}
                <p>Pour situer votre niveau, sans chronomètre.${renderBestMark(isSame)}</p>
                ${renderSegments({ name: 'Difficulté', action: 'chooseLevel', choices: LEVEL_CHOICES, selected: level })}
                ${renderButton('Commencer le test', 'startTest')}
            </section>`;
    }

    /**
     * Donne le chapitre du devoir : le dernier choisi, sinon celui du parcours, sinon le premier.
     *
     * @return {string} Chapitre.
     */
    getExamChapter() {
        return store.get('examChapter') || store.get('pathChapter') || READY_CHAPTERS[0].id;
    }

    /**
     * Change le chapitre du devoir.
     *
     * @param {HTMLSelectElement} select Liste.
     * @return {void}
     */
    chooseChapter(select) {
        store.set('examChapter', select.value);
        this.find('select').focus({ preventScroll: true });
    }

    /**
     * Change le niveau du test.
     *
     * @param {HTMLElement} button Niveau touché.
     * @return {void}
     */
    chooseLevel(button) {
        const { value } = button.dataset;
        store.set('testLevel', value);
        this.find(`[data-value="${value}"]`).focus({ preventScroll: true });
    }

    /**
     * Affiche le tableau des résultats, le plus récent en premier.
     *
     * @return {string} HTML.
     */
    renderHistory() {
        const tests = store.get('tests');
        if (!tests.length) {
            return '<p class="mut">Aucun résultat pour l’instant. Vos notes s’afficheront ici.</p>';
        }
        const rows = tests.map((test, index) => this.renderHistoryRow(test, index)).reverse();
        return `
            <table class="tests">
                <thead>
                    <tr><th>Date</th><th>Évaluation</th><th>Note</th><th>Résultat</th></tr>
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
     * @return {void}
     */
    startTest() {
        startInstead(WORK_KINDS.TEST, () => startTest(store.get('testLevel')));
    }

    /**
     * Présente le devoir avant de le commencer.
     *
     * @return {void}
     */
    openExam() {
        navigate('examIntro', { chapter: this.getExamChapter() });
    }

    /**
     * Présente l'épreuve blanche avant de la commencer.
     *
     * @return {void}
     */
    openMockExam() {
        navigate('mockExamIntro');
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
