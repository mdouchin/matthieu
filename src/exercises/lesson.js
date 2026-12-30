/**
 * @file Présentation d’une fiche de cours dans la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../components/markup.js';
import { renderFamilyIcon } from '../content/families.js';
import { Component, defineComponent } from '../core/component.js';
import { store } from '../core/state.js';
import { finishLesson } from '../learning/daily-session.js';

/** Présentation d'une fiche de cours dans la séance du jour. */
export class LessonPresentation extends Component {
    /**
     * Affiche la fiche.
     *
     * @return {string} HTML.
     */
    render() {
        const { sheet } = store.get('series').exercise;
        return `
            ${renderHeading(`${renderFamilyIcon('cours')}Le cours, avant les exercices`)}
            <m-sheet-body sheet="${sheet}"></m-sheet-body>
            ${renderButton('C’est lu, je m’entraîne', 'finish')}`;
    }

    /**
     * Passe aux exercices de la fiche.
     *
     * @return {void}
     */
    finish() {
        finishLesson();
    }
}

defineComponent('m-exercise-lesson', LessonPresentation);
