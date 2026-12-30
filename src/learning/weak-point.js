/**
 * @file Groupe de compétences le moins réussi, et la fiche qui aide le plus.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { getExercise } from '../content/exercises.js';
import { findSheetForExercise } from '../content/sheets.js';
import { getGroupIndex, SKILL_GROUPS } from '../content/skills.js';
import { PASS_RATE } from '../core/constants.js';
import { store } from '../core/state.js';

/** Réponses nécessaires dans un groupe avant de le juger. */
const MIN_ANSWERS = 8;

/**
 * Range par groupe les exercices qui comptent, avec leur dernier résultat « à froid ».
 *
 * @return {Array<{answered: number, mistakes: Object[]}>} Un élément par groupe de compétences.
 */
function collectResults() {
    const results = SKILL_GROUPS.map(() => ({ answered: 0, mistakes: [] }));
    for (const [id, entry] of Object.entries(store.get('progress'))) {
        const exercise = getExercise(id);
        if (!exercise || !exercise.skill) {
            continue; // les formules n'ont pas de compétence : le parcours les suit
        }
        const result = results[getGroupIndex(exercise.skill)];
        result.answered++;
        if (!entry.cold) {
            result.mistakes.push(exercise);
        }
    }
    return results;
}

/**
 * Trouve la fiche qui explique le plus d'erreurs.
 *
 * @param {import('../content/exercises.js').Exercise[]} mistakes Exercices ratés.
 * @return {import('../content/sheets.js').Sheet|null} Fiche, ou null si aucune ne convient.
 */
function findMostUsefulSheet(mistakes) {
    const counts = new Map();
    for (const sheet of mistakes.map(findSheetForExercise).filter(Boolean)) {
        counts.set(sheet, (counts.get(sheet) || 0) + 1);
    }
    const [best] = [...counts].sort(([, first], [, second]) => second - first);
    return best ? best[0] : null;
}

/**
 * Trouve le point faible : le groupe le moins réussi, s'il est sous le seuil d'un niveau.
 *
 * @return {{group: Object, mistakes: Object[], sheet: Object|null}|null} Groupe, exercices ratés
 *     et fiche conseillée ; null s'il n'y a pas de point faible, ou pas assez de réponses.
 */
export function findWeakPoint() {
    const candidates = collectResults()
        .map(({ answered, mistakes }, index) => ({
            group: SKILL_GROUPS[index],
            mistakes,
            answered,
            mistakeRate: mistakes.length / answered,
        }))
        .filter(({ answered, mistakeRate }) => {
            return answered >= MIN_ANSWERS && mistakeRate > 1 - PASS_RATE;
        })
        .sort((first, second) => second.mistakeRate - first.mistakeRate);
    if (!candidates.length) {
        return null;
    }
    const [{ group, mistakes }] = candidates;
    return { group, mistakes, sheet: findMostUsefulSheet(mistakes) };
}
