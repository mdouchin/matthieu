/**
 * @file Niveau proposé pour les activités et les tests.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { EXERCISES } from '../content/exercises.js';
import { ALL_LEVELS, LEVELS } from '../core/constants.js';
import { store } from '../core/state.js';
import { hasBeenSeen } from './progress.js';
import { isExam, isPassed } from './test-results.js';

/** Part des exercices d'un niveau à avoir vus avant de passer au suivant. */
const SEEN_RATE = 0.8;

/**
 * Donne le niveau prouvé par un test.
 *
 * @param {Object} test Test terminé.
 * @return {string|null} Niveau, ou null si le test est raté ou si c'est un devoir blanc.
 */
function getProvenLevel(test) {
    if (isExam(test)) {
        return null;
    }
    if (test.level === ALL_LEVELS) {
        return test.estimate;
    }
    return isPassed(test) ? test.level : null;
}

/**
 * Dit si presque tous les exercices d'un niveau ont été vus.
 *
 * @param {string} level Niveau.
 * @return {boolean} Vrai si l'on peut passer au niveau suivant.
 */
function isLevelExplored(level) {
    const exercises = EXERCISES.filter((exercise) => exercise.level === level);
    return exercises.filter(hasBeenSeen).length >= exercises.length * SEEN_RATE;
}

/**
 * Choisit le niveau des activités et des tests proposés : celui qui suit le meilleur test réussi, puis le suivant quand presque tous les exercices sont vus.
 *
 * @return {string} Niveau.
 */
export function getSuggestedLevel() {
    const lastIndex = LEVELS.length - 1;
    const provenIndexes = store
        .get('tests')
        .map((test) => LEVELS.indexOf(getProvenLevel(test)) + 1);
    let index = Math.min(Math.max(0, ...provenIndexes), lastIndex);
    while (index < lastIndex && isLevelExplored(LEVELS[index])) {
        index++;
    }
    return LEVELS[index];
}
