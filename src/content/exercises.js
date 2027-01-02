/**
 * @file Exercices, construits à partir des données.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { DATA } from 'matthieu:content';
import { createRandom, pickSeed } from '../core/random.js';
import { drawTemplate, fillTemplate } from '../math/template.js';
import { buildFormulaQuestion, FORMULA_FORMS, listForms } from './formulas.js';
import { buildQuestion } from './questions.js';
import { LONG_TYPES } from './skills.js';

/**
 * @typedef {Object} Exercise Un exercice.
 * @property {string} id Identifiant stable, lié à la progression enregistrée.
 * @property {string} type Sorte d'exercice : 'question', 'proof', 'problem', 'formula' (à connaître
 *     par cœur), 'check' (bilan de départ) ou 'automatism'.
 * @property {string} skill Compétence travaillée (voir skills.js).
 * @property {string} chapter Chapitre (voir chapters.js).
 * @property {string} level Niveau.
 * @property {string} sheet Fiche de cours liée.
 * @property {boolean} [isExtra] Vrai pour un approfondissement : jamais dans un test ni un devoir.
 * @property {string} [title] Titre d'un problème ou d'une démonstration.
 * @property {string} [text] Texte d'un problème.
 * @property {string} [figure] Figure d'un problème (voir math/figure.js).
 * @property {import('./questions.js').Question[]} [questions] Questions : une seule pour une
 *     question courte.
 * @property {string} [statement] Énoncé d'une démonstration.
 * @property {string[]} [steps] Étapes d'une démonstration, dans l'ordre.
 * @property {string[]} [extras] Étapes en trop.
 * @property {number[][]} [orders] Ordres acceptés : rangs des étapes.
 * @property {string} [comment] Commentaire de la démonstration.
 * @property {string} [about] Notion vérifiée par une question de bilan.
 * @property {number} [form] Forme sous laquelle une formule est posée (voir formulas.js).
 * @property {string} [ref] Repère d'un exercice dont les nombres sont tirés : « id#graine ».
 */

/** Signe entre l'identifiant d'un exercice et la graine de ses nombres. */
const REFERENCE_SEPARATOR = '#';

/**
 * Tous les exercices de l'application, avec leurs nombres encore variables.
 *
 * @type {Exercise[]}
 */
export const EXERCISES = DATA.exercises;

/**
 * Formules à connaître par cœur. Elles ont leur progression, mais pas de niveau ni de test.
 *
 * @type {import('./formulas.js').Formula[]}
 */
export const FORMULAS = DATA.formulas;

/** Questions des bilans de départ : elles vérifient ce qu'il faut savoir avant un chapitre. */
export const CHECKS = DATA.checks;

/** Questions d'automatismes. Elles ont leur progression, mais pas de niveau ni de test. */
export const AUTOMATISMS = DATA.automatisms;

/** Tout ce qui se pose, par identifiant. */
const EXERCISES_BY_ID = new Map(
    [...EXERCISES, ...FORMULAS, ...CHECKS, ...AUTOMATISMS].map((exercise) => [
        exercise.id,
        exercise,
    ]),
);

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
 * Pose une formule. La graine est le numéro de sa forme (voir FORMULA_FORMS). Une graine tirée au
 * sort, sans forme connue, donne un trou si elle est paire, et la formule entière sinon.
 *
 * @param {import('./formulas.js').Formula} formula Formule.
 * @param {number} seed Graine.
 * @return {Exercise} Formule prête à être posée.
 */
function drawFormula(formula, seed) {
    const forms = listForms(formula);
    const gaps = forms.filter((number) => number % 10 === FORMULA_FORMS.FILL);
    const isGapWanted = seed % 2 === 0 && gaps.length > 0;
    const fallback = isGapWanted ? gaps[(seed / 2) % gaps.length] : FORMULA_FORMS.WRITE;
    const [only] = forms;
    const known = forms.includes(seed) ? seed : fallback;
    const number = forms.length === 1 ? only : known;
    const ref = `${formula.id}${REFERENCE_SEPARATOR}${number}`;
    const questions = [buildFormulaQuestion(formula, number)];
    return { ...formula, ref, form: number % 10, questions };
}

/**
 * Tire les nombres d'un exercice. La même graine donne toujours les mêmes nombres.
 *
 * @param {Exercise} exercise Exercice.
 * @param {number} [seed] Graine.
 * @return {Exercise} Exercice prêt à être posé, avec son repère.
 */
export function drawExercise(exercise, seed = pickSeed()) {
    if (exercise.type === 'formula') {
        return drawFormula(exercise, seed);
    }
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
