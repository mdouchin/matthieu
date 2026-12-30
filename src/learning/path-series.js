/**
 * @file Séries du parcours : une étape de leçon, un mini-test pour sauter des étapes, un bilan.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { getChapter } from '../content/chapters.js';
import { createReference, getExercise, getExerciseId } from '../content/exercises.js';
import { FORMULA_FORMS } from '../content/formulas.js';
import { getSheet } from '../content/sheets.js';
import { SERIES_KINDS } from '../core/constants.js';
import { shuffle } from '../core/random.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import {
    getLessonStep,
    getStepStatus,
    LESSON_STEPS,
    listChecks,
    listSkippedSteps,
    STATUS,
    STEP_TEXTS,
    validateSteps,
} from './path.js';
import { planStep, referToFormula } from './path-plans.js';
import { beginSeries, leaveQuestions, registerSeriesKind, showExercise } from './series.js';

/** Buts possibles d'une série du parcours. */
export const PATH_MODES = { STEP: 'step', SKIP: 'skip', CHECK: 'check' };

/** Questions d'un mini-test. */
const SKIP_LENGTH = 3;

/** Nombre de questions avant qu'une erreur ne revienne. */
const RETRY_DISTANCE = 3;

/** Erreurs après lesquelles on vérifie si la formule est sue. */
const MISTAKES_BEFORE_PROBE = 2;

/** Formules posées pour cette vérification. */
const PROBE_COUNT = 2;

/**
 * Démarre une série du parcours.
 *
 * @param {string[]} queue Repères des exercices.
 * @param {Object} path But de la série : `mode`, `sheetId` et `stepKey`, ou `chapter`.
 * @return {void}
 */
function beginPath(queue, path) {
    beginSeries({
        kind: SERIES_KINDS.PATH,
        total: queue.length,
        path: { probes: [], firstTries: {}, ...path, queue },
    });
}

/**
 * Démarre une étape. Lire la leçon ouvre sa fiche.
 *
 * @param {string} sheetId Fiche.
 * @param {string} stepKey Étape.
 * @return {void}
 */
export function startStep(sheetId, stepKey) {
    if (stepKey === LESSON_STEPS.READ) {
        navigate('sheet', { id: sheetId });
        return;
    }
    const step = getLessonStep(sheetId, stepKey);
    beginPath(planStep(step), { mode: PATH_MODES.STEP, sheetId, stepKey });
}

/**
 * Démarre le mini-test qui permet de sauter des étapes : trois questions, prises tour à tour dans
 * chaque étape sautée. Les formules s'écrivent en entier.
 *
 * @param {string} sheetId Fiche.
 * @param {string} stepKey Étape que l'on veut atteindre.
 * @return {void}
 */
export function startSkipTest(sheetId, stepKey) {
    const pools = listSkippedSteps(sheetId, stepKey).map(({ key, exercises }) =>
        shuffle(exercises).map((exercise) =>
            key === LESSON_STEPS.FORMULAS
                ? referToFormula(exercise, FORMULA_FORMS.WRITE)
                : createReference(exercise),
        ),
    );
    const queue = [];
    while (queue.length < SKIP_LENGTH && pools.some((pool) => pool.length)) {
        const pool = pools.shift();
        if (pool.length) {
            queue.push(pool.shift());
        }
        pools.push(pool);
    }
    beginPath(queue, { mode: PATH_MODES.SKIP, sheetId, stepKey });
}

/**
 * Démarre le bilan de départ d'un chapitre.
 *
 * @param {string} chapter Chapitre.
 * @return {void}
 */
export function startCheck(chapter) {
    beginPath(listChecks(chapter).map(createReference), { mode: PATH_MODES.CHECK, chapter });
}

/**
 * Dit si toutes les réponses d'une série étaient justes du premier coup.
 *
 * @param {{firstTries: Object<string, boolean>}} path But et réponses de la série.
 * @return {boolean} Vrai sans aucune erreur.
 */
export function isFaultless({ firstTries }) {
    return Object.values(firstTries).every(Boolean);
}

/**
 * Affiche l'exercice suivant, ou le bilan de la série.
 *
 * @return {void}
 */
function showNext() {
    const { path, position } = store.get('series');
    if (position < path.queue.length) {
        showExercise(getExercise(path.queue[position]), { total: path.queue.length });
        return;
    }
    if (path.mode === PATH_MODES.SKIP && isFaultless(path)) {
        const keys = listSkippedSteps(path.sheetId, path.stepKey).map(({ key }) => key);
        validateSteps(path.sheetId, [LESSON_STEPS.READ, ...keys]);
        store.patch('readSheets', { [path.sheetId]: 1 });
    }
    leaveQuestions('finished', { total: path.queue.length });
}

/**
 * Choisit des formules de la leçon à vérifier après plusieurs erreurs : c'est ainsi que l'on
 * distingue une formule oubliée d'une méthode mal comprise.
 *
 * @param {Object} path But et réponses de la série.
 * @return {string[]} Repères, vides si la vérification est déjà faite ou inutile.
 */
function planProbes({ sheetId, stepKey, probes, firstTries }) {
    const mistakeCount = Object.values(firstTries).filter((isCorrect) => !isCorrect).length;
    const step = getLessonStep(sheetId, LESSON_STEPS.FORMULAS);
    if (
        !step ||
        probes.length ||
        stepKey === LESSON_STEPS.FORMULAS ||
        mistakeCount < MISTAKES_BEFORE_PROBE
    ) {
        return [];
    }
    return shuffle(step.exercises)
        .slice(0, PROBE_COUNT)
        .map((formula) => referToFormula(formula, FORMULA_FORMS.FILL));
}

/**
 * Remet dans la file un exercice raté, un peu plus loin. Une formule revient jusqu'à ce qu'elle
 * soit juste ; une question ne revient qu'une fois, avec d'autres nombres.
 *
 * @param {string[]} queue File, modifiée sur place.
 * @param {number} position Rang de la question.
 * @param {import('../content/exercises.js').Exercise} exercise Exercice raté.
 * @return {void}
 */
function queueRetry(queue, position, exercise) {
    const isRetry = queue.slice(0, position).map(getExerciseId).includes(exercise.id);
    if (exercise.type === 'formula') {
        queue.splice(position + 1 + RETRY_DISTANCE, 0, exercise.ref);
    } else if (exercise.type === 'question' && !isRetry) {
        queue.splice(position + 1 + RETRY_DISTANCE, 0, createReference(exercise));
    }
}

/**
 * Met la file à jour après une réponse. Seule la première réponse à un exercice compte pour
 * chercher ce qui manque.
 *
 * @param {Object} answer Réponse.
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {{path: Object, total: number}} Changements de la série.
 */
function onAnswer({ isCorrect }, exercise) {
    const { path, position } = store.get('series');
    const newPath = {
        ...path,
        firstTries: { [exercise.id]: isCorrect, ...path.firstTries },
        queue: [...path.queue],
    };
    if (path.mode === PATH_MODES.CHECK) {
        store.patch('checks', { [exercise.id]: isCorrect ? 1 : 0 });
    }
    if (path.mode === PATH_MODES.STEP && !isCorrect && !path.probes.includes(exercise.ref)) {
        queueRetry(newPath.queue, position, exercise);
        const probes = planProbes(newPath);
        newPath.queue.splice(position + 1, 0, ...probes);
        newPath.probes = [...path.probes, ...probes];
    }
    return { path: newPath, total: newPath.queue.length };
}

/**
 * Nomme la série en cours.
 *
 * @return {string} Par exemple « Le taux de variation · Formules ».
 */
function getLabel() {
    const { mode, sheetId, stepKey, chapter } = store.get('series').path;
    if (mode === PATH_MODES.CHECK) {
        return `Bilan de départ · ${getChapter(chapter).name}`;
    }
    const name = mode === PATH_MODES.SKIP ? 'Mini-test' : STEP_TEXTS[stepKey].name;
    return `${name} · ${getSheet(sheetId).title}`;
}

/**
 * Dit si une étape existe et n'est pas acquise.
 *
 * @param {string} sheetId Fiche.
 * @param {string} key Étape.
 * @return {boolean} Vrai s'il faut encore la travailler.
 */
function isMissing(sheetId, key) {
    const step = getLessonStep(sheetId, key);
    return Boolean(step) && getStepStatus(sheetId, step) !== STATUS.DONE;
}

/**
 * Dit si une erreur a été faite dans une étape pendant la série.
 *
 * @param {Object} path But et réponses de la série.
 * @param {string} key Étape.
 * @return {boolean} Vrai si une première réponse était fausse.
 */
function hasFailedIn({ sheetId, firstTries }, key) {
    const step = getLessonStep(sheetId, key);
    return Boolean(step) && step.exercises.some(({ id }) => firstTries[id] === false);
}

/**
 * Cherche ce qui manque après une série où l'étape n'est pas validée : la formule, son
 * application, la méthode, ou la leçon elle-même.
 *
 * @param {Object} path But et réponses de la série.
 * @return {{key: string, reason: string}|null} Étape à reprendre et raison, ou null si tout va bien.
 */
export function diagnose(path) {
    const { mode, sheetId, stepKey } = path;
    const { READ, FORMULAS, APPLY, TRAIN, SOLVE } = LESSON_STEPS;
    if (mode === PATH_MODES.SKIP) {
        const failed = listSkippedSteps(sheetId, stepKey).find(({ key }) => hasFailedIn(path, key));
        return failed ? { key: failed.key, reason: 'skip' } : null;
    }
    if (!isMissing(sheetId, stepKey)) {
        return null;
    }
    if (stepKey === FORMULAS || !hasFailedIn(path, stepKey)) {
        return { key: stepKey, reason: 'again' };
    }
    if (hasFailedIn(path, FORMULAS)) {
        return { key: FORMULAS, reason: 'formulas' };
    }
    if (stepKey === APPLY) {
        return { key: READ, reason: 'read' };
    }
    const earlier = stepKey === SOLVE ? [APPLY, TRAIN] : [APPLY];
    const gap = earlier.find((key) => isMissing(sheetId, key));
    return gap ? { key: gap, reason: gap } : { key: stepKey, reason: 'method' };
}

registerSeriesKind(SERIES_KINDS.PATH, {
    showNext,
    onAnswer,
    getLabel,
    isLearningFormula: () => true,
    getStartingBox: () => 0, // la leçon est encore fraîche : réussir aussitôt prouve moins
});
