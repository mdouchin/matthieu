/**
 * @file Correction des questions.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { TRUE_FALSE } from '../content/questions.js';
import { createRandom, shuffle } from '../core/random.js';
import { ANSWER_KINDS } from '../math/answer-kinds.js';
import { checkAnswer } from '../math/answer.js';
import { ANSWER_STATUS } from '../math/number-sets.js';

/**
 * Dit si une réponse est donnée.
 *
 * @param {number|string|null|undefined} answer Proposition choisie, ou texte tapé.
 * @return {boolean} Faux s'il n'y a rien.
 */
export function isAnswered(answer) {
    return typeof answer === 'number' || (typeof answer === 'string' && answer.trim() !== '');
}

/**
 * Corrige la réponse à une question. Un nombre juste mais laissé en calcul, comme 0,3 × 0,5, est
 * accepté, comme une équation juste mais pas réduite : dans un devoir, aucun message ne peut
 * demander de finir.
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @param {number|string|null} [answer] Rang de la proposition choisie, ou texte tapé.
 * @return {boolean} Vrai si elle est juste ; la bonne proposition est toujours la 0.
 */
export function isRightAnswer(question, answer) {
    if (typeof answer === 'string') {
        const status = checkAnswer(question.expect, answer, question.options[0]);
        const isUnfinished =
            ANSWER_KINDS[question.expect].isTestable && status === ANSWER_STATUS.OTHER_FORM;
        return status === ANSWER_STATUS.CORRECT || isUnfinished;
    }
    return answer === 0;
}

/**
 * Compte les bonnes réponses aux questions d'un exercice.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice aux nombres tirés.
 * @param {Array} [answers] Réponses.
 * @return {number} Nombre de bonnes réponses.
 */
export function countCorrectAnswers(exercise, answers = []) {
    return exercise.questions.filter((question, index) => isRightAnswer(question, answers[index]))
        .length;
}

/**
 * Compte les questions sans réponse.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @param {Array} [answers] Réponses.
 * @return {number} Nombre de questions restantes.
 */
export function countMissingAnswers(exercise, answers = []) {
    return exercise.questions.filter((question, index) => !isAnswered(answers[index])).length;
}

/**
 * Donne l'ordre d'affichage des propositions d'une question. Il reste le même pour une même
 * graine ; « Vrai » vient toujours avant « Faux ».
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @param {number} seed Graine.
 * @return {number[]} Rangs des propositions, dans l'ordre d'affichage.
 */
export function getOptionOrder({ options, text }, seed) {
    const ranks = options.map((option, index) => index);
    if (options.every((option) => TRUE_FALSE.includes(option))) {
        return TRUE_FALSE.map((name) => options.indexOf(name));
    }
    let hash = seed;
    for (const character of text) {
        hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
    }
    return shuffle(ranks, createRandom(hash));
}
