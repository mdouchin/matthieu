/**
 * @file Question d'automatisme, à faire de tête.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { renderDiscreetLink, renderHeading } from '../components/markup.js';
import { getAutomatismSkill, renderThemeIcon } from '../content/automatisms.js';
import { isTypedQuestion } from '../content/questions.js';
import { defineComponent } from '../core/component.js';
import { renderText } from '../math/rich-text.js';
import { QuestionExercise } from './question.js';

/** Question d'automatisme. Après une erreur, elle rappelle la méthode rapide. */
export class AutomatismExercise extends QuestionExercise {
    /**
     * Affiche le savoir-faire travaillé.
     *
     * @return {string} HTML.
     */
    renderHeading() {
        const { skill, chapter } = this.exercise;
        return renderHeading(renderThemeIcon(chapter) + getAutomatismSkill(skill).name);
    }

    /**
     * Affiche seulement le choix de la façon de répondre : on calcule de tête, sans brouillon.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {string} HTML.
     */
    renderLinks(question) {
        if (!isTypedQuestion(question)) {
            return '';
        }
        const isTyping = !this.isChoosing(question);
        const label = isTyping ? 'Choisir parmi des réponses' : 'Taper ma réponse';
        return `<div class="links">${renderDiscreetLink(label, 'switchMode')}</div>`;
    }

    /**
     * Une réponse de tête s'écrit sans autre lettre que x, sauf l'équation d'une droite.
     *
     * @param {import('../content/questions.js').Question} question Question.
     * @return {string[]} Touches.
     */
    chooseLetters(question) {
        return question.expect === 'line' ? super.chooseLetters(question) : [];
    }

    /**
     * Ajoute la méthode à la correction d'une erreur.
     *
     * @param {Object} answer Réponse (voir answerQuestion).
     * @return {void}
     */
    submitAnswer(answer) {
        const { method } = getAutomatismSkill(this.exercise.skill);
        const reminder = `<p class="method"><b>La méthode :</b> ${renderText(method)}</p>`;
        const details = answer.isCorrect ? answer.details : answer.details + reminder;
        super.submitAnswer({ ...answer, details });
    }
}

defineComponent('m-exercise-automatism', AutomatismExercise);
