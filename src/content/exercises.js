/**
 * @file Exercices, construits à partir des données.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { DATA } from 'matthieu:content';
import { createRandom, pickSeed } from '../core/random.js';
import { drawTemplate, fillTemplate } from '../math/template.js';
import { buildQuestion } from './questions.js';
import { LONG_TYPES } from './skills.js';

/**
 * @typedef {Object} Exercise Un exercice.
 * @property {string} id Identifiant stable, lié à la progression enregistrée.
 * @property {string} type Sorte d'exercice : 'question', 'proof' ou 'problem'.
 * @property {string} skill Compétence travaillée (voir skills.js).
 * @property {string} chapter Chapitre (voir chapters.js).
 * @property {string} level Niveau.
 * @property {string} sheet Fiche de cours liée.
 * @property {string} [title] Titre d'un problème ou d'une démonstration.
 * @property {string} [text] Texte d'un problème.
 * @property {string} [figure] Figure d'un problème (voir math/figure.js).
 * @property {import('./questions.js').Question[]} [questions] Questions : une seule pour une
 *     question courte.
 * @property {string} [ref] Repère d'un exercice dont les nombres sont tirés : « id#graine ».
 */

const REFERENCE_SEPARATOR = '#';

/** Tous les exercices de l'application, avec leurs nombres encore variables. */
export const EXERCISES = DATA.exercises;

const EXERCISES_BY_ID = new Map(EXERCISES.map((exercise) => [exercise.id, exercise]));

/**
 * Dit si un exercice demande plusieurs minutes.
 *
 * @param {Exercise} exercise Exercice.
 * @return {boolean} Vrai pour une démonstration ou un problème.
 */
export function isLong(exercise) {
    return LONG_TYPES.has(exercise.type);
}

/**
 * Tire les nombres d'un exercice. La même graine donne toujours les mêmes nombres.
 *
 * @param {Exercise} exercise Exercice.
 * @param {number} [seed] Graine.
 * @return {Exercise} Exercice prêt à être posé, avec son repère.
 */
export function drawExercise(exercise, seed = pickSeed()) {
    const ref = `${exercise.id}${REFERENCE_SEPARATOR}${seed}`;
    if (!exercise.questions) {
        return { ...exercise, ref };
    }
    return drawTemplate(exercise, createRandom(seed), (values) => {
        const questions = exercise.questions.map((question) => buildQuestion(question, values));
        if (!questions.every(Boolean)) {
            return null;
        }
        const text = exercise.text ? fillTemplate(exercise.text, values) : '';
        const figure = exercise.figure ? fillTemplate(exercise.figure, values) : '';
        return { ...exercise, ref, text, figure, questions };
    });
}

/**
 * Trouve un exercice.
 *
 * @param {string} reference Identifiant, ou repère « id#graine » pour retrouver les mêmes nombres.
 * @return {Exercise|undefined} L'exercice.
 */
export function getExercise(reference) {
    const [id, seed] = String(reference).split(REFERENCE_SEPARATOR);
    const exercise = EXERCISES_BY_ID.get(id);
    return exercise && seed ? drawExercise(exercise, Number(seed)) : exercise;
}

/**
 * Tire les nombres d'un exercice et donne son repère, à enregistrer.
 *
 * @param {Exercise} exercise Exercice.
 * @return {string} Repère « id#graine ».
 */
export function createReference(exercise) {
    return `${exercise.id}${REFERENCE_SEPARATOR}${pickSeed()}`;
}

/**
 * Retire la graine d'un repère.
 *
 * @param {string} reference Repère.
 * @return {string} Identifiant de l'exercice.
 */
export function getExerciseId(reference) {
    return reference.split(REFERENCE_SEPARATOR)[0];
}
