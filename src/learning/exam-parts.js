/**
 * @file Parties du devoir blanc.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * Parties du devoir blanc : nom, durée et barème sur 20. Les clés sont celles de EXAM_PART_IDS.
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
};

/**
 * Calcule la durée totale d'un devoir.
 *
 * @return {number} Durée en minutes.
 */
export function getExamDuration() {
    return Object.values(EXAM_PARTS).reduce((total, { minutes }) => total + minutes, 0);
}
