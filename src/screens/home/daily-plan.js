/**
 * @file Programme de la séance du jour.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { NEUTRAL_FAMILY, renderFamilyIcon } from '../../content/families.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { store } from '../../core/state.js';
import { joinHtml, pluralize } from '../../core/text.js';
import { STEP_MODES } from '../../learning/daily-composer.js';
import { getRemainingMinutes, startDailySession } from '../../learning/daily-session.js';
import { startFreeSeries } from '../../learning/free-series.js';
import { getStreak } from '../../learning/journal.js';
import { LESSON_STEPS, STEP_TEXTS } from '../../learning/path.js';

/** Couleur de chaque étape de leçon. */
const STEP_FAMILIES = {
    [LESSON_STEPS.READ]: 'cours',
    [LESSON_STEPS.FORMULAS]: 'cours',
    [LESSON_STEPS.APPLY]: 'calculer',
    [LESSON_STEPS.TRAIN]: 'calculer',
    [LESSON_STEPS.SOLVE]: 'chercher',
};

/** Programme de la séance du jour. */
class DailyPlan extends Component {
    /**
     * Affiche le programme, une ligne pour les révisions et par étape de leçon.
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
     * Regroupe les étapes qui se suivent : révisions, ou même étape d'une même leçon.
     *
     * @return {Array<{stepKey: string, sheetId: string, count: number}>} Groupes, dans l'ordre.
     */
    groupSteps() {
        const groups = [];
        const steps = store.get('daily').steps.filter(({ mode }) => mode !== STEP_MODES.RETRY);
        for (const { stepKey = '', sheetId = '' } of steps) {
            const last = groups[groups.length - 1];
            if (last && last.stepKey === stepKey && (!stepKey || last.sheetId === sheetId)) {
                last.count++;
            } else {
                groups.push({ stepKey, sheetId, count: 1 });
            }
        }
        return groups;
    }

    /**
     * Affiche toutes les lignes du programme.
     *
     * @return {string} HTML.
     */
    renderRows() {
        const { waitingReviews } = store.get('daily');
        const waiting = `${waitingReviews} ${pluralize(waitingReviews, 'autre')} en attente`;
        const hasReviews = store.get('daily').steps[0].mode === STEP_MODES.REVIEW;
        return joinHtml(this.groupSteps(), ({ stepKey, sheetId, count }, index) => {
            const isReview = !stepKey && hasReviews && index === 0;
            const other = isReview ? pluralize(count, 'révision') : 'Pour entretenir';
            const label = stepKey ? STEP_TEXTS[stepKey].name : other;
            const reviewNote = waitingReviews > 0 ? waiting : '';
            const note = stepKey ? getSheet(sheetId).title : reviewNote;
            const family = STEP_FAMILIES[stepKey] || NEUTRAL_FAMILY;
            return `
                <div class="f-${family}">
                    <b>${count}</b>
                    <span>${label}${note ? `<br><small>${note}</small>` : ''}</span>
                    ${renderFamilyIcon(family)}
                </div>`;
        });
    }

    /**
     * Dit où en est la séance, ou comment elle se déroule.
     *
     * @return {string} HTML.
     */
    describeProgress() {
        const { steps, position } = store.get('daily');
        if (position > 0) {
            return `Vous en êtes à la question ${position + 1} sur ${steps.length}.`;
        }
        return 'Ce que vous réussissez valide les étapes de votre parcours. Une question ratée revient un peu plus loin.';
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
