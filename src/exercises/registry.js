/**
 * @file Correspondance entre exercices et composants.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { LessonPresentation } from './lesson.js';
import { ProblemExercise } from './problem.js';
import { ProofExercise } from './proof.js';
import { QuestionExercise } from './question.js';

/** Composant de chaque sorte d'exercice. */
const EXERCISE_COMPONENTS = {
    lesson: LessonPresentation,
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
 * Résume un exercice pour un bilan.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice aux nombres tirés.
 * @return {string} HTML.
 */
export function renderExerciseSummary(exercise) {
    return getExerciseComponent(exercise).renderSummary(exercise);
}
