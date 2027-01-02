/**
 * @file « Je la connais » : écrire une formule tout de suite, sans l'entraînement qui précède.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getExercise, getExerciseId } from '../content/exercises.js';
import { FORMULA_FORMS, isProperty } from '../content/formulas.js';
import { SERIES_KINDS } from '../core/constants.js';
import { store } from '../core/state.js';
import { referToFormula } from './path-plans.js';
import { LESSON_STEPS } from './lesson-steps.js';
import { showExercise } from './series.js';

/**
 * Donne les questions d'une leçon qui restent, celle affichée comprise, et de quoi les remplacer.
 *
 * @return {{references: string[], replace: function(string[]): void}|null} Repères des questions
 *     sur les formules, ou null si l'on n'est pas en train de les apprendre.
 */
function getRemaining() {
    const { kind, path, position } = store.get('series');
    if (kind === SERIES_KINDS.PATH && path.stepKey === LESSON_STEPS.FORMULAS && path.sheetId) {
        return {
            references: path.queue.slice(position),
            replace: (references) => {
                const queue = [...path.queue.slice(0, position), ...references];
                store.patch('series', { path: { ...path, queue }, total: queue.length });
            },
        };
    }
    return null;
}

/**
 * Liste les formules de la leçon qui restent à écrire, sans les rappels d'autres leçons.
 *
 * @return {import('../content/exercises.js').Exercise[]} Formules, sans répétition.
 */
function listLessonFormulas() {
    const { exercise } = store.get('series');
    const { references } = getRemaining();
    const ids = [...new Set(references.map(getExerciseId))];
    return ids
        .map(getExercise)
        .filter((formula) => formula.sheet === exercise.sheet && !isProperty(formula));
}

/**
 * Dit si l'on peut déclarer connaître la formule affichée.
 *
 * @return {boolean} Faux si on l'écrit déjà, ou hors de l'apprentissage d'une leçon.
 */
export function canClaim() {
    const { exercise } = store.get('series');
    return (
        exercise.type === 'formula' &&
        exercise.form !== FORMULA_FORMS.WRITE &&
        !isProperty(exercise) &&
        getRemaining() !== null
    );
}

/**
 * Dit si l'on peut déclarer connaître toutes les formules de la leçon : au début, et s'il y en a
 * plusieurs.
 *
 * @return {boolean} Vrai à la première question.
 */
export function canClaimAll() {
    const { path } = store.get('series');
    const isStart = !path || Object.keys(path.firstTries).length === 0;
    return canClaim() && isStart && listLessonFormulas().length > 1;
}

/**
 * Passe directement à l'écriture de la formule affichée. Ses autres questions disparaissent : une
 * erreur les fera revenir.
 *
 * @return {void}
 */
export function claimFormula() {
    const { exercise } = store.get('series');
    const { references, replace } = getRemaining();
    const others = references.filter((reference) => getExerciseId(reference) !== exercise.id);
    const written = referToFormula(exercise, FORMULA_FORMS.WRITE);
    replace([written, ...others]);
    showExercise(getExercise(written));
}

/**
 * Passe directement à l'écriture de toutes les formules de la leçon. Les propriétés, en mots,
 * gardent leur question.
 *
 * @return {void}
 */
export function claimAll() {
    const { references, replace } = getRemaining();
    const written = listLessonFormulas().map((formula) =>
        referToFormula(formula, FORMULA_FORMS.WRITE),
    );
    const properties = references.filter((reference) => isProperty(getExercise(reference)));
    replace([...written, ...properties]);
    showExercise(getExercise(written[0]));
}
