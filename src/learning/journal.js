/**
 * @file Nombre de réponses par jour.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { getDayKey } from '../core/dates.js';
import { store } from '../core/state.js';

const NO_ANSWERS = [0, 0];

/** Réponses à partir desquelles un jour compte dans l'objectif de la semaine. */
const ACTIVE_DAY_ANSWERS = 5;

const DAY_INITIALS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

/**
 * Compte une réponse dans le journal du jour.
 *
 * @param {boolean} isCorrect Vrai si la réponse est juste.
 * @return {void}
 */
export function logAnswer(isCorrect) {
    const today = getDayKey();
    store.update('journal', (journal) => {
        const [answered, correct] = journal[today] || NO_ANSWERS;
        journal[today] = [answered + 1, correct + (isCorrect ? 1 : 0)];
    });
}

/**
 * Donne les réponses du jour.
 *
 * @return {{answered: number, correct: number}} Nombre de réponses et de réponses justes.
 */
export function getTodayCounts() {
    const [answered, correct] = store.get('journal')[getDayKey()] || NO_ANSWERS;
    return { answered, correct };
}

/**
 * Donne les réponses depuis le début.
 *
 * @return {{answered: number, correct: number}} Nombre de réponses et de réponses justes.
 */
export function getTotalCounts() {
    const total = { answered: 0, correct: 0 };
    for (const [answered, correct] of Object.values(store.get('journal'))) {
        total.answered += answered;
        total.correct += correct;
    }
    return total;
}

/**
 * Compte les jours de suite avec au moins une réponse.
 *
 * @return {number} Nombre de jours ; la journée en cours ne casse pas la série.
 */
export function getStreak() {
    const journal = store.get('journal');
    const date = new Date();
    if (!journal[getDayKey(date)]) {
        date.setDate(date.getDate() - 1);
    }
    let streak = 0;
    while (journal[getDayKey(date)]) {
        streak++;
        date.setDate(date.getDate() - 1);
    }
    return streak;
}

/**
 * Donne l'activité des sept derniers jours.
 *
 * @return {Array<{name: string, answered: number}>} Un élément par jour, le plus ancien d'abord.
 */
export function getLastWeek() {
    const journal = store.get('journal');
    const week = [];
    for (let daysAgo = 6; daysAgo >= 0; daysAgo--) {
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);
        const [answered] = journal[getDayKey(date)] || NO_ANSWERS;
        week.push({ name: date.toLocaleDateString('fr-FR', { weekday: 'short' }), answered });
    }
    return week;
}

/**
 * Donne les jours de la semaine en cours, du lundi au dimanche.
 *
 * @return {Array<{initial: string, isActive: boolean, isToday: boolean}>} Un élément par jour ;
 *     un jour est actif avec assez de réponses.
 */
export function getCurrentWeek() {
    const journal = store.get('journal');
    const today = new Date();
    const todayIndex = (today.getDay() + 6) % 7;
    return DAY_INITIALS.map((initial, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() - todayIndex + index);
        const [answered] = journal[getDayKey(date)] || NO_ANSWERS;
        return { initial, isActive: answered >= ACTIVE_DAY_ANSWERS, isToday: index === todayIndex };
    });
}
