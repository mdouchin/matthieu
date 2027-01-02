/**
 * @file Contrôle des tests enregistrés.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ALL_LEVELS, EXAM_PART_IDS, LANGUAGE_PART_ID, LEVELS, MOCK_PART_IDS } from './constants.js';

/** Longueur gardée d'une réponse tapée. */
const MAX_ANSWER_LENGTH = 200;

/**
 * Garde les points des parties bien formées d'un devoir.
 *
 * @param {Object} parts Points enregistrés, par partie : [obtenus, possibles].
 * @return {Object} Points valides.
 */
function cleanParts(parts) {
    const cleaned = {};
    for (const partId of [...EXAM_PART_IDS, ...MOCK_PART_IDS, LANGUAGE_PART_ID]) {
        const points = parts[partId];
        if (Array.isArray(points) && points[1] > 0 && points[0] >= 0 && points[0] <= points[1]) {
            cleaned[partId] = [Math.trunc(points[0]), Math.trunc(points[1])];
        }
    }
    return cleaned;
}

/**
 * Contrôle une réponse à une question : un choix, un texte tapé, ou rien.
 *
 * @param {*} answer Réponse relue.
 * @return {number|string|null} Réponse valide.
 */
function cleanAnswer(answer) {
    if (typeof answer === 'string') {
        return answer.slice(0, MAX_ANSWER_LENGTH);
    }
    return Number.isInteger(answer) && answer >= 0 ? answer : null;
}

/**
 * Contrôle un devoir enregistré.
 *
 * @param {Object} exam Devoir relu.
 * @return {Object|null} Devoir valide, ou null s'il est inutilisable.
 */
function cleanExam(exam) {
    const parts = cleanParts(exam.parts);
    const isComplete = [EXAM_PART_IDS, MOCK_PART_IDS].some((ids) => ids.every((id) => parts[id]));
    if (!isComplete) {
        return null;
    }
    const answers = {};
    for (const [reference, choices] of Object.entries(exam.answers || {})) {
        if (Array.isArray(choices)) {
            answers[reference] = choices.map(cleanAnswer);
        }
    }
    return {
        date: exam.date,
        level: ALL_LEVELS,
        chapter: String(exam.chapter),
        parts,
        exerciseIds: Array.isArray(exam.exerciseIds) ? exam.exerciseIds.map(String) : [],
        results: '',
        answers,
        estimate: null,
    };
}

/**
 * Contrôle un test de niveau enregistré.
 *
 * @param {Object} test Test relu.
 * @return {Object|null} Test valide, ou null si son détail est inutilisable.
 */
function cleanLevelTest(test) {
    const isValid =
        /^[01]+$/.test(test.results) &&
        Array.isArray(test.exerciseIds) &&
        test.exerciseIds.length === test.results.length;
    if (!isValid) {
        return null;
    }
    const answers = {};
    for (const [index, answer] of Object.entries(test.answers || {})) {
        if (typeof answer === 'string' && Number(index) < test.exerciseIds.length) {
            answers[Number(index)] = answer.slice(0, MAX_ANSWER_LENGTH);
        }
    }
    return {
        date: test.date,
        level: test.level,
        exerciseIds: test.exerciseIds.map(String),
        results: test.results,
        answers,
        estimate: LEVELS.includes(test.estimate) ? test.estimate : null,
    };
}

/**
 * Contrôle une liste de tests venue du navigateur ou d'une sauvegarde.
 *
 * @param {Object[]} tests Tests relus.
 * @return {Object[]} Tests valides, du plus ancien au plus récent.
 */
export function cleanTests(tests) {
    return tests
        .filter(({ date, level }) => {
            return Number.isFinite(date) && (level === ALL_LEVELS || LEVELS.includes(level));
        })
        .map((test) => {
            const isExam = test.parts && typeof test.parts === 'object';
            return isExam ? cleanExam(test) : cleanLevelTest(test);
        })
        .filter(Boolean)
        .sort((first, second) => first.date - second.date);
}
