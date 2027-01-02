/**
 * @file Présentation de l’épreuve blanche : chapitres, parties et règles.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { renderButton, renderChip, renderHeading } from '../../components/markup.js';
import { READY_CHAPTERS } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { joinHtml } from '../../core/text.js';
import { MOCK_PARTS } from '../../learning/exam-parts.js';
import { startMockExam } from '../../learning/exam.js';
import { getMockChapters, toggleMockChapter } from '../../learning/mock-exam.js';
import { startInstead, WORK_KINDS } from '../../learning/running-work.js';

/** Présentation de l'épreuve blanche. Le chronomètre démarre au bouton. */
class MockExamIntroScreen extends Component {
    static slices = ['mockChapters'];

    /**
     * Affiche les chapitres à cocher, les parties et les règles.
     *
     * @return {string} HTML.
     */
    render() {
        const chosen = getMockChapters();
        const chapters = joinHtml(READY_CHAPTERS, ({ id, name }) =>
            renderChip({
                label: name,
                action: 'toggleChapter',
                value: id,
                isPressed: chosen.includes(id),
            }),
        );
        const parts = joinHtml(
            MOCK_PARTS,
            ({ name, points, instructions }) => `
                <div class="cor">
                    <b>${name}</b> · ${points} points
                    <div class="small mut">${instructions}</div>
                </div>`,
        );
        return `
            ${renderHeading('Épreuve blanche', '2 heures, sans calculatrice')}
            <p>Le format de l’épreuve anticipée de mathématiques, en fin de première. Il y a 20 points, sur tout le programme.</p>
            <h2>Chapitres déjà vus</h2>
            <div class="chips">${chapters}</div>
            <p class="small mut">Les exercices viennent des chapitres cochés.</p>
            <h2>Le barème</h2>
            ${parts}
            <p class="small mut">Vous pouvez passer librement des automatismes aux exercices. Si vous quittez l’épreuve, le chronomètre s’arrête, et vous la reprendrez plus tard. La correction s’affiche à la fin.</p>
            ${renderButton('Commencer l’épreuve', 'start')}
            ${renderButton('Retour', 'goBack', 'alt')}`;
    }

    /**
     * Coche ou décoche un chapitre.
     *
     * @param {HTMLElement} button Chapitre touché.
     * @return {void}
     */
    toggleChapter(button) {
        const { value } = button.dataset;
        toggleMockChapter(value);
        this.find(`[data-value="${value}"]`).focus();
    }

    /**
     * Compose l'épreuve et la démarre.
     *
     * @return {void}
     */
    start() {
        startInstead(WORK_KINDS.EXAM, () => startMockExam(getMockChapters()));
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

defineComponent('m-mock-exam-intro-screen', MockExamIntroScreen);
