/**
 * @file Thèmes des automatismes, selon les listes officielles.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

/**
 * @typedef {Object} AutomatismTheme Thème.
 * @property {string} id Identifiant, et nom de son dossier dans data/automatisms. Ne pas le changer.
 * @property {string} name Nom affiché.
 * @property {string} group Groupe (voir AUTOMATISM_GROUPS).
 * @property {string} icon Tracé de l'icône, dans un carré de 24.
 */

/**
 * Groupes de thèmes, dans l'ordre d'affichage. Le premier suit la partie « Automatismes » du programme
 * de première (Bulletin officiel n° 14 du 2 avril 2026), et reprend des automatismes de seconde, qu'il
 * demande d'entretenir.
 */
export const AUTOMATISM_GROUPS = [
    { id: 'bac', name: 'À l’épreuve du bac' },
    { id: 'plus', name: 'En complément' },
];

/** @type {AutomatismTheme[]} */
export const AUTOMATISM_THEMES = [
    {
        id: 'nombres',
        name: 'Calcul numérique',
        group: 'bac',
        icon: 'M5 7h6M8 4v6M14 7h5M5 14l5 5M10 14l-5 5M14 15h5M14 18.500h5',
    },
    {
        id: 'calcul',
        name: 'Calcul algébrique',
        group: 'bac',
        icon: 'M5 8l6 8M11 8l-6 8M14.500 10h5M14.500 14h5',
    },
    {
        id: 'proportions',
        name: 'Proportions',
        group: 'bac',
        icon: 'M12 3a9 9 0 1 0 9 9h-9zM15.500 3.700a9 9 0 0 1 4.800 4.800h-4.800z',
    },
    {
        id: 'evolutions',
        name: 'Évolutions',
        group: 'bac',
        icon: 'M3 17l6-6l4 4l8-9M15 6h6v6',
    },
    {
        id: 'fonctions',
        name: 'Fonctions et droites',
        group: 'bac',
        icon: 'M4 4v16h16M7 6c2 13 8 13 11 0',
    },
    {
        id: 'statistiques',
        name: 'Statistiques',
        group: 'bac',
        icon: 'M3 12h4M17 12h4M7 7h10v10H7zM13 7v10',
    },
    {
        id: 'probabilites',
        name: 'Probabilités',
        group: 'bac',
        icon: 'M3 12l7-6M3 12l7 6M10 6l10-3M10 6l10 4M10 18l10-4M10 18l10 3',
    },
    {
        id: 'geometrie',
        name: 'Géométrie et mesures',
        group: 'plus',
        icon: 'M4 20V5l15 15zM4 16h4v4',
    },
    {
        id: 'bases',
        name: 'À savoir par cœur',
        group: 'plus',
        icon: 'M5 4h11l3 3v13H5zM9 9h6M9 13h6M9 17h3',
    },
    {
        id: 'algorithmique',
        name: 'Programmes en Python',
        group: 'plus',
        icon: 'M8 7l-5 5l5 5M16 7l5 5l-5 5M13.500 5l-3 14',
    },
];
