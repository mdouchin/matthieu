/**
 * @file Correspondance entre exercices et composants.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';
import { AutomatismExercise } from './automatism.js';
import { CheckExercise, FormulaExercise } from './formula.js';
import { ProblemExercise } from './problem.js';
import { ProofExercise } from './proof.js';
import { QuestionExercise } from './question.js';

/** Composant de chaque sorte d'exercice. */
const EXERCISE_COMPONENTS = {
    automatism: AutomatismExercise,
    check: CheckExercise,
    formula: FormulaExercise,
    problem: ProblemExercise,
    proof: ProofExercise,
    question: QuestionExercise,
};

/**
 * Donne le composant d'un exercice.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {typeof import('../core/component.js').Component} Classe du composant.
 */
export function getExerciseComponent(exercise) {
    return EXERCISE_COMPONENTS[exercise.type];
}

/**
 * Rappelle les réponses à retenir, à la fin d'une série.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices ratés.
 * @return {string} HTML, vide sans erreur.
 */
export function renderMistakes(exercises) {
    const summaries = joinHtml(
        exercises,
        (exercise) => `<div class="cor">${renderExerciseSummary(exercise)}</div>`,
    );
    return summaries ? `<div class="fb"><strong>À retenir</strong>${summaries}</div>` : '';
}

/**
 * Résume un exercice pour un bilan.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice aux nombres tirés.
 * @return {string} HTML.
 */
export function renderExerciseSummary(exercise) {
    return getExerciseComponent(exercise).renderSummary(exercise);
}
