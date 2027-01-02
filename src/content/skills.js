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

/** Nom de chaque activité, dans l'ordre du cours. Lire a un nom plus précis par chapitre. */
const FAMILY_NAMES = { calculer: 'Calculer', raisonner: 'Raisonner', chercher: 'Chercher' };

/** Ce qu'on lit dans chaque chapitre. */
const READING_NAMES = {
    suites: 'Lire un graphique, un programme',
    'second-degre': 'Lire une courbe',
    derivation: 'Lire une courbe',
    variations: 'Lire une courbe',
    exponentielle: 'Lire une courbe, un programme',
    trigonometrie: 'Lire un cercle, un programme',
    'produit-scalaire': 'Lire une figure',
    'geometrie-reperee': 'Lire une figure',
    probabilites: 'Lire un tableau, un arbre',
    'variables-aleatoires': 'Lire',
    logique: 'Lire un diagramme, un programme',
};

/**
 * Compétences de chaque chapitre, par activité. La clé d'une compétence figure dans les données et
 * dans les choix enregistrés : ne pas la changer.
 */
const CHAPTER_SKILLS = {
    suites: {
        calculer: {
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
        lire: {
            'su-lec': 'Nuages de points',
            'su-pyt': 'Bases de Python',
            'su-alg': 'Programmes en Python',
            'su-lis': 'Listes en Python',
        },
        raisonner: {
            'su-log': 'Vrai ou faux',
            'su-dem': 'Démonstrations',
        },
        chercher: {
            'su-prb': 'Problèmes guidés',
        },
    },
    'second-degre': {
        calculer: {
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
        lire: {
            'sd-cou': 'Lecture graphique',
            'sd-exp': 'Courbe et expression',
        },
        raisonner: {
            'sd-log': 'Vrai ou faux',
            'sd-dem': 'Démonstrations',
        },
        chercher: {
            'sd-pro': 'Problèmes guidés',
        },
    },
    derivation: {
        calculer: {
            'de-tau': 'Taux de variation',
            'de-nom': 'Nombre dérivé',
            'de-tan': 'Équation de tangente',
            'de-fon': 'Fonctions de référence',
            'de-som': 'Dérivée d’une somme',
            'de-pro': 'Dérivée d’un produit',
            'de-quo': 'Dérivée d’un quotient',
            'de-app': 'Approximation affine',
        },
        lire: {
            'de-lec': 'Lire un nombre dérivé',
            'de-cou': 'Tangentes et sécantes',
            'de-alg': 'Pentes des sécantes en Python',
        },
        raisonner: {
            'de-log': 'Vrai ou faux',
            'de-dem': 'Démonstrations',
        },
        chercher: {
            'de-prb': 'Problèmes guidés',
        },
    },
    variations: {
        calculer: {
            'va-sig': 'Signe de la dérivée',
            'va-tab': 'Étudier une fonction',
            'va-ext': 'Minimum et maximum',
            'va-ine': 'Établir une inégalité',
            'va-pos': 'Position de deux courbes',
            'va-par': 'Fonctions paires, impaires',
        },
        lire: {
            'va-lec': 'Lire les variations',
            'va-gra': 'Courbes de f et de f′',
        },
        raisonner: {
            'va-log': 'Vrai ou faux',
            'va-dem': 'Démonstrations',
        },
        chercher: {
            'va-prb': 'Problèmes guidés',
        },
    },
    exponentielle: {
        calculer: {
            'ex-def': 'La fonction égale à sa dérivée',
            'ex-reg': 'Règles de calcul',
            'ex-tra': 'Développer, factoriser',
            'ex-sig': 'Signe, comparaisons',
            'ex-equ': 'Équations et inéquations',
            'ex-der': 'Dériver',
            'ex-etu': 'Étudier une fonction',
            'ex-mod': 'Modéliser une évolution',
        },
        lire: {
            'ex-cou': 'Courbes exponentielles',
            'ex-alg': 'Approcher e en Python',
        },
        raisonner: {
            'ex-log': 'Vrai ou faux',
            'ex-dem': 'Démonstrations',
        },
        chercher: {
            'ex-prb': 'Problèmes guidés',
        },
    },
    trigonometrie: {
        calculer: {
            'tr-rad': 'Radians et longueurs d’arc',
            'tr-mes': 'Réels d’un même point',
            'tr-val': 'Valeurs remarquables',
            'tr-rel': 'Du cosinus au sinus',
            'tr-ass': 'Angles associés',
            'tr-fon': 'Parité et période',
            'tr-equ': 'Équations sur le cercle',
        },
        lire: {
            'tr-cer': 'Lire le cercle',
            'tr-alg': 'Approcher π en Python',
            'tr-cou': 'Courbes de cos et de sin',
        },
        raisonner: {
            'tr-log': 'Vrai ou faux',
            'tr-dem': 'Démonstrations',
        },
        chercher: {
            'tr-prb': 'Problèmes guidés',
        },
    },
    'produit-scalaire': {
        calculer: {
            'ps-ang': 'Avec les normes et l’angle',
            'ps-pro': 'Avec un projeté',
            'ps-coo': 'Avec les coordonnées',
            'ps-reg': 'Règles de calcul',
            'ps-ort': 'Vecteurs orthogonaux',
            'ps-nor': 'Avec les normes',
            'ps-lon': 'Formule d’Al-Kashi',
            'ps-agl': 'Calculer un angle',
            'ps-met': 'Choisir sa méthode',
            'ps-mab': 'Ensembles de points',
        },
        lire: {
            'ps-lec': 'Vecteurs dans un repère',
        },
        raisonner: {
            'ps-log': 'Vrai ou faux',
            'ps-dem': 'Démonstrations',
        },
        chercher: {
            'ps-prb': 'Problèmes guidés',
        },
    },
    'geometrie-reperee': {
        calculer: {
            'gr-dir': 'Équation et vecteur directeur',
            'gr-nor': 'Vecteur normal',
            'gr-equ': 'Trouver une équation',
            'gr-pos': 'Parallèles, perpendiculaires',
            'gr-sec': 'Point d’intersection',
            'gr-prj': 'Projeté et distance',
            'gr-cer': 'Équation d’un cercle',
            'gr-rec': 'Centre et rayon',
            'gr-tan': 'Diamètre et tangente',
            'gr-rep': 'Choisir un repère',
        },
        lire: {
            'gr-lec': 'Droites et cercles',
        },
        raisonner: {
            'gr-log': 'Vrai ou faux',
            'gr-dem': 'Démonstrations',
        },
        chercher: {
            'gr-prb': 'Problèmes guidés',
        },
    },
    probabilites: {
        calculer: {
            'pb-eve': 'Contraire, « et », « ou »',
            'pb-con': 'Probabilité conditionnelle',
            'pb-arb': 'Arbres et intersections',
            'pb-tot': 'Probabilités totales',
            'pb-inv': 'Remonter l’arbre',
            'pb-ind': 'Indépendance',
            'pb-rep': 'Épreuves répétées',
        },
        lire: {
            'pb-tab': 'Tableaux croisés',
            'pb-lec': 'Lire un arbre',
            'pb-alg': 'Monte-Carlo en Python',
        },
        raisonner: {
            'pb-log': 'Vrai ou faux',
            'pb-dem': 'Démonstrations',
        },
        chercher: {
            'pb-prb': 'Problèmes guidés',
        },
    },
    'variables-aleatoires': {
        calculer: {
            'al-not': 'Notations',
            'al-loi': 'Loi et tableau',
            'al-mod': 'Trouver une loi',
            'al-esp': 'Espérance',
            'al-lin': 'Linéarité',
            'al-var': 'Variance, écart type',
            'al-kon': 'König-Huygens',
            'al-jeu': 'Jeux et décisions',
        },
        lire: {
            'al-lec': 'Lire une loi',
            'al-alg': 'Espérance en Python',
            'al-ech': 'Échantillons',
        },
        raisonner: {
            'al-log': 'Vrai ou faux',
            'al-dem': 'Démonstrations',
        },
        chercher: {
            'al-prb': 'Problèmes guidés',
        },
    },
    logique: {
        calculer: {
            'lo-ens': 'Éléments et ensembles',
            'lo-inc': 'Inclusion',
            'lo-ope': 'Réunion, intersection',
            'lo-cou': 'Couples',
        },
        lire: {
            'lo-dia': 'Diagrammes d’ensembles',
            'lo-alg': 'Conditions en Python',
        },
        raisonner: {
            'lo-con': '« Et », « ou », négation',
            'lo-qua': '« Pour tout », « il existe »',
            'lo-imp': 'Implication et réciproque',
            'lo-cop': 'Contraposée',
            'lo-nec': 'Nécessaire, suffisant',
            'lo-rai': 'Types de raisonnement',
            'lo-ega': 'Égalités et lettres',
            'lo-dem': 'Démonstrations',
        },
        chercher: {
            'lo-prb': 'Problèmes guidés',
        },
    },
};

/**
 * Compétences travaillées, par chapitre et par activité.
 *
 * @type {SkillGroup[]}
 */
export const SKILL_GROUPS = Object.entries(CHAPTER_SKILLS).flatMap(([chapter, families]) =>
    Object.entries(families).map(([family, skills]) => ({
        name: FAMILY_NAMES[family] || READING_NAMES[chapter],
        family,
        chapter,
        skills,
    })),
);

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
