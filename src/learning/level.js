/**
 * @file Estimation du niveau.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { LEVELS, MIN_ANSWERS_FOR_LEVEL, PASS_RATE } from '../core/constants.js';
import { EXERCISES } from '../content/exercises.js';
import { getEntry, isAcquired } from './progress.js';

/**
 * Calcule les statistiques de chaque niveau.
 *
 * @return {Object<string, {total: number, answered: number, correct: number, acquired: number}>}
 *     Par niveau : exercices, réponses « à froid », réponses justes et exercices acquis.
 */
export function computeLevelStats() {
    const stats = {};
    for (const level of LEVELS) {
        stats[level] = { total: 0, answered: 0, correct: 0, acquired: 0 };
    }
    for (const exercise of EXERCISES) {
        const levelStats = stats[exercise.level];
        levelStats.total++;
        const entry = getEntry(exercise);
        if (!entry) {
            continue;
        }
        if (isAcquired(exercise)) {
            levelStats.acquired++;
        }
        levelStats.answered++;
        levelStats.correct += entry.cold;
    }
    return stats;
}

/**
 * Estime le niveau atteint : on monte tant que chaque niveau est assez travaillé et réussi.
 *
 * @param {Object} [stats] Statistiques par niveau.
 * @return {string|null} Niveau estimé, ou null s'il n'y en a pas encore.
 */
export function estimateLevel(stats = computeLevelStats()) {
    let estimate = null;
    for (const level of LEVELS) {
        const { answered, correct } = stats[level];
        if (answered < MIN_ANSWERS_FOR_LEVEL || correct / answered < PASS_RATE) {
            break;
        }
        estimate = level;
    }
    return estimate;
}

/**
 * Compare deux niveaux.
 *
 * @param {string|null} level Niveau.
 * @param {string|null} reference Niveau de référence ; null est en dessous du premier.
 * @return {boolean} Vrai si le premier niveau est plus élevé.
 */
export function isHigherLevel(level, reference) {
    return LEVELS.indexOf(level) > LEVELS.indexOf(reference);
}

/**
 * Dit si un exercice est au niveau donné ou en dessous.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @param {string} level Niveau maximal.
 * @return {boolean} Vrai s'il n'est pas trop difficile.
 */
export function isWithinLevel(exercise, level) {
    return LEVELS.indexOf(exercise.level) <= LEVELS.indexOf(level);
}
