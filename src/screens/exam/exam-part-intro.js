/**
 * @file Annonce d’une partie du devoir.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { EXAM_PART_IDS } from '../../core/constants.js';
import { store } from '../../core/state.js';
import { EXAM_PARTS } from '../../learning/exam-parts.js';
import { getCurrentPartId, startExamPart } from '../../learning/exam.js';

/** Annonce d'une partie du devoir. Le chronomètre démarre au bouton. */
class ExamPartIntro extends Component {
    /**
     * Affiche les consignes et la durée.
     *
     * @return {string} HTML.
     */
    render() {
        const { partIndex } = store.get('exam');
        const { name, instructions, minutes, points } = EXAM_PARTS[getCurrentPartId()];
        const position = `partie ${partIndex + 1} sur ${EXAM_PART_IDS.length}`;
        return `
            ${renderHeading(`Devoir blanc · ${position}`, name)}
            <p>${instructions}</p>
            <p><b>${minutes} minutes, ${points} points.</b> Le chronomètre démarre quand vous touchez le bouton.</p>
            ${renderButton('Commencer', 'start')}`;
    }

    /**
     * Démarre la partie.
     *
     * @return {void}
     */
    start() {
        startExamPart();
    }
}

defineComponent('m-exam-part-intro', ExamPartIntro);
