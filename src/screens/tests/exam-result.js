/**
 * @file Résultat d’un devoir blanc : note par partie et corrections.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderHeading } from '../../components/markup.js';
import { getChapter } from '../../content/chapters.js';
import { getExercise } from '../../content/exercises.js';
import { getFamily } from '../../content/families.js';
import { SKILL_NAMES } from '../../content/skills.js';
import { defineComponent } from '../../core/component.js';
import { EXAM_PASS_MARK } from '../../core/constants.js';
import { formatLongDate } from '../../core/dates.js';
import { joinHtml } from '../../core/text.js';
import { EXAM_PARTS } from '../../learning/exam-parts.js';
import { startFilteredSeries } from '../../learning/free-series.js';
import { countCorrectAnswers } from '../../learning/scoring.js';
import { getMark, getVerdict } from '../../learning/test-results.js';
import { renderText } from '../../math/display.js';
import { renderFigure } from '../../math/figure.js';
import { ResultComponent } from './result-component.js';

/** Résultat d'un devoir blanc : note par partie et corrections. */
class ExamResult extends ResultComponent {
    /**
     * Affiche le résultat.
     *
     * @param {Object} exam Devoir terminé.
     * @return {string} HTML.
     */
    renderResult(exam) {
        const chapter = getChapter(exam.chapter);
        const meters = joinHtml(Object.entries(exam.parts), ([partId, [points, maximum]]) => {
            const { name, points: scale } = EXAM_PARTS[partId];
            return `
                <div class="meter">
                    <m-meter label="${name}, sur ${scale} points" value="${points}" max="${maximum}"></m-meter>
                </div>`;
        });
        return `
            ${renderHeading(`Devoir blanc · ${chapter ? chapter.name : ''} · ${formatLongDate(exam.date)}`)}
            <m-score-ring mark="${getMark(exam)}"></m-score-ring>
            <p class="mid"><b>${getVerdict(exam)}</b></p>
            ${meters}
            <p class="mut small">Un devoir est réussi à partir de ${EXAM_PASS_MARK}/20. Note indicative : ici, seule la réponse compte, alors qu’un professeur note aussi la rédaction.</p>
            <h2>Corrections</h2>
            ${joinHtml(this.listExercises(), (exercise) => this.renderCorrection(exercise))}
            ${this.renderActions(this.listMissedSkills().length > 0)}`;
    }

    /**
     * Remplit les questions corrigées de chaque exercice.
     *
     * @return {void}
     */
    afterRender() {
        for (const list of this.querySelectorAll('m-question-list')) {
            const reference = list.dataset.exercise;
            const exercise = getExercise(reference);
            list.setProps({
                exercise,
                answers: this.getAnswers(exercise),
                seed: 1,
                isCorrected: true,
            });
        }
    }

    /**
     * Liste les exercices du devoir qui existent encore.
     *
     * @return {import('../../content/exercises.js').Exercise[]} Exercices.
     */
    listExercises() {
        return this.props.test.exerciseIds.map(getExercise).filter(Boolean);
    }

    /**
     * Dit si un problème n'a plus le même nombre de questions que le jour du devoir.
     *
     * @param {import('../../content/exercises.js').Exercise} exercise Exercice.
     * @return {boolean} Vrai si les réponses gardées ne correspondent plus aux questions.
     */
    isRewritten({ ref, questions }) {
        const given = this.props.test.answers[ref];
        return Boolean(given) && given.length !== questions.length;
    }

    /**
     * Donne les réponses à un exercice, si elles correspondent encore à ses questions.
     *
     * @param {import('../../content/exercises.js').Exercise} exercise Exercice.
     * @return {Array} Réponses, vides si le problème a été réécrit.
     */
    getAnswers(exercise) {
        return (!this.isRewritten(exercise) && this.props.test.answers[exercise.ref]) || [];
    }

    /**
     * Affiche la correction d'un exercice, dans un volet.
     *
     * @param {import('../../content/exercises.js').Exercise} exercise Exercice.
     * @return {string} HTML.
     */
    renderCorrection(exercise) {
        const { ref, title, text, figure, skill, questions } = exercise;
        const points = countCorrectAnswers(exercise, this.getAnswers(exercise));
        const isRight = points === questions.length;
        const mark = isRight ? '<span class="yes">✓</span>' : '<span class="nope">✗</span>';
        return `
            <details class="cor f-${getFamily(skill)}">
                <summary>${mark} ${title || SKILL_NAMES[skill]} · ${points}/${questions.length}</summary>
                ${this.isRewritten(exercise) ? '<p class="note">Ce problème a été réécrit depuis ce devoir : vos réponses ne s’affichent plus. Votre note ne change pas.</p>' : ''}
                ${text ? `<p class="doc">${renderText(text)}</p>` : ''}
                ${figure ? renderFigure(figure) : ''}
                <m-question-list data-exercise="${ref}"></m-question-list>
            </details>`;
    }

    /**
     * Liste les compétences des exercices où il y a une erreur.
     *
     * @return {string[]} Compétences, sans répétition.
     */
    listMissedSkills() {
        const missed = this.listExercises().filter((exercise) => {
            const correctCount = countCorrectAnswers(exercise, this.getAnswers(exercise));
            return correctCount < exercise.questions.length;
        });
        return [...new Set(missed.map(({ skill }) => skill))];
    }

    /**
     * Démarre une série sur les compétences où il y a eu des erreurs.
     *
     * @return {void}
     */
    practiseWeaknesses() {
        startInstead(WORK_KINDS.SERIES, () =>
            startFilteredSeries({ skill: this.listMissedSkills() }),
        );
    }
}

defineComponent('m-exam-result', ExamResult);
