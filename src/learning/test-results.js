/**
 * @file Note et détail d’un test.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import {
    ALL_LEVELS,
    EXAM_PASS_MARK,
    LEVEL_LABELS,
    LEVEL_NAMES,
    LEVELS,
    MOCK_PART_IDS,
    PASS_RATE,
} from '../core/constants.js';
import { getExercise, getExerciseId } from '../content/exercises.js';
import { getGroupIndex } from '../content/skills.js';
import { EXAM_PARTS } from './exam-parts.js';

/**
 * Dit si un résultat est celui d'un devoir.
 *
 * @param {Object} test Test terminé.
 * @return {boolean} Vrai pour un devoir, faux pour un test de niveau.
 */
export function isExam(test) {
    return Boolean(test.parts);
}

/**
 * Compte les bonnes réponses d'un test de niveau.
 *
 * @param {Object} test Test terminé ou en cours.
 * @return {number} Nombre de bonnes réponses.
 */
export function countHits(test) {
    return [...test.results].filter((result) => result === '1').length;
}

/**
 * Dit si un résultat est celui d'une épreuve blanche.
 *
 * @param {Object} test Test terminé.
 * @return {boolean} Vrai pour une épreuve blanche.
 */
export function isMockExam(test) {
    return isExam(test) && MOCK_PART_IDS.every((partId) => test.parts[partId]);
}

/**
 * Calcule la note sur 20. Dans un devoir, chaque partie a son nombre de points. Tant que l'élève n'a
 * pas évalué sa langue, la note d'une épreuve vient des autres points, ramenés à 20.
 *
 * @param {Object} test Test terminé.
 * @return {number} Note arrondie.
 */
export function getMark(test) {
    if (!isExam(test)) {
        return Math.round((countHits(test) / test.results.length) * 20);
    }
    const parts = Object.entries(test.parts);
    const mark = parts.reduce(
        (total, [partId, [points, maximum]]) =>
            total + (points / maximum) * EXAM_PARTS[partId].points,
        0,
    );
    const scale = parts.reduce((total, [partId]) => total + EXAM_PARTS[partId].points, 0);
    return Math.round((mark / scale) * 20);
}

/**
 * Dit si un test est réussi.
 *
 * @param {Object} test Test terminé.
 * @return {boolean} Vrai si le seuil est atteint.
 */
export function isPassed(test) {
    if (isExam(test)) {
        return getMark(test) >= EXAM_PASS_MARK;
    }
    return countHits(test) / test.results.length >= PASS_RATE;
}

/**
 * Résume le résultat d'un test.
 *
 * @param {Object} test Test terminé.
 * @return {string} Niveau estimé, « Réussi » ou « Non réussi ».
 */
export function getVerdict(test) {
    if (test.level === ALL_LEVELS && !isExam(test)) {
        return LEVEL_NAMES[test.estimate] || 'Bases à revoir';
    }
    return isPassed(test) ? 'Réussi' : 'Non réussi';
}

/**
 * Nomme un test dans le tableau des résultats.
 *
 * @param {Object} test Test terminé.
 * @return {string} Nom court.
 */
export function getShortName(test) {
    if (isExam(test)) {
        return isMockExam(test) ? 'Épreuve' : 'Devoir';
    }
    return test.level === ALL_LEVELS ? 'Tous niveaux' : LEVEL_LABELS[test.level];
}

/**
 * Nomme un test de niveau.
 *
 * @param {string} level Niveau, ou ALL_LEVELS.
 * @return {string} Nom complet.
 */
export function getTestName(level) {
    return level === ALL_LEVELS ? 'Test, tous niveaux' : `Test ${LEVEL_LABELS[level]}`;
}

/**
 * Ajoute une réponse à un compteur.
 *
 * @param {Object<string, number[]>} counts Compteurs [justes, total].
 * @param {string|number} key Clé du compteur.
 * @param {boolean} isCorrect Vrai si la réponse est juste.
 * @return {void}
 */
function addToCount(counts, key, isCorrect) {
    const [correct, total] = counts[key] || [0, 0];
    counts[key] = [correct + (isCorrect ? 1 : 0), total + 1];
}

/**
 * Détaille la réussite d'un test de niveau.
 *
 * @param {Object} test Test terminé.
 * @return {{byGroup: Object<string, number[]>, byLevel: Object<string, number[]>}} Bonnes
 *     réponses et total, par groupe de compétences et par niveau.
 */
export function computeTestRates(test) {
    const byGroup = {};
    const byLevel = {};
    test.exerciseIds.forEach((reference, index) => {
        const exercise = getExercise(getExerciseId(reference));
        if (exercise) {
            const isCorrect = test.results[index] === '1';
            addToCount(byGroup, getGroupIndex(exercise.skill), isCorrect);
            addToCount(byLevel, exercise.level, isCorrect);
        }
    });
    return { byGroup, byLevel };
}

/**
 * Estime le niveau à partir d'un test général : le dernier réussi sans interruption.
 *
 * @param {Object} test Test terminé.
 * @return {string|null} Niveau, ou null si le premier n'est pas atteint.
 */
export function estimateFromTest(test) {
    const { byLevel } = computeTestRates(test);
    let estimate = null;
    for (const level of LEVELS) {
        if (!byLevel[level] || byLevel[level][0] / byLevel[level][1] < PASS_RATE) {
            break;
        }
        estimate = level;
    }
    return estimate;
}
