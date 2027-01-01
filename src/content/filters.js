/**
 * @file Critères de choix des exercices.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { LEVEL_LABELS } from '../core/constants.js';
import { READY_CHAPTERS } from './chapters.js';
import { isLong } from './exercises.js';
import { getSheetExercises, SHEETS } from './sheets.js';
import { getGroupTitle, SKILL_GROUPS, SKILL_NAMES } from './skills.js';

/** Critères de choix : champ de l'exercice → noms des valeurs possibles. */
export const FILTER_VALUES = {
    chapter: Object.fromEntries(READY_CHAPTERS.map(({ id, name }) => [id, name])),
    sheet: Object.fromEntries(SHEETS.map(({ id, title }) => [id, title])),
    level: LEVEL_LABELS,
    skill: SKILL_NAMES,
};

/** Nom des critères. */
const FILTER_KEYS = Object.keys(FILTER_VALUES);

/** Leçons qui n'ont que des problèmes ou des démonstrations. */
const LONG_SHEETS = SHEETS.filter((sheet) => getSheetExercises(sheet).every(isLong)).map(
    ({ id }) => id,
);

/**
 * @typedef {Object} Filters Choix d'exercices. Une liste vide ne filtre rien.
 * @property {string[]} chapter Chapitres.
 * @property {string[]} sheet Leçons.
 * @property {string[]} level Niveaux.
 * @property {string[]} skill Compétences, choisies depuis un bilan ou les progrès.
 * @property {number} minutes Durée de la séance, ou 0 pour une série de longueur fixe.
 * @property {boolean} withLong Vrai pour finir par un problème ou une démonstration.
 */

/**
 * Prépare un choix complet et valide.
 *
 * @param {Object|null} [filters] Choix partiel ou enregistré.
 * @return {Filters} Choix avec tous les critères, sans les valeurs qui n'existent plus.
 */
export function createFilters(filters) {
    const complete = {};
    for (const key of FILTER_KEYS) {
        const values = filters && Array.isArray(filters[key]) ? filters[key] : [];
        complete[key] = values.filter((value) => value in FILTER_VALUES[key]);
    }
    const minutes = Number(filters && filters.minutes);
    complete.minutes = minutes > 0 ? minutes : 0;
    complete.withLong = Boolean(filters && filters.withLong);
    return complete;
}

/**
 * Dit si un choix comprend les exercices longs : demandés, ou seuls à répondre au choix.
 *
 * @param {Filters} filters Choix.
 * @return {boolean} Vrai s'ils conviennent.
 */
function allowsLong({ skill, sheet, withLong }) {
    return withLong || skill.length > 0 || sheet.some((id) => LONG_SHEETS.includes(id));
}

/**
 * Dit si un exercice correspond à un choix.
 *
 * @param {import('./exercises.js').Exercise} exercise Exercice.
 * @param {Filters} filters Choix.
 * @return {boolean} Vrai si l'exercice convient.
 */
export function matchesFilters(exercise, filters) {
    if (isLong(exercise) && !allowsLong(filters)) {
        return false;
    }
    return FILTER_KEYS.every((key) => !filters[key].length || filters[key].includes(exercise[key]));
}

/**
 * Résume un choix en quelques mots. Un groupe complet est nommé par son titre.
 *
 * @param {Filters} filters Choix.
 * @return {string} Par exemple « La parabole · ★ Bases ».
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
    const parts = [listNames('chapter'), listNames('sheet'), skills.join(', '), listNames('level')];
    return parts.filter(Boolean).join(' · ') || 'Tout mélangé';
}
