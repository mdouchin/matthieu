/**
 * @file Programme de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { getExercise, getExerciseId } from '../../content/exercises.js';
import { renderFamilyIcon } from '../../content/families.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_NAMES } from '../../core/constants.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { STEP_MODES } from '../../learning/daily-composer.js';
import { getRemainingMinutes, startDailySession } from '../../learning/daily-session.js';
import { getDailySettings } from '../../learning/daily-settings.js';
import { startFreeSeries } from '../../learning/free-series.js';
import { getStreak } from '../../learning/journal.js';

/** Programme de la séance du jour. */
class DailyPlan extends Component {
    /**
     * Affiche le programme, une ligne par sorte d'exercice.
     *
     * @return {string} HTML.
     */
    render() {
        const { position } = store.get('daily');
        const isStarted = position > 0;
        const streak = getStreak();
        return `
            ${streak ? `<p class="kind">${streak} ${pluralize(streak, 'jour')} de suite</p>` : ''}
            <div class="plan">${this.renderRows()}</div>
            <p class="small mut">${this.describeProgress()}</p>
            ${renderButton(`${isStarted ? 'Reprendre' : 'Commencer'} · environ ${getRemainingMinutes()} min`, 'start')}
            ${renderButton('Série libre', 'startFree', 'alt')}
            ${isStarted ? '' : '<m-daily-settings></m-daily-settings>'}`;
    }

    /**
     * Compte les étapes d'une sorte.
     *
     * @param {string} mode Sorte d'étape.
     * @return {number} Nombre d'étapes.
     */
    countSteps(mode) {
        return store.get('daily').steps.filter((step) => step.mode === mode).length;
    }

    /**
     * Donne le titre de l'exercice long d'une sorte d'étape.
     *
     * @param {string} mode Sorte d'étape.
     * @return {string} Titre, vide s'il n'y a pas d'étape de cette sorte.
     */
    getStepTitle(mode) {
        const step = store.get('daily').steps.find((candidate) => candidate.mode === mode);
        return step ? getExercise(getExerciseId(step.exerciseId)).title : '';
    }

    /**
     * Affiche toutes les lignes du programme.
     *
     * @return {string} HTML.
     */
    renderRows() {
        const { sheetId, waitingReviews } = store.get('daily');
        const [reviews, lessons, practice, curves, reasoning, proofs, problems] = [
            STEP_MODES.REVIEW,
            STEP_MODES.SHEET,
            STEP_MODES.PRACTICE,
            STEP_MODES.CURVE,
            STEP_MODES.REASONING,
            STEP_MODES.PROOF,
            STEP_MODES.PROBLEM,
        ].map((mode) => this.countSteps(mode));
        const waiting = `${waitingReviews} ${pluralize(waitingReviews, 'autre')} en attente`;
        const { title } = getSheet(sheetId);
        const rows = [
            {
                family: 'neutre',
                count: reviews,
                label: pluralize(reviews, 'révision'),
                note: waitingReviews > 0 ? waiting : '',
            },
            { family: 'cours', count: lessons, label: 'fiche de cours', note: title },
            {
                family: 'calculer',
                count: practice,
                label: pluralize(practice, 'exercice'),
                note: lessons ? 'Pour appliquer le cours' : title,
            },
            {
                family: 'lire',
                count: curves,
                label: pluralize(curves, 'courbe à lire', 'courbes à lire'),
            },
            {
                family: 'raisonner',
                count: reasoning,
                label: pluralize(reasoning, 'vrai ou faux', 'vrai ou faux'),
            },
            {
                family: 'raisonner',
                count: proofs,
                label: 'démonstration',
                note: this.getStepTitle(STEP_MODES.PROOF),
            },
            {
                family: 'chercher',
                count: problems,
                label: 'problème guidé',
                note: this.getStepTitle(STEP_MODES.PROBLEM),
            },
        ];
        return joinHtml(
            rows.filter((row) => row.count > 0),
            ({ family, count, label, note }) => `
                <div class="f-${family}">
                    <b>${count}</b>
                    <span>${label}${note ? `<br><small>${note}</small>` : ''}</span>
                    ${renderFamilyIcon(family)}
                </div>`,
        );
    }

    /**
     * Dit où en est la séance, ou comment elle se déroule.
     *
     * @return {string} HTML.
     */
    describeProgress() {
        const { steps, position, level } = store.get('daily');
        if (position > 0) {
            return `Vous en êtes à l’étape ${position + 1} sur ${steps.length}.`;
        }
        const sentences = ['Une question ratée revient un peu plus loin, avec d’autres nombres.'];
        if (!getDailySettings().level && !store.get('tests').length) {
            sentences.push(
                `Niveau « ${LEVEL_NAMES[level]} » : passez le test général pour partir de votre vrai niveau.`,
            );
        }
        return sentences.join(' ');
    }

    /**
     * Démarre ou reprend la séance.
     *
     * @return {void}
     */
    start() {
        startDailySession();
    }

    /**
     * Démarre une série libre.
     *
     * @return {void}
     */
    startFree() {
        startFreeSeries();
    }
}

defineComponent('m-daily-plan', DailyPlan);
