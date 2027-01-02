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
import { LEVELS, SERIES_KINDS } from '../core/constants.js';
import { shuffle } from '../core/random.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { listSkippedSteps, validateSteps } from './path.js';
import { listChecks } from './chapter-check.js';
import { getLessonStep, LESSON_STEPS, STEP_TEXTS } from './lesson-steps.js';
import { PATH_MODES } from './path-diagnosis.js';
import { planRetries, planStep, referToFormula, referToGap } from './path-plans.js';
import { beginSeries, leaveQuestions, registerSeriesKind, showExercise } from './series.js';

/** Questions d'un mini-test. */
export const SKIP_LENGTH = 3;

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
 * Mélange les exercices d'une étape à sauter. Dans « S'exercer », une question vient de chaque
 * niveau, les plus dures en dernier : le test vérifie surtout que l'on sait les méthodes.
 *
 * @param {import('./lesson-steps.js').LessonStep} step Étape sautée.
 * @return {string[][]} Listes de repères, où l'on prend tour à tour.
 */
function createSkipPools({ key, exercises }) {
    if (key === LESSON_STEPS.FORMULAS) {
        return [shuffle(exercises).map((item) => referToFormula(item, FORMULA_FORMS.WRITE))];
    }
    return LEVELS.map((level) =>
        shuffle(exercises.filter((item) => item.level === level)).map(createReference),
    );
}

/**
 * Démarre le mini-test qui permet de sauter des étapes : trois questions, prises tour à tour dans
 * les étapes sautées. Les formules s'écrivent en entier.
 *
 * @param {string} sheetId Fiche.
 * @param {string} stepKey Étape que l'on veut atteindre.
 * @return {void}
 */
export function startSkipTest(sheetId, stepKey) {
    const pools = listSkippedSteps(sheetId, stepKey).flatMap(createSkipPools);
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
    return shuffle(step.exercises).slice(0, PROBE_COUNT).map(referToGap);
}

/**
 * Remet dans la file un exercice raté, un peu plus loin. Une formule revient jusqu'à ce qu'elle
 * soit écrite ; une question ne revient qu'une fois.
 *
 * @param {string[]} queue File, modifiée sur place.
 * @param {number} position Rang de la question.
 * @param {import('../content/exercises.js').Exercise} exercise Exercice raté.
 * @return {void}
 */
function queueRetry(queue, position, exercise) {
    const isRetry = queue.slice(0, position).map(getExerciseId).includes(exercise.id);
    if (exercise.type === 'formula' || !isRetry) {
        for (const { distance, reference } of planRetries(exercise)) {
            queue.splice(position + 1 + distance, 0, reference);
        }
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
        return `Suis-je prêt ? · ${getChapter(chapter).name}`;
    }
    const name = mode === PATH_MODES.SKIP ? 'Je sais déjà' : STEP_TEXTS[stepKey].name;
    return `${name} · ${getSheet(sheetId).title}`;
}

registerSeriesKind(SERIES_KINDS.PATH, {
    showNext,
    onAnswer,
    getLabel,
    isLearningFormula: () => true,
    getStartingBox: () => 0, // la leçon est encore fraîche : réussir aussitôt prouve moins
});
