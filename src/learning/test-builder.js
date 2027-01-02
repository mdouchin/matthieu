/**
 * @file Composition des tests de niveau.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { ALL_CHAPTERS, isInChapter } from '../content/chapters.js';
import { ALL_LEVELS, LEVELS } from '../core/constants.js';
import { pickRandom, pickWeighted, shuffle } from '../core/random.js';
import { store } from '../core/state.js';
import { EXERCISES, getExerciseId, isLong } from '../content/exercises.js';
import { listFamilySkills } from '../content/skills.js';
import { getSkillWeight, groupBySkill } from './question-picker.js';

/** Nombre de questions par activité, dans le test d'un niveau et pour chaque niveau du test général. */
const LEVEL_TEST_MIX = { calculer: 7, lire: 3, raisonner: 2 };
const GENERAL_TEST_MIX = { calculer: 5, lire: 2, raisonner: 1 };

/** Rang d'un exercice qui n'a jamais servi : il passe en premier. */
const NEVER_USED = -1;

/**
 * Donne le nombre de questions d'un test.
 *
 * @param {string} level Niveau, ou ALL_LEVELS.
 * @return {number} Nombre de questions.
 */
export function getTestLength(level) {
    const mix = level === ALL_LEVELS ? GENERAL_TEST_MIX : LEVEL_TEST_MIX;
    const count = Object.values(mix).reduce((total, number) => total + number, 0);
    return level === ALL_LEVELS ? count * LEVELS.length : count;
}

/**
 * Dit quand chaque exercice a servi pour la dernière fois.
 *
 * @param {Object[]} tests Tests terminés.
 * @return {function(import('../content/exercises.js').Exercise): number} Rang du dernier test
 *     qui contient l'exercice, -1 s'il n'a jamais servi.
 */
export function createUsageRanking(tests) {
    const ranks = new Map();
    tests.forEach((test, rank) =>
        test.exerciseIds.forEach((reference) => ranks.set(getExerciseId(reference), rank)),
    );
    return (exercise) => (ranks.has(exercise.id) ? ranks.get(exercise.id) : NEVER_USED);
}

/**
 * Tire les questions d'un groupe de compétences, en variant les compétences.
 * Ce qui n'a jamais servi sort d'abord, puis ce qui a servi il y a le plus longtemps.
 *
 * @param {import('../content/exercises.js').Exercise[]} candidates Exercices du groupe.
 * @param {number} count Nombre de questions voulu.
 * @param {function(import('../content/exercises.js').Exercise): number} getUsageRank Rang de dernière utilisation d'un exercice.
 * @param {Set<string>} usedIds Exercices déjà dans le test, complété au passage.
 * @return {import('../content/exercises.js').Exercise[]} Questions tirées.
 */
function drawQuestions(candidates, count, getUsageRank, usedIds) {
    const questions = [];
    const countBySkill = {};
    while (questions.length < count) {
        const free = candidates.filter((exercise) => !usedIds.has(exercise.id));
        if (!free.length) {
            break;
        }
        const oldestRank = Math.min(...free.map(getUsageRank));
        const groups = groupBySkill(
            free.filter((exercise) => getUsageRank(exercise) === oldestRank),
        );
        const skill = pickWeighted(Object.keys(groups), (key) => {
            const repetitions = 1 + (countBySkill[key] || 0);
            return getSkillWeight(groups[key]) / repetitions ** 2;
        });
        const question = pickRandom(groups[skill]);
        countBySkill[skill] = (countBySkill[skill] || 0) + 1;
        questions.push(question);
        usedIds.add(question.id);
    }
    return questions;
}

/**
 * Compose un test, sans approfondissement : il ne contient que le programme.
 *
 * @param {string} level Niveau, ou ALL_LEVELS.
 * @param {string} [chapter] Chapitre, ou ALL_CHAPTERS.
 * @return {import('../content/exercises.js').Exercise[]} Questions, dans l'ordre.
 */
export function buildTest(level, chapter = ALL_CHAPTERS) {
    const getUsageRank = createUsageRanking(store.get('tests'));
    const usedIds = new Set();
    const mix = level === ALL_LEVELS ? GENERAL_TEST_MIX : LEVEL_TEST_MIX;
    const levels = level === ALL_LEVELS ? LEVELS : [level];
    return levels.flatMap((currentLevel) => {
        const levelExercises = EXERCISES.filter(
            (exercise) =>
                exercise.level === currentLevel &&
                !isLong(exercise) &&
                !exercise.isExtra &&
                isInChapter(exercise, chapter),
        );
        const questions = Object.entries(mix).flatMap(([family, count]) => {
            const skills = listFamilySkills(family);
            const candidates = levelExercises.filter(({ skill }) => skills.includes(skill));
            return drawQuestions(candidates, count, getUsageRank, usedIds);
        });
        return shuffle(questions);
    });
}
