/**
 * @file Déroulement de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { createReference, getExercise, isLong } from '../content/exercises.js';
import { getSheet } from '../content/sheets.js';
import { SERIES_KINDS } from '../core/constants.js';
import { getDayKey } from '../core/dates.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { composeSession, countMinutes, STEP_MODES } from './daily-composer.js';
import {
    beginSeries,
    clearSeries,
    registerSeriesKind,
    showExercise,
    showNextQuestion,
} from './series.js';

/** Nombre de questions avant qu'une erreur ne revienne. */
const RETRY_DISTANCE = 3;

/** Nom de chaque sorte d'étape. */
const STEP_LABELS = {
    [STEP_MODES.REVIEW]: 'révisions',
    [STEP_MODES.SHEET]: 'cours',
    [STEP_MODES.FORMULA]: 'formules',
    [STEP_MODES.PRACTICE]: 'exercices',
    [STEP_MODES.CURVE]: 'courbes',
    [STEP_MODES.REASONING]: 'raisonnement',
    [STEP_MODES.PROOF]: 'démonstration',
    [STEP_MODES.PROBLEM]: 'problème',
    [STEP_MODES.RETRY]: 'encore une fois',
};

/**
 * Dit si une étape enregistrée existe encore.
 *
 * @param {Object} step Étape.
 * @return {boolean} Vrai si sa fiche ou son exercice est connu.
 */
function isKnownStep(step) {
    if (step.mode === STEP_MODES.SHEET) {
        return getSheet(step.sheetId) !== undefined;
    }
    return step.mode in STEP_LABELS && getExercise(step.exerciseId) !== undefined;
}

/**
 * Donne la séance d'aujourd'hui.
 *
 * @return {Object|null} La séance, ou null si elle est d'un autre jour ou inutilisable.
 */
export function getTodaySession() {
    const session = store.get('daily');
    const isValid =
        session &&
        session.day === getDayKey() &&
        getSheet(session.sheetId) &&
        Array.isArray(session.steps) &&
        session.steps.length > 0 &&
        session.steps.every(isKnownStep);
    return isValid ? session : null;
}

/**
 * Prépare la séance du jour : on garde celle qui est commencée, sinon on la recompose.
 *
 * @return {Object} La séance.
 */
export function planTodaySession() {
    const session = getTodaySession();
    if (session && (session.position > 0 || session.isDone)) {
        return session;
    }
    store.set('daily', composeSession());
    return store.get('daily');
}

/**
 * Estime le temps qu'il reste dans la séance du jour.
 *
 * @return {number} Minutes, au moins 1.
 */
export function getRemainingMinutes() {
    const { steps, position } = store.get('daily');
    return Math.max(1, Math.round(countMinutes(steps.slice(position))));
}

/**
 * Démarre ou reprend la séance du jour.
 *
 * @return {void}
 */
export function startDailySession() {
    const { position, steps } = store.get('daily');
    const settings = { kind: SERIES_KINDS.DAILY, position, total: steps.length };
    if (position > 0) {
        settings.startingLevel = store.get('series').startingLevel;
    }
    beginSeries(settings);
}

/**
 * Compose une séance supplémentaire, qui continue le parcours, et la démarre.
 *
 * @return {void}
 */
export function startExtraSession() {
    store.set('daily', composeSession());
    startDailySession();
}

/**
 * Crée l'exercice affiché pour une étape.
 *
 * @param {Object} step Étape.
 * @return {import('../content/exercises.js').Exercise} L'exercice, ou la présentation d'une fiche.
 */
function createStepExercise(step) {
    if (step.mode !== STEP_MODES.SHEET) {
        return getExercise(step.exerciseId);
    }
    const { level, skills } = getSheet(step.sheetId);
    return { id: '', type: 'lesson', skill: skills[0], level, sheet: step.sheetId };
}

/**
 * Affiche l'étape suivante, ou le bilan à la fin.
 *
 * @return {void}
 */
function showNext() {
    const { position, steps } = store.get('daily');
    if (position >= steps.length) {
        finishSession();
        return;
    }
    showExercise(createStepExercise(steps[position]), { position, total: steps.length });
}

/**
 * Termine la séance et montre son bilan.
 *
 * @return {void}
 */
function finishSession() {
    const { startingLevel } = store.get('series');
    store.patch('daily', { isDone: true });
    clearSeries();
    navigate('dailyResult', { startingLevel });
}

/**
 * Met la séance à jour après une réponse. Une question ratée revient un peu plus loin, une fois,
 * avec d'autres nombres. Une formule revient sous la même forme ; un exercice long ne revient pas.
 *
 * @param {Object} answer Réponse donnée.
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {{position: number, total: number}} Avancement à reporter dans la série.
 */
function onAnswer(answer, exercise) {
    const session = store.get('daily');
    const step = session.steps[session.position];
    const isRetry = step.mode === STEP_MODES.RETRY;
    const position = session.position + 1;
    const changes = { position };
    if (!isRetry) {
        changes.answered = session.answered + 1;
        changes.correct = session.correct + (answer.isCorrect ? 1 : 0);
    }
    if (!isRetry && !answer.isCorrect) {
        changes.mistakes = [...session.mistakes, step.exerciseId];
        if (!isLong(exercise)) {
            const isFormula = exercise.type === 'formula';
            const exerciseId = isFormula ? step.exerciseId : createReference(exercise);
            const retry = { mode: STEP_MODES.RETRY, exerciseId };
            changes.steps = session.steps.slice();
            changes.steps.splice(position + RETRY_DISTANCE, 0, retry);
        }
    }
    store.patch('daily', changes);
    return { position, total: store.get('daily').steps.length };
}

/**
 * Passe la présentation d'une fiche, qui compte alors comme lue.
 *
 * @return {void}
 */
export function finishLesson() {
    const { position, steps } = store.get('daily');
    store.patch('readSheets', { [steps[position].sheetId]: 1 });
    store.patch('daily', { position: position + 1 });
    showNextQuestion();
}

/**
 * Nomme la partie de la séance en cours.
 *
 * @return {string} Par exemple « Ma séance · révisions ».
 */
function getLabel() {
    const { steps, position } = store.get('daily');
    const isCorrected = store.get('series').phase === 'corrected';
    const index = Math.min(position - (isCorrected ? 1 : 0), steps.length - 1);
    const step = steps[index];
    return `Ma séance · ${step ? STEP_LABELS[step.mode] : ''}`;
}

/**
 * Dit si la question affichée fait partie d'une leçon en cours : le cours est encore frais, et
 * réussir prouve moins.
 *
 * @return {boolean} Faux pendant les révisions.
 */
function isInLesson() {
    const { steps, position } = store.get('daily');
    return ![STEP_MODES.REVIEW, STEP_MODES.RETRY].includes(steps[position].mode);
}

/**
 * Dit si l'on apprend la formule affichée. En révision, compléter un trou suffit.
 *
 * @return {boolean} Vrai dans une leçon.
 */
function isLearningFormula() {
    const { steps, position } = store.get('daily');
    return steps[position].mode !== STEP_MODES.REVIEW;
}

registerSeriesKind(SERIES_KINDS.DAILY, {
    showNext,
    onAnswer,
    getLabel,
    isLearningFormula,
    getStartingBox: () => (isInLesson() ? 0 : 1),
});
