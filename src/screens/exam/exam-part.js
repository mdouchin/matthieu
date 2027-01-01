/**
 * @file Partie du devoir en cours : questions flash, ou problèmes.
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
import { EXAM_PARTS } from '../../learning/exam-parts.js';
import { countMissingInPart, finishExamPart, getCurrentPartId } from '../../learning/exam.js';
import { leaveTo } from '../../learning/running-work.js';
import { countMissingAnswers } from '../../learning/scoring.js';
import { renderText } from '../../math/display.js';
import { renderFigure } from '../../math/figure.js';

/** Partie du devoir en cours : dix questions sur une page, ou un problème à la fois. */
class ExamPart extends Component {
    /**
     * Retient la partie et ses exercices.
     *
     * @return {void}
     */
    onMount() {
        const { exerciseIds, exerciseIndex } = store.get('exam');
        this.partId = getCurrentPartId();
        this.exercises = exerciseIds[this.partId].map(getExercise);
        this.isFlash = this.partId === 'flash';
        this.shownExercises = this.isFlash ? this.exercises : [this.exercises[exerciseIndex]];
    }

    /**
     * Affiche le chronomètre, les questions et les boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const { exerciseIndex } = store.get('exam');
        const hasNext = !this.isFlash && exerciseIndex < this.exercises.length - 1;
        const lists = '<m-question-list></m-question-list>'.repeat(this.shownExercises.length);
        return `
            <div class="xh"><span>${EXAM_PARTS[this.partId].name}</span><m-exam-clock></m-exam-clock></div>
            ${this.isFlash ? '' : this.renderProblem(this.shownExercises[0])}
            ${lists}
            ${hasNext ? renderButton('Problème suivant', 'showNextExercise') : ''}
            ${renderButton('Terminer cette partie', 'finish', hasNext ? 'alt' : '')}
            ${renderDiscreetLink('Quitter le devoir', 'leave')}`;
    }

    /**
     * Affiche les onglets, le titre et le texte d'un problème.
     *
     * @param {import('../../content/exercises.js').Exercise} problem Problème.
     * @return {string} HTML.
     */
    renderProblem({ title, text, figure }) {
        return `
            <div class="chips tabs"></div>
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
            canType: !this.isFlash,
            onAnswer: (newAnswers) => {
                const allAnswers = { ...store.get('exam').answers, [ref]: newAnswers };
                store.patch('exam', { answers: allAnswers });
                this.showTabs();
            },
        });
    }

    /**
     * Affiche les onglets des problèmes, cochés quand toutes les réponses sont données.
     *
     * @return {void}
     */
    showTabs() {
        const tabs = this.find('.tabs');
        if (!tabs) {
            return;
        }
        const { answers, exerciseIndex } = store.get('exam');
        tabs.innerHTML = joinHtml(this.exercises, (exercise, index) => {
            const isComplete = countMissingAnswers(exercise, answers[exercise.ref]) === 0;
            return renderChip({
                label: `Problème ${index + 1}${isComplete ? ' ✓' : ''}`,
                action: 'showExercise',
                value: String(index),
                isPressed: index === exerciseIndex,
            });
        });
    }

    /**
     * Ouvre un problème.
     *
     * @param {HTMLElement} button Onglet touché.
     * @return {void}
     */
    showExercise(button) {
        store.patch('exam', { exerciseIndex: Number(button.dataset.value) });
    }

    /**
     * Ouvre le problème suivant.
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
     * Termine la partie, après confirmation s'il manque des réponses.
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
