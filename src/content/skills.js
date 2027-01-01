/**
 * @file Compétences travaillées.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getChapter } from './chapters.js';

/**
 * @typedef {Object} SkillGroup Compétences d'un chapitre pour une activité.
 * @property {string} name Nom de l'activité.
 * @property {string} family Famille, qui donne la couleur et l'icône (voir families.js).
 * @property {string} chapter Chapitre.
 * @property {Object<string, string>} skills Nom de chaque compétence.
 */

/**
 * Compétences travaillées, par chapitre et par activité. La clé d'une compétence figure dans les
 * données et dans les choix enregistrés : ne pas la changer. `family` donne la couleur et l'icône
 * de l'activité (families.js).
 *
 * @type {SkillGroup[]}
 */
export const SKILL_GROUPS = [
    {
        name: 'Calculer',
        family: 'calculer',
        chapter: 'suites',
        skills: {
            'su-ter': 'Calculer des termes',
            'su-mod': 'Modéliser une situation',
            'su-ari': 'Suites arithmétiques',
            'su-geo': 'Suites géométriques',
            'su-sar': 'Somme arithmétique',
            'su-sge': 'Somme géométrique',
            'su-var': 'Sens de variation',
            'su-lim': 'Limites',
            'su-seu': 'Seuils',
        },
    },
    {
        name: 'Lire un graphique, un programme',
        family: 'lire',
        chapter: 'suites',
        skills: { 'su-lec': 'Nuages de points', 'su-alg': 'Programmes en Python' },
    },
    {
        name: 'Raisonner',
        family: 'raisonner',
        chapter: 'suites',
        skills: { 'su-log': 'Vrai ou faux', 'su-dem': 'Démonstrations' },
    },
    {
        name: 'Chercher',
        family: 'chercher',
        chapter: 'suites',
        skills: { 'su-prb': 'Problèmes guidés' },
    },
    {
        name: 'Calculer',
        family: 'calculer',
        chapter: 'second-degre',
        skills: {
            'sd-ide': 'Identités remarquables',
            'sd-nul': 'Produit nul',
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
    {
        name: 'Calculer',
        family: 'calculer',
        chapter: 'derivation',
        skills: {
            'de-tau': 'Taux de variation',
            'de-nom': 'Nombre dérivé',
            'de-tan': 'Équation de tangente',
            'de-fon': 'Fonctions de référence',
            'de-som': 'Dérivée d’une somme',
            'de-pro': 'Dérivée d’un produit',
            'de-quo': 'Dérivée d’un quotient',
            'de-app': 'Approximation affine',
        },
    },
    {
        name: 'Lire une courbe',
        family: 'lire',
        chapter: 'derivation',
        skills: { 'de-lec': 'Lire un nombre dérivé', 'de-cou': 'Tangentes et sécantes' },
    },
    {
        name: 'Raisonner',
        family: 'raisonner',
        chapter: 'derivation',
        skills: { 'de-log': 'Vrai ou faux', 'de-dem': 'Démonstrations' },
    },
    {
        name: 'Chercher',
        family: 'chercher',
        chapter: 'derivation',
        skills: { 'de-prb': 'Problèmes guidés' },
    },
    {
        name: 'Calculer',
        family: 'calculer',
        chapter: 'variations',
        skills: {
            'va-sig': 'Signe de la dérivée',
            'va-tab': 'Étudier une fonction',
            'va-ext': 'Minimum et maximum',
            'va-ine': 'Établir une inégalité',
            'va-pos': 'Position de deux courbes',
            'va-par': 'Fonctions paires, impaires',
        },
    },
    {
        name: 'Lire une courbe',
        family: 'lire',
        chapter: 'variations',
        skills: { 'va-lec': 'Lire les variations', 'va-gra': 'Courbes de f et de f′' },
    },
    {
        name: 'Raisonner',
        family: 'raisonner',
        chapter: 'variations',
        skills: { 'va-log': 'Vrai ou faux', 'va-dem': 'Démonstrations' },
    },
    {
        name: 'Chercher',
        family: 'chercher',
        chapter: 'variations',
        skills: { 'va-prb': 'Problèmes guidés' },
    },
    {
        name: 'Calculer',
        family: 'calculer',
        chapter: 'probabilites',
        skills: {
            'pb-eve': 'Contraire, « et », « ou »',
            'pb-con': 'Probabilité conditionnelle',
            'pb-arb': 'Arbres et intersections',
            'pb-tot': 'Probabilités totales',
            'pb-inv': 'Remonter l’arbre',
            'pb-ind': 'Indépendance',
            'pb-rep': 'Épreuves répétées',
        },
    },
    {
        name: 'Lire un tableau, un arbre',
        family: 'lire',
        chapter: 'probabilites',
        skills: { 'pb-tab': 'Tableaux croisés', 'pb-lec': 'Lire un arbre' },
    },
    {
        name: 'Raisonner',
        family: 'raisonner',
        chapter: 'probabilites',
        skills: { 'pb-log': 'Vrai ou faux', 'pb-dem': 'Démonstrations' },
    },
    {
        name: 'Chercher',
        family: 'chercher',
        chapter: 'probabilites',
        skills: { 'pb-prb': 'Problèmes guidés' },
    },
];

/**
 * Nomme un groupe hors de son chapitre, par exemple « Calculer · Dérivation ».
 *
 * @param {{name: string, chapter: string}} group Groupe.
 * @return {string} Nom complet.
 */
export function getGroupTitle({ name, chapter }) {
    return `${name} · ${getChapter(chapter).name}`;
}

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
