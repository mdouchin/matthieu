/**
 * @file Parties du devoir d’un chapitre, et de l’épreuve blanche.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { EXAM_PART_IDS, LANGUAGE_PART_ID, MOCK_PART_IDS } from '../core/constants.js';

/** Sortes de devoirs. Ces noms sont enregistrés avec le devoir en cours : ne pas les changer. */
export const EXAM_KINDS = { CHAPTER: 'chapitre', MOCK: 'epreuve' };

/** Durée de l'épreuve, en minutes (note de service du 11 septembre 2026). */
const MOCK_MINUTES = 120;

/**
 * Parties d'un devoir : nom et barème. Les clés sont celles de EXAM_PART_IDS, de MOCK_PART_IDS et
 * LANGUAGE_PART_ID. Chaque partie d'un devoir de chapitre a sa durée.
 *
 * Épreuve : 6 points d'automatismes et 14 d'exercices, dont 2 en tout pour la langue. Le texte
 * officiel ne dit pas où les prendre : ici, ils sont retirés des exercices, où l'on rédige.
 */
export const EXAM_PARTS = {
    flash: {
        name: 'Questions flash',
        exerciseCount: 10,
        minutes: 12,
        points: 6,
        instructions: '10 questions à choix, sans calculatrice. Une seule réponse est juste.',
    },
    problemes: {
        name: 'Problèmes',
        exerciseCount: 2,
        minutes: 35,
        points: 14,
        instructions:
            '2 problèmes de plusieurs questions, avec un brouillon. Vous pouvez passer de l’un à l’autre.',
    },
    automatismes: {
        name: 'Automatismes',
        exerciseCount: 12,
        points: 6,
        instructions: '12 questions à réponse courte. Aucune réponse n’est proposée.',
    },
    exercices: {
        name: 'Exercices',
        exerciseCount: 3,
        points: 12,
        instructions:
            '3 exercices indépendants. Rédigez-les sur une feuille, comme le jour de l’épreuve, puis donnez ici vos résultats.',
    },
    langue: {
        name: 'Maîtrise de la langue',
        points: 2,
        instructions: 'À la fin, vous relisez votre copie avec la grille officielle.',
    },
};

/**
 * @typedef {Object} ExamStep Étape chronométrée d'un devoir.
 * @property {string} name Nom affiché.
 * @property {string[]} partIds Parties ouvertes pendant cette étape.
 * @property {number} minutes Durée.
 */

/**
 * Étapes de chaque sorte de devoir. Pendant l'épreuve, tout est ouvert à la fois.
 *
 * @type {Object<string, ExamStep[]>}
 */
const EXAM_STEPS = {
    [EXAM_KINDS.CHAPTER]: EXAM_PART_IDS.map((partId) => ({
        name: EXAM_PARTS[partId].name,
        partIds: [partId],
        minutes: EXAM_PARTS[partId].minutes,
    })),
    [EXAM_KINDS.MOCK]: [{ name: 'Épreuve blanche', partIds: MOCK_PART_IDS, minutes: MOCK_MINUTES }],
};

/** Parties de l'épreuve blanche, langue comprise, dans l'ordre. */
export const MOCK_PARTS = [...MOCK_PART_IDS, LANGUAGE_PART_ID].map((partId) => EXAM_PARTS[partId]);

/**
 * Donne les étapes d'un devoir. Un devoir commencé avant l'épreuve blanche n'a pas de sorte.
 *
 * @param {{kind: string}} exam Devoir.
 * @return {ExamStep[]} Étapes.
 */
export function getExamSteps({ kind = EXAM_KINDS.CHAPTER }) {
    return EXAM_STEPS[kind] || [];
}

/**
 * Calcule la durée totale d'une sorte de devoir.
 *
 * @param {string} [kind] Sorte (voir EXAM_KINDS).
 * @return {number} Durée en minutes.
 */
export function getExamDuration(kind) {
    return getExamSteps({ kind }).reduce((total, { minutes }) => total + minutes, 0);
}
