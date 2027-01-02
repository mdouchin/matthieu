/**
 * @file Présentation d’un devoir avant de le commencer.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { getChapter } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';
import { EXAM_PART_IDS } from '../../core/constants.js';
import { EXAM_PARTS } from '../../learning/exam-parts.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { startExam } from '../../learning/exam.js';

/** Présentation d'un devoir avant de le commencer. */
class ExamIntroScreen extends Component {
    /**
     * Affiche les parties et les règles.
     *
     * @return {string} HTML.
     */
    render() {
        const { chapter } = store.get('route').options;
        const parts = joinHtml(
            EXAM_PART_IDS.map((partId) => EXAM_PARTS[partId]),
            ({ name, minutes, points, instructions }) => `
                <div class="cor">
                    <b>${name}</b> · ${minutes} minutes · ${points} points
                    <div class="small mut">${instructions}</div>
                </div>`,
        );
        return `
            ${renderHeading(`Devoir · ${getChapter(chapter).name}`, 'Deux parties')}
            ${parts}
            <p class="small mut">Prenez une feuille pour vos calculs. Vous pouvez le quitter pour le reprendre plus tard, le chronomètre arrêté, ou l’abandonner. La correction s’affiche à la fin.</p>
            ${renderButton('Commencer le devoir', 'start')}
            ${renderButton('Retour', 'goBack', 'alt')}`;
    }

    /**
     * Compose le devoir et le démarre.
     *
     * @return {void}
     */
    start() {
        const { chapter } = store.get('route').options;
        startInstead(WORK_KINDS.EXAM, () => startExam(chapter));
    }

    /**
     * Revient à l'écran des tests.
     *
     * @return {void}
     */
    goBack() {
        navigate('tests');
    }
}

defineComponent('m-exam-intro-screen', ExamIntroScreen);
