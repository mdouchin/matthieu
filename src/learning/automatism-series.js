/**
 * @file Séances d'automatismes : quelques questions de tête, et le temps affiché seulement à la fin.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import {
    getAutomatismSkill,
    getAutomatismTheme,
    listAutomatisms,
    listExamAutomatisms,
} from '../content/automatisms.js';
import { createReference, getExercise } from '../content/exercises.js';
import { SERIES_KINDS } from '../core/constants.js';
import { getDayKey } from '../core/dates.js';
import { store } from '../core/state.js';
import { pickAutomatisms, pickChapterQuestion } from './automatism-picker.js';
import { isAcquired } from './progress.js';
import { beginSeries, leaveQuestions, registerSeriesKind, showExercise } from './series.js';

/** Questions d'une séance. Mieux vaut peu de questions chaque jour qu'une longue série. */
export const SESSION_LENGTH = 6;

/** Temps compté au plus pour une question : au-delà, on a posé son téléphone. */
const MAX_SECONDS = 120;

/** Séances gardées pour montrer les progrès. */
const LOG_LENGTH = 60;

/**
 * @typedef {Object} DrillChoice Ce que travaille une séance.
 * @property {string} [theme] Thème.
 * @property {string} [skill] Savoir-faire. Sans thème ni savoir-faire, c'est la séance du jour.
 */

/**
 * @typedef {Object} DrillResult Séance terminée.
 * @property {number} date Date, en millisecondes.
 * @property {string} theme Thème, vide pour une séance variée.
 * @property {number} correct Réponses justes du premier coup.
 * @property {number} count Questions.
 * @property {number} seconds Temps passé sur ces questions.
 */

/**
 * Démarre une séance. Celle du jour mélange les thèmes, et finit par une question du chapitre en
 * cours.
 *
 * @param {DrillChoice} [choice] Ce que l'on travaille.
 * @return {void}
 */
export function startAutomatisms(choice = {}) {
    const isDaily = !choice.theme && !choice.skill;
    const last = isDaily ? pickChapterQuestion() : null;
    const count = SESSION_LENGTH - (last ? 1 : 0);
    const pool = isDaily ? listExamAutomatisms() : listAutomatisms(choice);
    const exercises = [...pickAutomatisms(pool, count), ...(last ? [last] : [])];
    const queue = exercises.map(createReference);
    beginSeries({
        kind: SERIES_KINDS.AUTOMATISM,
        total: queue.length,
        drill: { ...choice, queue, count: queue.length, correct: 0, seconds: 0, shownAt: 0 },
    });
}

/**
 * Affiche la question suivante, ou le bilan.
 *
 * @return {void}
 */
function showNext() {
    const { drill, position } = store.get('series');
    if (position < drill.queue.length) {
        showExercise(getExercise(drill.queue[position]), {
            total: drill.queue.length,
            drill: { ...drill, shownAt: Date.now() },
        });
        return;
    }
    const { theme = '', skill = '', correct, count, seconds } = drill;
    const result = { date: Date.now(), theme: theme || skill, correct, count, seconds };
    store.set('automatismLog', [...store.get('automatismLog'), result].slice(-LOG_LENGTH));
    leaveQuestions('finished');
}

/**
 * Compte une réponse. Une question ratée revient une fois à la fin, avec d'autres nombres, sans
 * compter dans le résultat ni dans le temps.
 *
 * @param {{isCorrect: boolean}} answer Réponse.
 * @param {import('../content/exercises.js').Exercise} exercise Question.
 * @return {Object} Champs de la série à changer.
 */
function onAnswer({ isCorrect }, exercise) {
    const { drill, position } = store.get('series');
    if (position >= drill.count) {
        return {};
    }
    const elapsed = Math.min(MAX_SECONDS, (Date.now() - drill.shownAt) / 1000);
    const queue = isCorrect ? drill.queue : [...drill.queue, createReference(exercise)];
    return {
        total: queue.length,
        drill: {
            ...drill,
            queue,
            correct: drill.correct + (isCorrect ? 1 : 0),
            seconds: Math.round(drill.seconds + elapsed),
        },
    };
}

/**
 * Nomme la séance en cours.
 *
 * @return {string} Nom.
 */
function getLabel() {
    const { theme, skill } = store.get('series').drill;
    const choice = skill ? getAutomatismSkill(skill) : getAutomatismTheme(theme);
    return choice ? choice.name : 'Automatismes';
}

/**
 * Donne la dernière séance du jour, thèmes mélangés.
 *
 * @return {DrillResult|null} Séance, ou null si elle reste à faire.
 */
export function getTodayDrill() {
    const today = getDayKey();
    const isToday = ({ theme, date }) => !theme && getDayKey(new Date(date)) === today;
    return store.get('automatismLog').filter(isToday).pop() || null;
}

/**
 * Donne les séances précédentes qui se comparent à la dernière : même thème, ou thèmes mélangés.
 *
 * @param {string} theme Thème ou savoir-faire, vide pour les séances du jour.
 * @return {DrillResult[]} Séances, de la plus ancienne à la plus récente.
 */
export function listDrills(theme) {
    return store.get('automatismLog').filter((drill) => drill.theme === theme);
}

/**
 * Compte les questions sues d'un thème ou d'un savoir-faire.
 *
 * @param {DrillChoice} choice Thème ou savoir-faire.
 * @return {{acquired: number, total: number}} Questions sues, et leur nombre.
 */
export function countAcquired(choice) {
    const exercises = listAutomatisms(choice);
    return { acquired: exercises.filter(isAcquired).length, total: exercises.length };
}

registerSeriesKind(SERIES_KINDS.AUTOMATISM, { showNext, onAnswer, getLabel });
