/**
 * @file Démonstration à remettre dans l’ordre.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { defineComponent } from '../core/component.js';
import { joinHtml } from '../core/text.js';
import { renderText } from '../math/rich-text.js';
import { ExerciseComponent } from './exercise-component.js';

/** Démonstration à remettre dans l'ordre, avec une étape en trop. */
export class ProofExercise extends ExerciseComponent {
    /**
     * Résume l'exercice dans un bilan.
     *
     * @param {import('../content/exercises.js').Exercise} exercise Exercice.
     * @return {string} HTML.
     */
    static renderSummary({ title }) {
        return `Démonstration : <b>${title}</b>`;
    }

    /**
     * Affiche l'énoncé et les étapes mélangées.
     *
     * @return {string} HTML.
     */
    render() {
        const { title, statement, extras } = this.exercise;
        const advice = extras.length > 1 ? 'Des étapes sont en trop.' : 'Une étape est en trop.';
        return `
            ${this.renderHeading(title)}
            <p class="doc">${renderText(statement)}</p>
            <p class="small">Remettez les étapes dans l’ordre. <b>${advice}</b></p>
            <m-step-list></m-step-list>`;
    }

    /**
     * Installe les étapes.
     *
     * @return {void}
     */
    afterRender() {
        const { steps, extras, orders } = this.exercise;
        this.find('m-step-list').setProps({
            steps,
            extras,
            onSubmit: (placed) => {
                const isCorrect = orders.some((order) => order.join() === placed.join());
                this.correct(isCorrect, isCorrect ? 'Correct.' : 'Pas tout à fait.');
            },
            onGiveUp: () => this.correct(false, 'Voici la démonstration.'),
        });
    }

    /**
     * Transmet la réponse, avec la démonstration rédigée.
     *
     * @param {boolean} isCorrect Vrai si l'ordre est juste.
     * @param {string} verdict Titre de la correction.
     * @return {void}
     */
    correct(isCorrect, verdict) {
        const { steps, comment } = this.exercise;
        const list = joinHtml(steps, (step) => `<li>${renderText(step)}</li>`);
        this.submitAnswer({
            isCorrect,
            verdict,
            details: `<ol class="rules">${list}</ol><div>${renderText(comment)}</div>`,
        });
    }
}

defineComponent('m-exercise-proof', ProofExercise);
