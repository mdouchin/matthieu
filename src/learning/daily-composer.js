/**
 * @file Composition de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { isInChapter } from '../content/chapters.js';
import { createReference, EXERCISES, isLong } from '../content/exercises.js';
import { getSheet, getSheetExercises, SHEETS } from '../content/sheets.js';
import { listFamilySkills } from '../content/skills.js';
import { LEVELS } from '../core/constants.js';
import { getDayKey } from '../core/dates.js';
import { shuffle } from '../core/random.js';
import { store } from '../core/state.js';
import { getDailyLevel, getDailySettings, SESSION_SIZES } from './daily-settings.js';
import { isWithinLevel } from './level.js';
import { getEntry, hasBeenSeen, isAcquired, isDue, isRipe } from './progress.js';

/** Sortes d'étapes. Ces noms sont enregistrés : ne pas les changer. */
export const STEP_MODES = {
    REVIEW: 'review',
    SHEET: 'sheet',
    PRACTICE: 'practice',
    CURVE: 'curve',
    REASONING: 'reasoning',
    PROOF: 'proof',
    PROBLEM: 'problem',
    RETRY: 'retry',
};

/** Exercices courts nécessaires pour qu'une fiche soit le sujet d'une séance. */
const MIN_SHEET_EXERCISES = 3;

/** Séances de révisions en attente à partir desquelles on ralentit les nouveautés. */
const LATE_SESSIONS = 2;

/**
 * Trie une liste selon une note calculée une seule fois par élément.
 *
 * @param {Array} list Liste.
 * @param {function(*): number} getScore Note ; les plus petites viennent d'abord.
 * @return {Array} Copie triée.
 */
function sortByScore(list, getScore) {
    return list
        .map((element) => ({ element, score: getScore(element) }))
        .sort((first, second) => first.score - second.score)
        .map(({ element }) => element);
}

/**
 * Liste les exercices à revoir.
 *
 * @return {import('../content/exercises.js').Exercise[]} Exercices, du plus en retard au moins.
 */
function listReviews() {
    return sortByScore(EXERCISES.filter(isDue), (exercise) => getEntry(exercise).dueAt);
}

/**
 * Liste les exercices courts d'une fiche.
 *
 * @param {import('../content/sheets.js').Sheet} sheet Fiche.
 * @return {import('../content/exercises.js').Exercise[]} Exercices.
 */
function listShortExercises(sheet) {
    return getSheetExercises(sheet).filter((exercise) => !isLong(exercise));
}

/**
 * Choisit la fiche de la séance : la première jamais lue, dans l'ordre du cours, sinon la moins
 * bien sue, en changeant d'une séance à l'autre.
 *
 * @param {string} level Niveau.
 * @param {string} [previousId] Fiche de la séance précédente.
 * @return {import('../content/sheets.js').Sheet} Fiche.
 */
function pickSheet(level, previousId) {
    const candidates = SHEETS.filter(
        (sheet) =>
            isInChapter(sheet, getDailySettings().chapter) &&
            isWithinLevel(sheet, level) &&
            sheet.id !== previousId &&
            listShortExercises(sheet).length >= MIN_SHEET_EXERCISES,
    );
    const readSheets = store.get('readSheets');
    const unread = candidates.find((sheet) => !readSheets[sheet.id]);
    if (unread) {
        return unread;
    }
    const [weakest] = sortByScore(candidates, (sheet) => {
        const exercises = listShortExercises(sheet);
        return exercises.filter(isAcquired).length / exercises.length + Math.random() * 0.2;
    });
    return weakest;
}

/**
 * Choisit des exercices : à revoir d'abord, puis jamais vus, puis les autres. À égalité, ceux
 * du niveau de la séance passent devant.
 *
 * @param {import('../content/exercises.js').Exercise[]} candidates Exercices possibles.
 * @param {string} level Niveau.
 * @param {number} count Nombre d'exercices voulus.
 * @param {Set<string>} usedIds Exercices déjà dans la séance, complété au passage.
 * @return {import('../content/exercises.js').Exercise[]} Exercices choisis.
 */
function pickExercises(candidates, level, count, usedIds) {
    const suitable = candidates.filter(
        (exercise) => isWithinLevel(exercise, level) && !usedIds.has(exercise.id),
    );
    const ranked = sortByScore(shuffle(suitable), (exercise) => {
        const levelGap = LEVELS.indexOf(level) - LEVELS.indexOf(exercise.level);
        if (isRipe(exercise)) {
            return 0;
        }
        return (hasBeenSeen(exercise) ? 10 : 1) + levelGap;
    });
    const chosen = ranked.slice(0, count);
    chosen.forEach(({ id }) => usedIds.add(id));
    return chosen;
}

/**
 * Liste les chapitres où l'on peut proposer des exercices : celui de la fiche du jour, et ceux
 * dont une fiche est déjà lue. Un chapitre qui n'est pas commencé attend son tour.
 *
 * @param {import('../content/sheets.js').Sheet} sheet Fiche du jour.
 * @return {Set<string>} Chapitres.
 */
function listStartedChapters(sheet) {
    const readSheets = store.get('readSheets');
    const { chapter } = getDailySettings();
    const started = SHEETS.filter((item) => readSheets[item.id] && isInChapter(item, chapter));
    return new Set([sheet, ...started].map((item) => item.chapter));
}

/**
 * Liste les exercices d'une activité.
 *
 * @param {string} family Activité (voir skills.js).
 * @param {function(import('../content/exercises.js').Exercise): boolean} isWanted Tri.
 * @return {import('../content/exercises.js').Exercise[]} Exercices.
 */
function listFamily(family, isWanted) {
    const skills = listFamilySkills(family);
    return EXERCISES.filter((exercise) => skills.includes(exercise.skill) && isWanted(exercise));
}

/**
 * Transforme des exercices en étapes, avec leurs nombres.
 *
 * @param {string} mode Sorte d'étape.
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices.
 * @return {Object[]} Étapes.
 */
export function createSteps(mode, exercises) {
    return exercises.map((exercise) => ({ mode, exerciseId: createReference(exercise) }));
}

/**
 * Adapte la séance au retard : au-delà de quelques séances de révisions en attente, la moitié des
 * exercices de la fiche laisse la place à des révisions. La durée ne change pas.
 *
 * @param {{reviews: number, practice: number}} size Nombre d'exercices prévus.
 * @param {number} waitingCount Exercices à revoir.
 * @return {Object} Nombre d'exercices adapté.
 */
function balanceSize(size, waitingCount) {
    if (waitingCount <= size.reviews * LATE_SESSIONS) {
        return size;
    }
    const moved = Math.floor(size.practice / 2);
    return { ...size, reviews: size.reviews + moved, practice: size.practice - moved };
}

/**
 * Compose une séance : révisions, une fiche de cours et ses exercices, une courbe à lire, un
 * raisonnement, puis un exercice long.
 *
 * @param {Object} [announced] Séance déjà annoncée, dont on garde la fiche.
 * @return {Object} Séance, prête pour la tranche « daily ».
 */
export function composeSession(announced) {
    const level = getDailyLevel();
    const settings = getDailySettings();
    const kept = announced && announced.level === level ? getSheet(announced.sheetId) : undefined;
    const isKept = kept && isInChapter(kept, settings.chapter);
    const sheet = isKept
        ? kept
        : pickSheet(level, announced ? announced.previousSheetId : undefined);

    const allReviews = listReviews();
    const size = balanceSize(SESSION_SIZES[settings.size], allReviews.length);
    const reviews = shuffle(allReviews.slice(0, size.reviews));
    const usedIds = new Set(reviews.map(({ id }) => id));
    const pick = (candidates, count) => pickExercises(candidates, level, count, usedIds);
    const chapters = listStartedChapters(sheet);
    const isShort = (exercise) => !isLong(exercise) && chapters.has(exercise.chapter);
    const isLongStarted = (exercise) => isLong(exercise) && chapters.has(exercise.chapter);
    const hasLongExercise = settings.problems === 'avec';

    const practice = pick(listShortExercises(sheet), size.practice);
    const missingCount = size.practice - practice.length;
    practice.push(...pick(listFamily('calculer', isShort), missingCount));
    const curves = pick(listFamily('lire', isShort), size.curves);
    const reasoning = pick(listFamily('raisonner', isShort), size.reasoning);
    const proofs = pick(listFamily('raisonner', isLongStarted), hasLongExercise ? size.proofs : 0);
    const problems = pick(
        listFamily('chercher', isLongStarted),
        hasLongExercise ? size.problems : 0,
    );

    const isNewSheet = !store.get('readSheets')[sheet.id];
    const half = Math.ceil(reviews.length / 2);
    return {
        day: getDayKey(),
        level,
        sheetId: sheet.id,
        steps: [
            ...createSteps(STEP_MODES.REVIEW, reviews.slice(0, half)),
            ...(isNewSheet ? [{ mode: STEP_MODES.SHEET, sheetId: sheet.id }] : []),
            ...createSteps(STEP_MODES.PRACTICE, practice),
            ...createSteps(STEP_MODES.CURVE, curves),
            ...createSteps(STEP_MODES.REASONING, reasoning),
            ...createSteps(STEP_MODES.REVIEW, reviews.slice(half)),
            ...createSteps(STEP_MODES.PROOF, proofs),
            ...createSteps(STEP_MODES.PROBLEM, problems),
        ],
        position: 0,
        correct: 0,
        answered: 0,
        mistakes: [],
        waitingReviews: allReviews.length - reviews.length,
        isDone: false,
    };
}
