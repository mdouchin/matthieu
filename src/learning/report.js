/**
 * @file Contenu d’un signalement d’erreur.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { isTypedQuestion, writeOption } from '../content/questions.js';
import { SKILL_NAMES } from '../content/skills.js';
import { LEVEL_NAMES } from '../core/constants.js';
import { writeFigure } from '../math/figure.js';
import { writeText } from '../math/display.js';

/**
 * Décrit une question dans un signalement d'erreur.
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @return {string} Énoncé et réponse attendue.
 */
function describeQuestion(question) {
    return [
        question.figure ? `Figure : ${writeFigure(question.figure)}` : '',
        `Question : ${writeText(question.text)}`,
        `Réponse attendue : ${writeOption(question, question.options[0])}`,
        isTypedQuestion(question) ? `Sorte de réponse : ${question.expect}` : '',
    ]
        .filter(Boolean)
        .join('\n');
}

/**
 * Prépare le signalement d'une erreur dans un exercice.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice aux nombres tirés.
 * @param {string} [givenAnswer] Réponse de l'utilisateur.
 * @return {{subject: string, details: string}} Titre et informations jointes. Le repère
 *     permet de retrouver les mêmes nombres.
 */
export function describeExercise(exercise, givenAnswer) {
    const { skill, level, ref, id, title, questions = [] } = exercise;
    const skillName = SKILL_NAMES[skill];
    const lines = [
        `Exercice : ${skillName}, ${LEVEL_NAMES[level]}, repère ${ref || id}`,
        title || '',
        ...questions.map(describeQuestion),
        givenAnswer ? `Ma réponse : ${givenAnswer}` : '',
    ];
    return { subject: `${skillName} (${id})`, details: lines.filter(Boolean).join('\n') };
}
