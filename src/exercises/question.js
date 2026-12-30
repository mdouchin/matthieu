/**
 * @file Question courte, à taper ou à choisir.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderOption } from '../content/questions.js';
import { defineComponent } from '../core/component.js';
import { renderText } from '../math/display.js';
import { renderFigure } from '../math/figure.js';
import { renderSolution } from '../math/solution.js';
import { describeResult, ExerciseComponent } from './exercise-component.js';

/** Question courte, à taper ou à choisir. */
export class QuestionExercise extends ExerciseComponent {
    state = { isHintShown: false, isDraftShown: false };

    /**
     * Résume l'exercice dans un bilan.
     *
     * @param {import('../content/exercises.js').Exercise} exercise Exercice.
     * @return {string} HTML.
     */
    static renderSummary({ questions: [question] }) {
        return `
            ${renderText(question.text)}
            ${question.figure ? renderFigure(question.figure) : ''}
            <div>→ <b>${renderOption(question, question.options[0])}</b></div>`;
    }

    /**
     * Affiche la question.
     *
     * @return {string} HTML.
     */
    render() {
        return this.renderHeading() + this.renderQuestion(this.exercise.questions[0]);
    }

    /**
     * Installe la réponse.
     *
     * @return {void}
     */
    afterRender() {
        const [question] = this.exercise.questions;
        this.setUpAnswer(question, (answer) =>
            this.submitAnswer({
                ...answer,
                verdict: describeResult(answer, question),
                details: renderSolution(question.solution),
            }),
        );
    }
}

defineComponent('m-exercise-question', QuestionExercise);
