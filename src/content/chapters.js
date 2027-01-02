/**
 * @file Chapitres du programme de spécialité de première générale.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * @typedef {Object} Chapter Chapitre du programme.
 * @property {string} id Identifiant, et nom de son dossier dans data/. Ne pas le changer.
 * @property {string} name Nom affiché.
 * @property {string} part Partie du programme.
 * @property {boolean} isReady Vrai quand tout son contenu est écrit ; d'ici là, il est annoncé.
 * @property {string[]} [letters] Lettres courantes du chapitre, ajoutées à celles de l'exercice sur
 *     le clavier (voir letters.js).
 * @property {boolean} [hasEvents] Vrai si une majuscule seule est un événement, que l'on tape.
 */

/**
 * Chapitres, dans l'ordre du programme officiel. La logique, qui sert partout, vient après eux : le
 * programme demande de l'étudier une fois rencontrée dans les autres chapitres. L'identifiant est aussi le nom du dossier dans
 * data/. Pour en ajouter un, voir « Ajouter un chapitre » dans README.md.
 *
 * @type {Chapter[]}
 */
export const CHAPTERS = [
    {
        id: 'suites',
        name: 'Suites numériques',
        part: 'Algèbre',
        isReady: true,
        letters: ['u_n', 'u_(n+1)', 'u0', 'u1', 'v_n', 'n', 'q', 'r'],
    },
    { id: 'second-degre', name: 'Second degré', part: 'Algèbre', isReady: true },
    {
        id: 'derivation',
        name: 'Dérivation',
        part: 'Analyse',
        isReady: true,
        letters: ['f(', "f'(", 'a', 'h', 'b', 'u', 'v', "'", 'y'],
    },
    {
        id: 'variations',
        name: 'Variations des fonctions',
        part: 'Analyse',
        isReady: true,
        letters: ['f(', "f'(", 'a', 'b', 'x1', 'x2', 'u', "'"],
    },
    {
        id: 'exponentielle',
        name: 'Fonction exponentielle',
        part: 'Analyse',
        isReady: true,
        letters: ['e^(', 'e', 'exp(', 'a', 'b'],
    },
    {
        id: 'trigonometrie',
        name: 'Trigonométrie',
        part: 'Analyse',
        isReady: true,
        letters: ['π', 'cos(', 'sin('],
    },
    {
        id: 'produit-scalaire',
        name: 'Produit scalaire',
        part: 'Géométrie',
        isReady: true,
        letters: ['cos(', 'a', 'b'],
    },
    {
        id: 'geometrie-reperee',
        name: 'Géométrie repérée',
        part: 'Géométrie',
        isReady: true,
        letters: ['y', 'a', 'b', 'c'],
    },
    {
        id: 'probabilites',
        name: 'Probabilités conditionnelles',
        part: 'Probabilités',
        isReady: true,
        letters: ['P(', '∩', '∪', 'A', 'B', '~A', 'P_A(', 'p'],
        hasEvents: true,
    },
    {
        id: 'variables-aleatoires',
        name: 'Variables aléatoires',
        part: 'Probabilités',
        isReady: true,
        letters: ['E(', 'V(', 'σ(', 'P(', 'X', 'p'],
        hasEvents: true,
    },
    {
        id: 'logique',
        name: 'Logique et ensembles',
        part: 'Raisonnement',
        isReady: true,
        letters: ['a', 'b', 'm', 'n'],
    },
];

/** Chapitres complets. */
export const READY_CHAPTERS = CHAPTERS.filter(({ isReady }) => isReady);

/** Réglage qui garde tous les chapitres. Ce nom est enregistré : ne pas le changer. */
export const ALL_CHAPTERS = 'tous';

/**
 * Dit si un exercice ou une fiche fait partie du chapitre choisi.
 *
 * @param {{chapter: string}} item Exercice ou fiche.
 * @param {string} chapter Chapitre, ou ALL_CHAPTERS.
 * @return {boolean} Vrai s'il en fait partie.
 */
export function isInChapter(item, chapter) {
    return chapter === ALL_CHAPTERS || item.chapter === chapter;
}

/**
 * Trouve un chapitre.
 *
 * @param {string} id Identifiant.
 * @return {Object|undefined} Chapitre.
 */
export function getChapter(id) {
    return CHAPTERS.find((chapter) => chapter.id === id);
}
