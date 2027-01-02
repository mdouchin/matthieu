/**
 * @file Problème guidé : une question après l’autre, chacune corrigée avant la suivante.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../components/markup.js';
import { renderWork } from '../components/work-lines.js';
import { defineComponent } from '../core/component.js';
import { store } from '../core/state.js';
import { joinHtml } from '../core/text.js';
import { renderText } from '../math/rich-text.js';
import { isFigure, renderFigure } from '../math/figure.js';
import { renderSolution } from '../math/solution.js';
import { checkLines } from '../math/work.js';
import { describeResult, ExerciseComponent } from './exercise-component.js';

/** Un problème est réussi avec une erreur au plus. */
const MAX_MISTAKES = 1;

/** Problème guidé : une question après l'autre, chacune corrigée avant la suivante. */
export class ProblemExercise extends ExerciseComponent {
    state = {
        results: store.get('series').steps, // déjà faites, quand on reprend le problème
        isCorrecting: false,
        isHintShown: false,
        isDraftShown: false,
    };

    /**
     * Résume l'exercice dans un bilan.
     *
     * @param {import('../content/exercises.js').Exercise} exercise Exercice.
     * @return {string} HTML.
     */
    static renderSummary({ title }) {
        return `Problème : <b>${title}</b>`;
    }

    /**
     * Affiche le texte, les questions déjà faites et la question en cours.
     *
     * @return {string} HTML.
     */
    render() {
        const { title, text, figure, questions } = this.exercise;
        const { results, isCorrecting } = this.state;
        const done = joinHtml(results, (result, index) => this.renderDone(result, index));
        const isFinished = results.length === questions.length;
        let current = '';
        if (isCorrecting && !isFinished) {
            current = renderButton('Question suivante', 'goForward');
        } else if (!isFinished) {
            const position = `Question ${results.length + 1} sur ${questions.length}`;
            current = `<h3>${position}</h3>${this.renderQuestion(questions[results.length])}`;
        }
        return `
            ${this.renderHeading(title)}
            <p class="doc">${renderText(text)}</p>
            ${figure ? renderFigure(figure) : ''}
            ${done}
            <div data-current>${current}</div>`;
    }

    /**
     * Affiche une question corrigée.
     *
     * @param {{isCorrect: boolean, verdict: string, lines: string[], text: string}} result Résultat.
     * @param {number} index Rang de la question.
     * @return {string} HTML.
     */
    renderDone({ isCorrect, verdict, lines, text: given }, index) {
        const question = this.exercise.questions[index];
        const { text, solution, expect, options } = question;
        const units = this.listUnits(question);
        const checks = checkLines(lines, { kind: expect, expected: options[0], units });
        return `
            <section class="done">
                <p><b>${index + 1}.</b> ${renderText(text)}</p>
                ${lines.length ? renderWork(lines, checks, { units }) : ''}
                ${!isCorrect && isFigure(given) ? renderFigure(given) : ''}
                <div class="fb res ${isCorrect ? 'y' : 'n'}">
                    <strong>${verdict}</strong>${renderSolution(solution)}
                </div>
            </section>`;
    }

    /**
     * Installe la réponse à la question en cours, ou place le clavier sur le bouton.
     *
     * @return {void}
     */
    afterRender() {
        const question = this.exercise.questions[this.state.results.length];
        if (this.state.isCorrecting) {
            const button = this.find('[data-action="goForward"]');
            if (button) {
                button.focus({ preventScroll: true });
                button.scrollIntoView({ block: 'nearest' });
            }
        } else if (question) {
            this.setUpAnswer(question, (answer) => this.correct(answer, question));
        }
    }

    /**
     * Corrige la question en cours. À la dernière, transmet le résultat du problème.
     *
     * @param {Object} answer Réponse donnée.
     * @param {import('../content/questions.js').Question} question Question.
     * @return {void}
     */
    correct(answer, question) {
        const result = {
            ...answer,
            verdict: describeResult(answer, question),
            lines: this.getWork(question).lines,
        };
        const results = [...this.state.results, result];
        this.setState({ results, isCorrecting: true, isHintShown: false, isDraftShown: false });
        store.patch('series', { steps: results });
        const { length } = this.exercise.questions;
        if (results.length === length) {
            const correctCount = results.filter(({ isCorrect }) => isCorrect).length;
            this.submitAnswer({
                isCorrect: correctCount >= length - MAX_MISTAKES,
                verdict: `${correctCount} question${correctCount > 1 ? 's' : ''} sur ${length}`,
            });
        }
    }

    /**
     * Passe à la question suivante.
     *
     * @return {void}
     */
    goForward() {
        this.setState({ isCorrecting: false });
        this.find('[data-current]').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
}

defineComponent('m-exercise-problem', ProblemExercise);
