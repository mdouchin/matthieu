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
import { canClaim, canClaimAll, claimAll, claimFormula } from '../learning/mastery.js';
import { QuestionExercise } from './question.js';

/** Ce que demande chaque forme d'une formule. */
const FORM_NAMES = {
    [FORMULA_FORMS.RECOGNISE]: 'Reconnaître',
    [FORMULA_FORMS.FILL]: 'Compléter',
    [FORMULA_FORMS.WRITE]: 'Écrire de mémoire',
    [FORMULA_FORMS.SPOT]: 'Trouver l’erreur',
    [FORMULA_FORMS.SITUATION]: 'En situation',
};

/**
 * Affiche un bouton « je connais ».
 *
 * @param {string} label Texte.
 * @param {string} action Méthode du composant à appeler.
 * @return {string} HTML.
 */
function renderClaim(label, action) {
    return `<button class="fc" data-action="${action}">✓ ${label}</button>`;
}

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

    /**
     * Propose d'écrire tout de suite ce que l'on connaît déjà.
     *
     * @return {string} HTML, vide si l'on écrit déjà la formule.
     */
    renderLinks() {
        const claim = canClaim() ? renderClaim('Je la connais', 'claimOne') : '';
        const claimEach = canClaimAll()
            ? renderClaim('Je connais toute la leçon', 'claimEach')
            : '';
        return claim ? `<div class="claims" data-before-answer>${claim}${claimEach}</div>` : '';
    }

    /**
     * Passe à l'écriture de la formule.
     *
     * @return {void}
     */
    claimOne() {
        claimFormula();
    }

    /**
     * Passe à l'écriture de toutes les formules de la leçon.
     *
     * @return {void}
     */
    claimEach() {
        claimAll();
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
