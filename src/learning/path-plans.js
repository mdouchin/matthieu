/**
 * @file Exercices posés par le parcours : dans quel ordre, et sous quelle forme.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { createReference, FORMULAS } from '../content/exercises.js';
import { FORMULA_FORMS, isProperty, listForms } from '../content/formulas.js';
import { SHEETS } from '../content/sheets.js';
import { LEVELS } from '../core/constants.js';
import { shuffle } from '../core/random.js';
import { countLevelSuccesses, isSucceeded } from './path.js';
import { LESSON_STEPS } from './lesson-steps.js';
import { getEntry, hasBeenSeen } from './progress.js';

/** Exercices de chaque niveau posés en une fois dans « S'exercer ». */
const LEVEL_LENGTH = 2;

/** Problèmes et démonstrations posés en une fois. */
const SOLVE_LENGTH = 2;

const { RECOGNISE, FILL, WRITE, SPOT, SITUATION } = FORMULA_FORMS;

/** Questions entre une erreur et la même question, ou la formule à réécrire. */
const RETRY_DISTANCE = 3;

/**
 * Crée le repère d'une formule sous une forme donnée. Une propriété, en mots, n'en a qu'une.
 *
 * @param {import('../content/formulas.js').Formula} formula Formule.
 * @param {number} form Forme (voir FORMULA_FORMS).
 * @return {string} Repère.
 */
export function referToFormula(formula, form) {
    return `${formula.id}#${isProperty(formula) ? FILL : form}`;
}

/**
 * Crée le repère d'une formule à trou, jamais deux fois le même de suite s'il y en a plusieurs.
 *
 * @param {import('../content/formulas.js').Formula} formula Formule, déjà posée ou non.
 * @return {string} Repère ; la formule à reconnaître si elle n'a pas de trou.
 */
export function referToGap(formula) {
    const gaps = listForms(formula)
        .filter((form) => form % 10 === FILL)
        .map((form) => referToFormula(formula, form));
    const others = gaps.filter((reference) => reference !== formula.ref);
    const [gap = referToFormula(formula, RECOGNISE)] = shuffle(others.length ? others : gaps);
    return gap;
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
    return isShaky ? referToGap(exercise) : referToFormula(exercise, WRITE);
}

/**
 * Varie l'entraînement avant d'écrire les formules : un trou, une erreur à trouver ou une
 * situation. Chaque sorte ne sert qu'une fois tant que l'on peut.
 *
 * @param {import('../content/formulas.js').Formula[]} formulas Formules à apprendre.
 * @return {string[]} Repères, un par formule.
 */
function planPractice(formulas) {
    const kinds = shuffle([FILL, SPOT, SITUATION]);
    return formulas.map((formula) => {
        const forms = listForms(formula).map((form) => form % 10);
        const kind = kinds.find((candidate) => forms.includes(candidate)) || FILL;
        if (kinds.length > 1 && kinds.includes(kind)) {
            kinds.splice(kinds.indexOf(kind), 1);
        }
        return kind === FILL ? referToGap(formula) : referToFormula(formula, kind);
    });
}

/**
 * Choisit une formule d'une leçon précédente du chapitre, déjà apprise : la moins bien sue. Elle
 * oblige à choisir, au lieu de répéter ce que l'on vient de lire.
 *
 * @param {string} sheetId Leçon en cours.
 * @return {string[]} Repère, ou liste vide au début du chapitre.
 */
function planReminder(sheetId) {
    const rank = SHEETS.findIndex(({ id }) => id === sheetId);
    const earlier = SHEETS.slice(0, rank)
        .filter(({ chapter }) => chapter === SHEETS[rank].chapter)
        .map(({ id }) => id);
    const known = FORMULAS.filter(
        (formula) =>
            earlier.includes(formula.sheet) && !isProperty(formula) && isSucceeded(formula),
    );
    return shuffle(known)
        .sort((first, second) => getEntry(first).box - getEntry(second).box)
        .slice(0, 1)
        .map((formula) => referToFormula(formula, WRITE));
}

/**
 * Prépare l'apprentissage de formules : un entraînement par formule nouvelle, un rappel d'une
 * leçon précédente, puis chaque formule à écrire en entier. Les propriétés, en mots, n'ont qu'une
 * question.
 *
 * @param {import('../content/formulas.js').Formula[]} formulas Formules de la leçon.
 * @return {string[]} Repères, dans l'ordre.
 */
function planFormulas(formulas) {
    const written = shuffle(formulas.filter((formula) => !isProperty(formula)));
    const properties = shuffle(formulas.filter(isProperty));
    return [
        ...planPractice(written.filter((formula) => !isSucceeded(formula))),
        ...properties.map((formula) => referToFormula(formula, FILL)),
        ...planReminder(formulas[0].sheet),
        ...written.map((formula) => referToFormula(formula, WRITE)),
    ];
}

/**
 * Prépare la suite d'une erreur. Une formule mal écrite se complète, puis se réécrit ; un trou mal
 * rempli ramène à la formule entière, à reconnaître. Une question revient avec d'autres nombres ;
 * un exercice long ne revient pas.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice raté, tel qu'il est posé.
 * @return {Array<{distance: number, reference: string}>} Repères à insérer, dans l'ordre, et nombre
 *     de questions à laisser passer avant chacun.
 */
export function planRetries(exercise) {
    if (exercise.type === 'question') {
        return [{ distance: RETRY_DISTANCE, reference: createReference(exercise) }];
    }
    if (exercise.type !== 'formula') {
        return [];
    }
    if (isProperty(exercise)) {
        return [{ distance: RETRY_DISTANCE, reference: exercise.ref }];
    }
    if (exercise.form === WRITE) {
        return [
            { distance: 1, reference: referToGap(exercise) },
            { distance: RETRY_DISTANCE, reference: exercise.ref },
        ];
    }
    const isGap = exercise.form === FILL;
    const reference = isGap ? referToFormula(exercise, RECOGNISE) : referToGap(exercise);
    return [{ distance: 1, reference }];
}

/**
 * Range des exercices : jamais vus d'abord, puis ratés, puis réussis.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices.
 * @return {import('../content/exercises.js').Exercise[]} Exercices rangés.
 */
function sortByNeed(exercises) {
    const seen = exercises.filter(hasBeenSeen);
    return [
        ...exercises.filter((exercise) => !hasBeenSeen(exercise)),
        ...seen.filter((exercise) => !isSucceeded(exercise)),
        ...shuffle(seen.filter(isSucceeded)),
    ];
}

/**
 * Choisit les exercices de « S'exercer », du plus simple au plus dur. Un niveau où l'on a déjà
 * assez réussi n'est plus posé, sauf si toute l'étape est acquise : on la refait alors en entier.
 *
 * @param {import('./lesson-steps.js').LessonStep} step Étape.
 * @return {import('../content/exercises.js').Exercise[]} Exercices.
 */
function planTraining(step) {
    const { exercises, quotas } = step;
    const counts = countLevelSuccesses(step);
    const missing = LEVELS.filter((level) => counts[level] < quotas[level]);
    return (missing.length ? missing : LEVELS).flatMap((level) =>
        sortByNeed(exercises.filter((exercise) => exercise.level === level)).slice(
            0,
            Math.max(LEVEL_LENGTH, quotas[level]),
        ),
    );
}

/**
 * Choisit les questions d'une étape.
 *
 * @param {import('./lesson-steps.js').LessonStep} step Étape.
 * @return {string[]} Repères.
 */
export function planStep(step) {
    if (step.key === LESSON_STEPS.FORMULAS) {
        return planFormulas(step.exercises);
    }
    const chosen =
        step.key === LESSON_STEPS.TRAIN
            ? planTraining(step)
            : sortByNeed(step.exercises).slice(0, SOLVE_LENGTH);
    return chosen.map(createReference);
}
