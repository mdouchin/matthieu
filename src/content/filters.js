/**
 * @file Critères de choix des exercices.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { LEVEL_NAMES } from '../core/constants.js';
import { READY_CHAPTERS } from './chapters.js';
import { isLong } from './exercises.js';
import { getGroupTitle, SKILL_GROUPS, SKILL_NAMES } from './skills.js';

/** Critères de choix : champ de l'exercice → noms des valeurs possibles. */
export const FILTER_VALUES = {
    chapter: Object.fromEntries(READY_CHAPTERS.map(({ id, name }) => [id, name])),
    level: LEVEL_NAMES,
    skill: SKILL_NAMES,
};

/** Nom des critères. */
export const FILTER_KEYS = Object.keys(FILTER_VALUES);

/**
 * Prépare un choix complet et valide.
 *
 * @param {Object|null} [filters] Choix partiel ou enregistré.
 * @return {Object} Choix avec tous les critères, sans les valeurs qui n'existent plus.
 */
export function createFilters(filters) {
    const complete = {};
    for (const key of FILTER_KEYS) {
        const values = filters && Array.isArray(filters[key]) ? filters[key] : [];
        complete[key] = values.filter((value) => value in FILTER_VALUES[key]);
    }
    return complete;
}

/**
 * Dit si un exercice correspond à un choix. Les exercices longs n'y entrent que si leur
 * compétence est choisie.
 *
 * @param {import('./exercises.js').Exercise} exercise Exercice.
 * @param {Object} filters Choix.
 * @param {string} [ignoredKey] Critère à ne pas appliquer.
 * @return {boolean} Vrai si l'exercice convient.
 */
export function matchesFilters(exercise, filters, ignoredKey) {
    const isSkillFree = ignoredKey !== 'skill' && !filters.skill.length;
    if (isSkillFree && isLong(exercise)) {
        return false;
    }
    return FILTER_KEYS.every(
        (key) => key === ignoredKey || !filters[key].length || filters[key].includes(exercise[key]),
    );
}

/**
 * Résume un choix en quelques mots. Un groupe complet est nommé par son titre.
 *
 * @param {Object} filters Choix.
 * @return {string} Par exemple « Bases · Équations ».
 */
export function describeFilters(filters) {
    const skills = [];
    for (const group of SKILL_GROUPS) {
        const keys = Object.keys(group.skills);
        const chosen = keys.filter((key) => filters.skill.includes(key));
        if (chosen.length === keys.length) {
            skills.push(getGroupTitle(group));
        } else {
            skills.push(...chosen.map((key) => group.skills[key]));
        }
    }
    const listNames = (key) => filters[key].map((value) => FILTER_VALUES[key][value]).join(', ');
    return [
        listNames('chapter'),
        listNames('level') || (skills.length ? '' : 'Tous niveaux'),
        skills.join(', ') || 'Tout mélangé',
    ]
        .filter(Boolean)
        .join(' · ');
}
