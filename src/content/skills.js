/**
 * @file Compétences travaillées.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * Compétences travaillées, par chapitre et par activité. La clé d'une compétence figure dans les
 * données et dans les choix enregistrés : ne pas la changer. `family` donne la couleur et l'icône
 * de l'activité (families.js).
 */
export const SKILL_GROUPS = [
    {
        name: 'Calculer',
        family: 'calculer',
        chapter: 'second-degre',
        skills: {
            'sd-for': 'Reconnaître et développer',
            'sd-rac': 'Racines',
            'sd-can': 'Forme canonique',
            'sd-equ': 'Équations',
            'sd-som': 'Somme et produit',
            'sd-fac': 'Factoriser',
            'sd-sig': 'Signe et inéquations',
            'sd-var': 'Variations, extremums',
        },
    },
    {
        name: 'Lire une courbe',
        family: 'lire',
        chapter: 'second-degre',
        skills: { 'sd-cou': 'Lecture graphique', 'sd-exp': 'Courbe et expression' },
    },
    {
        name: 'Raisonner',
        family: 'raisonner',
        chapter: 'second-degre',
        skills: { 'sd-log': 'Vrai ou faux', 'sd-dem': 'Démonstrations' },
    },
    {
        name: 'Chercher',
        family: 'chercher',
        chapter: 'second-degre',
        skills: { 'sd-pro': 'Problèmes guidés' },
    },
];

/** Nom de chaque compétence. */
export const SKILL_NAMES = Object.assign({}, ...SKILL_GROUPS.map((group) => group.skills));

/** Sortes d'exercices de plusieurs minutes, jamais mélangées aux autres sans l'avoir choisi. */
export const LONG_TYPES = new Set(['proof', 'problem']);

/**
 * Trouve le groupe d'une compétence.
 *
 * @param {string} skill Clé de la compétence.
 * @return {number} Rang du groupe dans SKILL_GROUPS, -1 si la compétence est inconnue.
 */
export function getGroupIndex(skill) {
    return SKILL_GROUPS.findIndex((group) => skill in group.skills);
}

/**
 * Liste les compétences d'une activité, tous chapitres réunis.
 *
 * @param {string} family Activité : 'calculer', 'lire', 'raisonner' ou 'chercher'.
 * @return {string[]} Clés des compétences.
 */
export function listFamilySkills(family) {
    return SKILL_GROUPS.filter((group) => group.family === family).flatMap((group) =>
        Object.keys(group.skills),
    );
}
