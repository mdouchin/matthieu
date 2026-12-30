/**
 * @file Choix de la question suivante.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { DAY, MINUTE } from '../core/constants.js';
import { flipCoin, pickRandom, pickWeighted } from '../core/random.js';
import { getEntry, hasBeenSeen, isDue } from './progress.js';

/** Nombre de questions pendant lesquelles un même exercice n'est pas reposé. */
const MEMORY_SIZE = 8;
const RETRY_DELAY = 15 * MINUTE;
const NEW_EXERCISE_RATE = 0.4;

/**
 * Calcule la chance d'une compétence d'être tirée. Elle croît peu avec le nombre d'exercices.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices de la compétence.
 * @return {number} Poids.
 */
export function getSkillWeight(exercises) {
    return Math.sqrt(exercises.length);
}

/**
 * Regroupe des exercices par compétence.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices.
 * @return {Object<string, import('../content/exercises.js').Exercise[]>} Exercices par compétence.
 */
export function groupBySkill(exercises) {
    const groups = {};
    for (const exercise of exercises) {
        groups[exercise.skill] = groups[exercise.skill] || [];
        groups[exercise.skill].push(exercise);
    }
    return groups;
}

/**
 * Choisit un exercice jamais vu : la compétence d'abord, pour que les petites sortent aussi.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices jamais vus.
 * @return {import('../content/exercises.js').Exercise} Exercice choisi.
 */
function pickNewExercise(exercises) {
    const groups = groupBySkill(exercises);
    const skill = pickWeighted(Object.keys(groups), (key) => getSkillWeight(groups[key]));
    return pickRandom(groups[skill]);
}

/**
 * Mesure l'urgence d'une révision.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice à revoir.
 * @return {number} Poids, plus élevé pour un exercice mal su, en retard ou oublié.
 */
function getReviewUrgency(exercise) {
    const { box, dueAt, seenAt } = getEntry(exercise);
    const now = Date.now();
    const lateness = Math.min(5, (now - dueAt) / DAY);
    const oldness = Math.min(3, (now - (seenAt || dueAt)) / (10 * DAY));
    return 7 - box + lateness + oldness;
}

/**
 * Choisit parmi les exercices dont la révision approche le plus.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices déjà vus.
 * @return {import('../content/exercises.js').Exercise} Exercice choisi.
 */
function pickNextReview(exercises) {
    const byDate = exercises
        .slice()
        .sort((first, second) => getEntry(first).dueAt - getEntry(second).dueAt);
    return pickRandom(byDate.slice(0, 8));
}

/**
 * Écarte les exercices posés récemment, sauf s'il ne reste presque plus rien.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices possibles.
 * @param {string[]} recentKeys Exercices posés récemment.
 * @return {import('../content/exercises.js').Exercise[]} Exercices restants, jamais vide.
 */
function avoidRecent(exercises, recentKeys) {
    const lastKey = recentKeys[recentKeys.length - 1];
    let candidates = exercises.filter((exercise) => !recentKeys.includes(exercise.id));
    if (candidates.length < 5) {
        candidates = exercises.filter((exercise) => exercise.id !== lastKey);
    }
    return candidates.length ? candidates : exercises;
}

/**
 * Trouve les exercices ratés il y a moins de 15 minutes, à reposer vite.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices possibles.
 * @param {string[]} recentKeys Exercices posés récemment.
 * @return {import('../content/exercises.js').Exercise[]} Exercices à rattraper.
 */
function findRetries(exercises, recentKeys) {
    const lastKeys = recentKeys.slice(-3);
    return exercises.filter((exercise) => {
        if (!isDue(exercise) || lastKeys.includes(exercise.id)) {
            return false;
        }
        const { box, seenAt } = getEntry(exercise);
        return box === 0 && Date.now() - (seenAt || 0) < RETRY_DELAY;
    });
}

/**
 * Choisit la question suivante, en alternant rattrapages, nouveautés et révisions.
 *
 * @param {import('../content/exercises.js').Exercise[]} exercises Exercices possibles, non vides.
 * @param {string[]} recentKeys Exercices posés récemment.
 * @return {import('../content/exercises.js').Exercise} Exercice choisi.
 */
export function pickExercise(exercises, recentKeys) {
    const retries = findRetries(exercises, recentKeys);
    if (retries.length && flipCoin()) {
        return pickRandom(retries);
    }
    const candidates = avoidRecent(exercises, recentKeys);
    const dueExercises = candidates.filter(isDue);
    const newExercises = candidates.filter((exercise) => !hasBeenSeen(exercise));
    if (newExercises.length && (!dueExercises.length || Math.random() < NEW_EXERCISE_RATE)) {
        return pickNewExercise(newExercises);
    }
    if (dueExercises.length) {
        return pickWeighted(dueExercises, getReviewUrgency);
    }
    return pickNextReview(candidates);
}

/**
 * Ajoute un exercice aux questions récentes.
 *
 * @param {string[]} recentKeys Exercices posés récemment.
 * @param {import('../content/exercises.js').Exercise} exercise Exercice posé.
 * @return {string[]} Nouvelle liste.
 */
export function rememberExercise(recentKeys, exercise) {
    return [...recentKeys, exercise.id].slice(-MEMORY_SIZE);
}
