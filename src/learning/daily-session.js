/**
 * @file Déroulement de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getExercise, getExerciseId } from '../content/exercises.js';
import { getSheet } from '../content/sheets.js';
import { SERIES_KINDS } from '../core/constants.js';
import { getDayKey } from '../core/dates.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { composeSession, createSteps, STEP_MODES } from './daily-composer.js';
import {
    beginSeries,
    clearSeries,
    registerSeriesKind,
    showExercise,
    showNextQuestion,
} from './series.js';

/** Nombre de questions avant qu'une erreur ne revienne. */
const RETRY_DISTANCE = 3;

/** Nom de chaque sorte d'étape, et sa durée moyenne en minutes. */
const STEP_KINDS = {
    [STEP_MODES.REVIEW]: { label: 'révisions', minutes: 0.8 },
    [STEP_MODES.SHEET]: { label: 'cours', minutes: 2 },
    [STEP_MODES.PRACTICE]: { label: 'exercices', minutes: 1 },
    [STEP_MODES.CURVE]: { label: 'courbes', minutes: 0.8 },
    [STEP_MODES.REASONING]: { label: 'raisonnement', minutes: 0.6 },
    [STEP_MODES.PROOF]: { label: 'démonstration', minutes: 3 },
    [STEP_MODES.PROBLEM]: { label: 'problème', minutes: 7 },
    [STEP_MODES.RETRY]: { label: 'encore une fois', minutes: 1 },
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
    return step.mode in STEP_KINDS && getExercise(step.exerciseId) !== undefined;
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
    const previous = store.get('daily');
    const previousSheetId = previous ? previous.sheetId : undefined;
    store.set('daily', composeSession(session || { previousSheetId }));
    return store.get('daily');
}

/**
 * Estime le temps qu'il reste dans la séance du jour.
 *
 * @return {number} Minutes, au moins 1.
 */
export function getRemainingMinutes() {
    const { steps, position } = store.get('daily');
    const minutes = steps
        .slice(position)
        .reduce((total, { mode }) => total + STEP_KINDS[mode].minutes, 0);
    return Math.max(1, Math.round(minutes));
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
 * Compose une séance supplémentaire, sur une autre fiche, et la démarre.
 *
 * @return {void}
 */
export function startExtraSession() {
    const { sheetId } = store.get('daily');
    store.set('daily', composeSession({ previousSheetId: sheetId }));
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
 * avec d'autres nombres. Les exercices longs ne reviennent pas.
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
        if (exercise.type === 'question') {
            changes.steps = session.steps.slice();
            const retry = createSteps(STEP_MODES.RETRY, [exercise]);
            changes.steps.splice(position + RETRY_DISTANCE, 0, ...retry);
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
    const { position, sheetId } = store.get('daily');
    store.patch('readSheets', { [sheetId]: 1 });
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
    return `Ma séance · ${step ? STEP_KINDS[step.mode].label : ''}`;
}

/**
 * Dit si un exercice suit la première lecture de sa fiche, dans la séance en cours.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {boolean} Vrai si le cours vient d'être présenté.
 */
function followsLesson(exercise) {
    const { steps } = store.get('daily');
    const isPractice = ({ mode, exerciseId }) =>
        mode === STEP_MODES.PRACTICE && getExerciseId(exerciseId) === exercise.id;
    return steps.some(({ mode }) => mode === STEP_MODES.SHEET) && steps.some(isPractice);
}

registerSeriesKind(SERIES_KINDS.DAILY, {
    showNext,
    onAnswer,
    getLabel,
    getStartingBox: (exercise) => (followsLesson(exercise) ? 0 : 1),
});
