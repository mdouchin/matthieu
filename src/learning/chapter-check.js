/**
 * @file Bilan de départ d’un chapitre : ce qui est su, et ce qui est à revoir.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { CHECKS } from '../content/exercises.js';
import { store } from '../core/state.js';

/**
 * Liste les questions du bilan de départ d'un chapitre.
 *
 * @param {string} chapter Chapitre.
 * @return {import('../content/exercises.js').Exercise[]} Questions.
 */
export function listChecks(chapter) {
    return CHECKS.filter((check) => check.chapter === chapter);
}

/**
 * Donne les résultats du bilan de départ.
 *
 * @param {string} chapter Chapitre.
 * @return {{known: Object[], missing: Object[]}|null} Notions sues et à revoir, ou null si le bilan
 *     n'est pas fait.
 */
export function getCheckResults(chapter) {
    const checks = listChecks(chapter);
    const results = store.get('checks');
    if (!checks.length || !checks.every(({ id }) => id in results)) {
        return null;
    }
    return {
        known: checks.filter(({ id }) => results[id]),
        missing: checks.filter(({ id }) => !results[id]),
    };
}
