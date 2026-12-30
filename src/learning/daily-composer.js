/**
 * @file Composition de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { isInChapter } from '../content/chapters.js';
import { EXERCISES, FORMULAS, getExercise, getExerciseId, isLong } from '../content/exercises.js';
import { getSheet, SHEETS } from '../content/sheets.js';
import { getDayKey } from '../core/dates.js';
import { shuffle } from '../core/random.js';
import { getDailyLevel, getDailySettings, SESSION_SIZES } from './daily-settings.js';
import { planStep, referToReview } from './path-plans.js';
import { getLessonSteps, isStepPending, LESSON_STEPS } from './path.js';
import { getEntry, hasBeenSeen, isDue } from './progress.js';

/**
 * Sortes d'étapes. Ces noms sont enregistrés : ne pas les changer. « curve » et « reasoning »
 * viennent d'anciennes séances.
 */
export const STEP_MODES = {
    REVIEW: 'review',
    SHEET: 'sheet',
    FORMULA: 'formula',
    PRACTICE: 'practice',
    CURVE: 'curve',
    REASONING: 'reasoning',
    PROOF: 'proof',
    PROBLEM: 'problem',
    RETRY: 'retry',
};

/** Durée moyenne d'une étape, en minutes. */
export const STEP_MINUTES = {
    [STEP_MODES.REVIEW]: 0.8,
    [STEP_MODES.SHEET]: 2,
    [STEP_MODES.FORMULA]: 0.4,
    [STEP_MODES.PRACTICE]: 1,
    [STEP_MODES.CURVE]: 0.8,
    [STEP_MODES.REASONING]: 0.6,
    [STEP_MODES.PROOF]: 3,
    [STEP_MODES.PROBLEM]: 7,
    [STEP_MODES.RETRY]: 1,
};

/**
 * Séances de révisions en attente à partir desquelles on ralentit : la moitié du temps de la leçon
 * va aux révisions, puis presque tout.
 */
const LATE_SESSIONS = 2;
const VERY_LATE_SESSIONS = 4;

/** Exercices courts d'une séance quand toutes les leçons sont validées, au moins et au plus. */
const MIN_EXTRA = 2;
const MAX_EXTRA = 8;

/**
 * Liste les exercices et les formules à revoir.
 *
 * @return {import('../content/exercises.js').Exercise[]} Exercices, du plus en retard au moins.
 */
function listReviews() {
    return [...EXERCISES, ...FORMULAS]
        .filter(isDue)
        .sort((first, second) => getEntry(first).dueAt - getEntry(second).dueAt);
}

/**
 * Adapte la séance au retard : au-delà de quelques séances de révisions en attente, une partie du
 * temps prévu pour la leçon va aux révisions. La durée ne change pas, et le parcours avance toujours
 * d'une étape.
 *
 * @param {{reviews: number, minutes: number}} size Révisions, et minutes pour la leçon.
 * @param {number} waitingCount Exercices à revoir.
 * @return {{reviews: number, minutes: number}} Taille adaptée.
 */
function balanceSize(size, waitingCount) {
    if (waitingCount <= size.reviews * LATE_SESSIONS) {
        return size;
    }
    const isVeryLate = waitingCount > size.reviews * VERY_LATE_SESSIONS;
    const moved = isVeryLate ? size.minutes : size.minutes / 2;
    const { [STEP_MODES.REVIEW]: reviewMinutes } = STEP_MINUTES;
    return {
        reviews: size.reviews + Math.floor(moved / reviewMinutes),
        minutes: size.minutes - moved,
    };
}

/**
 * Choisit la sorte d'étape d'un exercice de la leçon.
 *
 * @param {string} reference Repère de l'exercice.
 * @return {string} Sorte (voir STEP_MODES).
 */
function getMode(reference) {
    const { type } = getExercise(reference);
    const modes = {
        formula: STEP_MODES.FORMULA,
        proof: STEP_MODES.PROOF,
        problem: STEP_MODES.PROBLEM,
    };
    return modes[type] || STEP_MODES.PRACTICE;
}

/**
 * Additionne la durée de plusieurs étapes.
 *
 * @param {Object[]} steps Étapes de la séance.
 * @return {number} Minutes.
 */
export function countMinutes(steps) {
    return steps.reduce((total, { mode }) => total + STEP_MINUTES[mode], 0);
}

/**
 * Transforme une étape de leçon en étapes de séance.
 *
 * @param {string} sheetId Fiche.
 * @param {import('./path.js').LessonStep} step Étape de la leçon.
 * @return {Object[]} Étapes de séance.
 */
function expandStep(sheetId, step) {
    const place = { sheetId, stepKey: step.key };
    return step.key === LESSON_STEPS.READ
        ? [{ mode: STEP_MODES.SHEET, ...place }]
        : planStep(step).map((exerciseId) => ({
              mode: getMode(exerciseId),
              exerciseId,
              ...place,
          }));
}

/**
 * Avance dans le parcours : les étapes à valider, dans l'ordre, tant que la durée le permet. Une
 * étape n'est jamais coupée, sauf les problèmes, qui sont longs.
 *
 * @param {number} budget Minutes.
 * @return {Object[]} Étapes de séance, vides si toutes les leçons sont validées.
 */
function composeLessons(budget) {
    const { chapter, problems } = getDailySettings();
    const isWanted = ({ key }) => problems === 'avec' || key !== LESSON_STEPS.SOLVE;
    const pending = SHEETS.filter((sheet) => isInChapter(sheet, chapter)).flatMap(({ id }) =>
        getLessonSteps(id)
            .filter((step) => isWanted(step) && isStepPending(id, step))
            .map((step) => ({ id, step })),
    );
    const chosen = [];
    for (const { id, step } of pending) {
        const added = expandStep(id, step);
        const parts = step.key === LESSON_STEPS.SOLVE ? added.map((item) => [item]) : [added];
        for (const part of parts) {
            // on arrondit au plus près : mieux vaut finir une étape que s'arrêter juste avant
            if (chosen.length && countMinutes(chosen) + countMinutes(part) / 2 > budget) {
                return chosen;
            }
            chosen.push(...part);
        }
    }
    return chosen;
}

/**
 * Compose l'entraînement quand toutes les leçons sont validées : ce que l'on n'a jamais vu, puis
 * ce que l'on sait le moins, et un exercice long.
 *
 * @param {number} budget Minutes.
 * @return {Object[]} Étapes de séance.
 */
function composeExtra(budget) {
    const { chapter, problems } = getDailySettings();
    const getRank = (exercise) => (hasBeenSeen(exercise) ? 1 + getEntry(exercise).box : 0);
    const ranked = shuffle(EXERCISES.filter((exercise) => isInChapter(exercise, chapter))).sort(
        (first, second) => getRank(first) - getRank(second),
    );
    const longCount = problems === 'avec' && budget > MIN_EXTRA ? 1 : 0;
    const shortCount = Math.max(MIN_EXTRA, Math.min(MAX_EXTRA, budget));
    const chosen = [
        ...ranked.filter((exercise) => !isLong(exercise)).slice(0, shortCount),
        ...ranked.filter(isLong).slice(0, longCount),
    ];
    return chosen.map((exercise) => {
        const exerciseId = referToReview(exercise);
        return { mode: getMode(exerciseId), exerciseId, sheetId: exercise.sheet };
    });
}

/**
 * Compose une séance : les révisions, puis la suite du parcours.
 *
 * @return {Object} Séance, prête pour la tranche « daily ».
 */
export function composeSession() {
    const allReviews = listReviews();
    const size = balanceSize(SESSION_SIZES[getDailySettings().size], allReviews.length);
    const lessons = composeLessons(size.minutes);
    const work = lessons.length ? lessons : composeExtra(size.minutes);
    const usedIds = new Set(work.map(({ exerciseId = '' }) => getExerciseId(exerciseId)));
    // une formule ou un exercice de la leçon n'est pas aussi révisé le même jour
    const reviews = allReviews.filter(({ id }) => !usedIds.has(id)).slice(0, size.reviews);
    return {
        day: getDayKey(),
        level: getDailyLevel(),
        sheetId: getSheet(work[0].sheetId).id,
        steps: [
            ...shuffle(reviews).map((exercise) => ({
                mode: STEP_MODES.REVIEW,
                exerciseId: referToReview(exercise),
            })),
            ...work,
        ],
        position: 0,
        correct: 0,
        answered: 0,
        mistakes: [],
        waitingReviews: allReviews.length - reviews.length,
        isDone: false,
    };
}
