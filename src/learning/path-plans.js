/**
 * @file Exercices posés par le parcours : dans quel ordre, et sous quelle forme.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { createReference } from '../content/exercises.js';
import { FORMULA_FORMS, isProperty } from '../content/formulas.js';
import { shuffle } from '../core/random.js';
import { isSucceeded, LESSON_STEPS } from './path.js';
import { getEntry, hasBeenSeen } from './progress.js';

/** Exercices posés en une fois, pour chaque étape. */
const STEP_LENGTHS = { apply: 5, train: 5, solve: 2 };

/**
 * Crée le repère d'une formule sous une forme donnée. Une propriété, en mots, n'en a qu'une.
 *
 * @param {import('../content/exercises.js').Exercise} formula Formule.
 * @param {number} form Forme (voir FORMULA_FORMS).
 * @return {string} Repère.
 */
export function referToFormula(formula, form) {
    return `${formula.id}#${isProperty(formula) ? FORMULA_FORMS.FILL : form}`;
}

/**
 * Crée le repère d'un exercice à revoir. Une formule mal sue se complète ; une formule mieux sue
 * s'écrit en entier.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {string} Repère.
 */
export function referToReview(exercise) {
    if (exercise.type !== 'formula') {
        return createReference(exercise);
    }
    const isShaky = getEntry(exercise).box <= 1;
    return referToFormula(exercise, isShaky ? FORMULA_FORMS.FILL : FORMULA_FORMS.WRITE);
}

/**
 * Prépare l'apprentissage de formules, en trois tours : reconnaître, compléter, écrire. Une
 * formule déjà sue ne revient que sous sa forme la plus exigeante.
 *
 * @param {import('../content/exercises.js').Exercise[]} formulas Formules.
 * @return {string[]} Repères, dans l'ordre.
 */
function planFormulas(formulas) {
    const { RECOGNISE, FILL, WRITE } = FORMULA_FORMS;
    const refer = (list, form) => shuffle(list).map((formula) => referToFormula(formula, form));
    const isNew = (formula) => !isSucceeded(formula);
    const written = formulas.filter((formula) => !isProperty(formula));
    return [
        ...refer(written.filter(isNew), RECOGNISE),
        ...refer(formulas.filter(isProperty), FILL),
        ...refer(written.filter(isNew), FILL),
        ...refer(written, WRITE),
    ];
}

/**
 * Choisit les questions d'une étape. Viennent d'abord les exercices jamais vus, du plus simple au
 * plus difficile, puis les ratés, puis les réussis.
 *
 * @param {import('./path.js').LessonStep} step Étape.
 * @return {string[]} Repères.
 */
export function planStep({ key, exercises }) {
    if (key === LESSON_STEPS.FORMULAS) {
        return planFormulas(exercises);
    }
    const unseen = exercises.filter((exercise) => !hasBeenSeen(exercise));
    const seen = exercises.filter(hasBeenSeen);
    const failed = seen.filter((exercise) => !isSucceeded(exercise));
    const known = shuffle(seen.filter(isSucceeded));
    return [...unseen, ...failed, ...known].slice(0, STEP_LENGTHS[key]).map(createReference);
}
