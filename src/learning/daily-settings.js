/**
 * @file Réglages et niveau de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ALL_CHAPTERS, isInChapter, READY_CHAPTERS } from '../content/chapters.js';
import { EXERCISES } from '../content/exercises.js';
import { ALL_LEVELS, LEVELS } from '../core/constants.js';
import { store } from '../core/state.js';
import { hasBeenSeen } from './progress.js';
import { isExam, isPassed } from './test-results.js';

/** Nombre d'exercices de chaque sorte dans une séance, selon sa durée. */
export const SESSION_SIZES = {
    courte: { reviews: 5, practice: 4, curves: 1, reasoning: 1, proofs: 0, problems: 0 },
    normale: { reviews: 8, practice: 6, curves: 2, reasoning: 1, proofs: 0, problems: 1 },
    longue: { reviews: 14, practice: 8, curves: 3, reasoning: 2, proofs: 1, problems: 1 },
};

/** Séances avec ou sans exercice long : problème guidé ou démonstration. */
export const PROBLEM_CHOICES = ['avec', 'sans'];

/** Jours d'entraînement visés par semaine. */
export const WEEKLY_GOALS = ['3', '5', '7'];

const DEFAULT_SETTINGS = {
    chapter: ALL_CHAPTERS,
    level: '',
    size: 'normale',
    problems: 'avec',
    goal: '5',
};

/** Chapitres que l'on peut travailler : tous, ou un seul. */
export const CHAPTER_CHOICES = [ALL_CHAPTERS, ...READY_CHAPTERS.map(({ id }) => id)];

/** Part des exercices d'un niveau à avoir vus avant de passer au suivant. */
const SEEN_RATE = 0.8;

/**
 * Donne les réglages de la séance du jour.
 *
 * @return {{chapter: string, level: string, size: string, problems: string, goal: string}} Réglages valides ; un
 *     niveau vide signifie « choisi par l'application ».
 */
export function getDailySettings() {
    const settings = { ...DEFAULT_SETTINGS, ...store.get('dailySettings') };
    if (!CHAPTER_CHOICES.includes(settings.chapter)) {
        settings.chapter = ALL_CHAPTERS;
    }
    if (!LEVELS.includes(settings.level)) {
        settings.level = '';
    }
    if (!(settings.size in SESSION_SIZES)) {
        settings.size = DEFAULT_SETTINGS.size;
    }
    if (!WEEKLY_GOALS.includes(settings.goal)) {
        settings.goal = DEFAULT_SETTINGS.goal;
    }
    return settings;
}

/**
 * Change des réglages de la séance du jour.
 *
 * @param {Object} changes Réglages à changer.
 * @return {void}
 */
export function changeDailySettings(changes) {
    store.set('dailySettings', { ...getDailySettings(), ...changes });
}

/**
 * Donne le niveau prouvé par un test.
 *
 * @param {Object} test Test terminé.
 * @return {string|null} Niveau, ou null si le test est raté ou si c'est un devoir blanc.
 */
function getProvenLevel(test) {
    if (isExam(test)) {
        return null;
    }
    if (test.level === ALL_LEVELS) {
        return test.estimate;
    }
    return isPassed(test) ? test.level : null;
}

/**
 * Dit si presque tous les exercices d'un niveau ont été vus.
 *
 * @param {string} level Niveau.
 * @return {boolean} Vrai si l'on peut passer au niveau suivant.
 */
function isLevelExplored(level) {
    const { chapter } = getDailySettings();
    const exercises = EXERCISES.filter(
        (exercise) => exercise.level === level && isInChapter(exercise, chapter),
    );
    return exercises.filter(hasBeenSeen).length >= exercises.length * SEEN_RATE;
}

/**
 * Choisit le niveau de la séance : le réglage de l'utilisateur, sinon le niveau qui suit le
 * meilleur test réussi, puis le suivant quand presque tous les exercices sont vus.
 *
 * @return {string} Niveau.
 */
export function getDailyLevel() {
    const { level } = getDailySettings();
    if (level) {
        return level;
    }
    const lastIndex = LEVELS.length - 1;
    const provenIndexes = store
        .get('tests')
        .map((test) => LEVELS.indexOf(getProvenLevel(test)) + 1);
    let index = Math.min(Math.max(0, ...provenIndexes), lastIndex);
    while (index < lastIndex && isLevelExplored(LEVELS[index])) {
        index++;
    }
    return LEVELS[index];
}
