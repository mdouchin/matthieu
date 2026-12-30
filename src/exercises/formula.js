/**
 * @file Questions du parcours : formule à savoir par cœur, question du bilan de départ.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderHeading } from '../components/markup.js';
import { NEUTRAL_FAMILY, renderFamilyIcon } from '../content/families.js';
import { FORMULA_FORMS, isProperty } from '../content/formulas.js';
import { getSheet } from '../content/sheets.js';
import { defineComponent } from '../core/component.js';
import { QuestionExercise } from './question.js';

/** Ce que demande chaque forme d'une formule. */
const FORM_NAMES = {
    [FORMULA_FORMS.RECOGNISE]: 'Reconnaître',
    [FORMULA_FORMS.FILL]: 'Compléter',
    [FORMULA_FORMS.WRITE]: 'Écrire de mémoire',
};

/** Formule à reconnaître, à compléter ou à écrire. */
export class FormulaExercise extends QuestionExercise {
    /**
     * Affiche ce qu'il faut faire, et la leçon.
     *
     * @return {string} HTML.
     */
    renderHeading() {
        const { form, sheet } = this.exercise;
        const task = isProperty(this.exercise) ? 'À savoir' : FORM_NAMES[form];
        return renderHeading(`${renderFamilyIcon('cours')}${task} · ${getSheet(sheet).title}`);
    }
}

/** Question du bilan de départ d'un chapitre. */
export class CheckExercise extends QuestionExercise {
    /**
     * Affiche la notion vérifiée.
     *
     * @return {string} HTML.
     */
    renderHeading() {
        return renderHeading(`${renderFamilyIcon(NEUTRAL_FAMILY)}${this.exercise.about}`);
    }
}

defineComponent('m-exercise-formula', FormulaExercise);
defineComponent('m-exercise-check', CheckExercise);
