/**
 * @file Devoir en cours : annonce d’une partie, ou partie chronométrée.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';
import { store } from '../../core/state.js';
import { EXAM_STAGES, finishExamPart } from '../../learning/exam.js';

/** Devoir en cours : annonce d'une partie, ou partie chronométrée. */
class ExamScreen extends Component {
    static slices = ['exam'];

    isLate = false;

    /**
     * Choisit le composant de l'étape en cours.
     *
     * @return {string} HTML.
     */
    render() {
        const { stage, partIndex, exerciseIndex } = store.get('exam');
        this.shownStep = [stage, partIndex, exerciseIndex].join('-');
        const lateNotice = this.isLate
            ? '<p class="nope"><b>Temps écoulé.</b> Vos réponses sont enregistrées.</p>'
            : '';
        this.isLate = false;
        return stage === EXAM_STAGES.BEFORE
            ? `${lateNotice}<m-exam-part-intro></m-exam-part-intro>`
            : '<m-exam-part></m-exam-part>';
    }

    /**
     * Change de composant quand l'étape change. Une simple réponse ne redessine rien.
     *
     * @return {void}
     */
    onStoreChange() {
        const exam = store.get('exam');
        if (!exam) {
            return;
        }
        const step = [exam.stage, exam.partIndex, exam.exerciseIndex].join('-');
        if (step !== this.shownStep) {
            this.refresh();
            scrollTo(0, 0);
        }
    }

    /**
     * Termine la partie quand le temps est écoulé.
     *
     * @return {void}
     */
    endLate() {
        this.isLate = true;
        finishExamPart();
    }
}

defineComponent('m-exam-screen', ExamScreen);
