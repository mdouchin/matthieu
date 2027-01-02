/**
 * @file Étape chronométrée d’un devoir : des pages de questions courtes, et une page par problème.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton, renderChip, renderDiscreetLink } from '../../components/markup.js';
import { getExercise } from '../../content/exercises.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { EXAM_KINDS, EXAM_PARTS } from '../../learning/exam-parts.js';
import { countMissingInPart, finishExamPart, getCurrentStep } from '../../learning/exam.js';
import { leaveTo } from '../../learning/running-work.js';
import { countMissingAnswers } from '../../learning/scoring.js';
import { renderText } from '../../math/rich-text.js';
import { renderFigure } from '../../math/figure.js';

/** Mots de chaque sorte de devoir. */
const WORDS = {
    [EXAM_KINDS.CHAPTER]: {
        problem: 'Problème',
        next: 'Problème suivant',
        finish: 'Terminer cette partie',
        leave: 'Quitter le devoir',
    },
    [EXAM_KINDS.MOCK]: {
        problem: 'Exercice',
        next: 'Exercice suivant',
        finish: 'Rendre ma copie',
        leave: 'Quitter l’épreuve',
    },
};

/**
 * @typedef {Object} ExamPage Page d'un devoir.
 * @property {string} name Nom de son onglet.
 * @property {import('../../content/exercises.js').Exercise[]} exercises Questions courtes, ou un seul
 *     problème.
 */

/** Étape d'un devoir : toutes les questions courtes sur une page, ou un problème à la fois. */
class ExamPart extends Component {
    /**
     * Retient les pages de l'étape.
     *
     * @return {void}
     */
    onMount() {
        const { kind = EXAM_KINDS.CHAPTER, exerciseIds, exerciseIndex } = store.get('exam');
        this.words = WORDS[kind];
        this.step = getCurrentStep();
        this.pages = this.step.partIds.flatMap((partId) =>
            this.listPages(partId, exerciseIds[partId].map(getExercise)),
        );
        this.shownExercises = this.pages[exerciseIndex].exercises;
        // dans le devoir d'un chapitre, les questions flash sont à choix
        this.canType = kind === EXAM_KINDS.MOCK || !this.step.partIds.includes('flash');
    }

    /**
     * Répartit les exercices d'une partie en pages.
     *
     * @param {string} partId Partie.
     * @param {import('../../content/exercises.js').Exercise[]} exercises Ses exercices.
     * @return {ExamPage[]} Pages.
     */
    listPages(partId, exercises) {
        if (exercises.every(({ type }) => type !== 'problem')) {
            return [{ name: EXAM_PARTS[partId].name, exercises }];
        }
        return exercises.map((exercise, index) => ({
            name: `${this.words.problem} ${index + 1}`,
            exercises: [exercise],
        }));
    }

    /**
     * Affiche le chronomètre, les questions et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { exerciseIndex } = store.get('exam');
        const hasNext = exerciseIndex < this.pages.length - 1;
        const [first] = this.shownExercises;
        const lists = '<m-question-list></m-question-list>'.repeat(this.shownExercises.length);
        return `
            <div class="xh"><span>${this.step.name}</span><m-exam-clock></m-exam-clock></div>
            ${this.pages.length > 1 ? '<div class="chips tabs"></div>' : ''}
            ${first.type === 'problem' ? this.renderProblem(first) : ''}
            ${lists}
            ${hasNext ? renderButton(this.words.next, 'showNextExercise') : ''}
            ${renderButton(this.words.finish, 'finish', hasNext ? 'alt' : '')}
            ${renderDiscreetLink(this.words.leave, 'leave')}`;
    }

    /**
     * Affiche le titre et le texte d'un problème.
     *
     * @param {import('../../content/exercises.js').Exercise} problem Problème.
     * @return {string} HTML.
     */
    renderProblem({ title, text, figure }) {
        return `
            <h2>${title}</h2>
            <p class="doc">${renderText(text)}</p>
            ${figure ? renderFigure(figure) : ''}`;
    }

    /**
     * Installe le chronomètre et les questions.
     *
     * @return {void}
     */
    afterRender() {
        this.find('m-exam-clock').setProps({
            onEnd: () => this.closest('m-exam-screen').endLate(),
        });
        this.querySelectorAll('m-question-list').forEach((list, index) => {
            this.setUpQuestions(list, this.shownExercises[index], index);
        });
        this.showTabs();
    }

    /**
     * Installe les questions d'un exercice.
     *
     * @param {Component} list Composant <m-question-list>.
     * @param {import('../../content/exercises.js').Exercise} exercise Exercice.
     * @param {number} index Rang de l'exercice sur la page.
     * @return {void}
     */
    setUpQuestions(list, exercise, index) {
        const { answers, seed } = store.get('exam');
        const { ref } = exercise;
        list.setProps({
            exercise,
            answers: answers[ref],
            seed,
            firstNumber: index + 1,
            canType: this.canType,
            onAnswer: (newAnswers) => {
                const allAnswers = { ...store.get('exam').answers, [ref]: newAnswers };
                store.patch('exam', { answers: allAnswers });
                this.showTabs();
            },
        });
    }

    /**
     * Affiche les onglets des pages, cochés quand toutes les réponses sont données.
     *
     * @return {void}
     */
    showTabs() {
        const tabs = this.find('.tabs');
        if (!tabs) {
            return;
        }
        const { answers, exerciseIndex } = store.get('exam');
        tabs.innerHTML = joinHtml(this.pages, ({ name, exercises }, index) => {
            const isComplete = exercises.every(
                (exercise) => countMissingAnswers(exercise, answers[exercise.ref]) === 0,
            );
            return renderChip({
                label: `${name}${isComplete ? ' ✓' : ''}`,
                action: 'showExercise',
                value: String(index),
                isPressed: index === exerciseIndex,
            });
        });
    }

    /**
     * Ouvre une page.
     *
     * @param {HTMLElement} button Onglet touché.
     * @return {void}
     */
    showExercise(button) {
        store.patch('exam', { exerciseIndex: Number(button.dataset.value) });
    }

    /**
     * Ouvre la page suivante.
     *
     * @return {void}
     */
    showNextExercise() {
        store.patch('exam', { exerciseIndex: store.get('exam').exerciseIndex + 1 });
    }

    /**
     * Quitte le devoir, pour plus tard ou pour de bon.
     *
     * @return {void}
     */
    leave() {
        leaveTo(() => navigate('home'));
    }

    /**
     * Termine l'étape, après confirmation s'il manque des réponses.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {void}
     */
    finish(button) {
        const missingCount = countMissingInPart();
        if (!missingCount || button.dataset.isConfirmed) {
            finishExamPart();
            return;
        }
        button.dataset.isConfirmed = 'true';
        const plural = missingCount > 1 ? 's' : '';
        button.textContent = `${missingCount} question${plural} sans réponse. Terminer quand même ?`;
    }
}

defineComponent('m-exam-part', ExamPart);
