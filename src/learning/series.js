/**
 * @file Règles communes à toutes les séries.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { SERIES_KINDS } from '../core/constants.js';
import { isCurrentScreen, navigate } from '../core/router.js';
import { createEmptySeries, store } from '../core/state.js';
import { drawExercise } from '../content/exercises.js';
import { FORMULA_FORMS, isProperty } from '../content/formulas.js';
import { estimateLevel } from './level.js';
import { updateLesson } from './path.js';
import { recordAnswer } from './progress.js';

/**
 * @typedef {Object} SeriesStrategy Règles propres à une sorte de série.
 * @property {function(): void} showNext Affiche la question suivante, ou termine la série.
 * @property {function(Object, import('../content/exercises.js').Exercise): Object} [onAnswer] Reçoit
 *     la réponse et l'exercice, et donne les champs de la série à changer.
 * @property {function(Object): number} [getStartingBox] Boîte de départ d'un exercice jamais vu.
 * @property {function(): boolean} [isLearningFormula] Vrai si l'on apprend les formules posées :
 *     en compléter le trou ne prouve alors rien.
 * @property {function(): string} getLabel Nom de la série, affiché au-dessus de la question.
 */

const strategies = {};

/**
 * Déclare les règles d'une sorte de série.
 *
 * @param {string} kind Sorte de série (voir SERIES_KINDS).
 * @param {SeriesStrategy} strategy Ses règles.
 * @return {void}
 */
export function registerSeriesKind(kind, strategy) {
    strategies[kind] = strategy;
}

/**
 * Donne les règles de la série en cours.
 *
 * @return {SeriesStrategy} Ses règles.
 */
function getStrategy() {
    return strategies[store.get('series').kind];
}

/**
 * Donne le nom de la série en cours.
 *
 * @return {string} Nom à afficher.
 */
export function getSeriesLabel() {
    return getStrategy().getLabel();
}

/**
 * Dit si la série en cours est un test : la correction n'est donnée qu'à la fin.
 *
 * @return {boolean} Vrai pendant un test.
 */
export function isTestSeries() {
    return store.get('series').kind === SERIES_KINDS.TEST;
}

/**
 * Dit si la série en cours est une séance d'automatismes : on y répond de tête.
 *
 * @return {boolean} Vrai pendant une séance.
 */
export function isAutomatismSeries() {
    return store.get('series').kind === SERIES_KINDS.AUTOMATISM;
}

/**
 * Démarre une série et affiche sa première question.
 *
 * @param {Object} settings Valeurs de départ de la tranche « series ».
 * @return {void}
 */
export function beginSeries(settings) {
    store.set('series', {
        ...createEmptySeries(),
        questionNumber: store.get('series').questionNumber,
        startingLevel: estimateLevel(),
        ...settings,
    });
    showNextQuestion();
    if (store.get('series').phase !== 'idle' && !isCurrentScreen('training')) {
        navigate('training');
    }
}

/**
 * Oublie la série en cours.
 *
 * @return {void}
 */
export function clearSeries() {
    const { questionNumber } = store.get('series');
    store.set('series', { ...createEmptySeries(), questionNumber });
}

/**
 * Affiche la question suivante de la série en cours.
 *
 * @return {void}
 */
export function showNextQuestion() {
    getStrategy().showNext();
}

/**
 * Pose un exercice, en haut de l'écran, avec de nouveaux nombres s'ils ne sont pas déjà tirés.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice à poser.
 * @param {Object} [changes] Autres champs de la tranche « series » à changer.
 * @return {void}
 */
export function showExercise(exercise, changes = {}) {
    store.patch('series', {
        ...changes,
        exercise: exercise.ref || !exercise.id ? exercise : drawExercise(exercise),
        phase: 'question',
        answer: null,
        steps: [],
        questionNumber: store.get('series').questionNumber + 1,
    });
    scrollTo(0, 0);
}

/**
 * Quitte les questions pour un écran sans exercice : bilan, série vide…
 *
 * @param {string} phase Nouvelle phase de la série.
 * @param {Object} [changes] Autres champs à changer.
 * @return {void}
 */
export function leaveQuestions(phase, changes = {}) {
    store.set('hint', '');
    store.patch('series', { ...changes, phase, exercise: null });
}

/**
 * Dit si une réponse compte dans la progression. Un bilan de départ sert seulement à
 * s'orienter. Une formule n'est sue que si on l'écrit : la choisir parmi des réponses ne compte
 * jamais, et en compléter un trou ne compte pas pendant qu'on l'apprend.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @param {boolean} isCorrect Vrai si la réponse est juste.
 * @return {boolean} Vrai s'il faut l'enregistrer.
 */
function isRecorded(exercise, isCorrect) {
    const { type, form } = exercise;
    if (type !== 'formula' || isProperty(exercise) || form === FORMULA_FORMS.WRITE) {
        return type !== 'check';
    }
    const { isLearningFormula } = getStrategy();
    const isLearning = Boolean(isLearningFormula) && isLearningFormula();
    return form === FORMULA_FORMS.FILL && !(isLearning && isCorrect);
}

/**
 * Enregistre la réponse à la question affichée. C'est le chemin unique de correction.
 *
 * @param {Object} answer Réponse.
 * @param {boolean} answer.isCorrect Vrai si elle est juste.
 * @param {string} [answer.text] Réponse donnée.
 * @param {string} [answer.details] Explications, en HTML.
 * @param {string} [answer.verdict] Titre de la correction.
 * @param {boolean} [answer.hasGivenUp] Vrai après « Je ne sais pas ».
 * @return {void}
 */
export function answerQuestion(answer) {
    const series = store.get('series');
    if (series.phase !== 'question') {
        return;
    }
    const { exercise, mistakes } = series;
    const strategy = getStrategy();
    const isNewMistake = !answer.isCorrect && !mistakes.some(({ id }) => id === exercise.id);
    const startingBox = strategy.getStartingBox ? strategy.getStartingBox(exercise) : 1;
    if (isRecorded(exercise, answer.isCorrect)) {
        recordAnswer(exercise, answer.isCorrect, startingBox);
        updateLesson(exercise.sheet);
    }
    const changes = {
        phase: 'corrected',
        answer,
        position: series.position + 1,
        score: series.score + (answer.isCorrect ? 1 : 0),
        mistakes: isNewMistake ? [...mistakes, exercise] : mistakes,
    };
    if (strategy.onAnswer) {
        Object.assign(changes, strategy.onAnswer(answer, exercise));
    }
    store.patch('series', changes);
}

/**
 * Revient à la série en cours depuis un autre écran, ou à l'accueil s'il n'y en a pas.
 *
 * @return {void}
 */
export function resumeSeries() {
    if (isCurrentScreen('training')) {
        return;
    }
    const { total, phase } = store.get('series');
    if (!total) {
        navigate('home');
        return;
    }
    if (phase === 'corrected') {
        showNextQuestion();
    }
    if (store.get('series').total) {
        navigate('training');
    }
}

/**
 * Dit si une série est commencée.
 *
 * @return {boolean} Vrai s'il y a une série à laquelle revenir.
 */
export function hasSeries() {
    return store.get('series').total > 0;
}
