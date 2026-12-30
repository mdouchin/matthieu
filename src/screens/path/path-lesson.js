/**
 * @file Une leçon du parcours : son avancement, et ses étapes quand elle est dépliée.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderLessonDots } from '../../components/lesson-dots.js';
import { renderButton } from '../../components/markup.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { joinHtml } from '../../core/text.js';
import { startSkipTest, startStep } from '../../learning/path-series.js';
import {
    countSuccesses,
    getLessonStatus,
    getLessonSteps,
    getStepStatus,
    LESSON_STEPS,
    listPendingSteps,
    listSkippedSteps,
    STATUS,
    STATUS_NAMES,
    STEP_TEXTS,
} from '../../learning/path.js';

/** Leçon à déplier : <m-path-lesson sheet="taux" open></m-path-lesson>. */
class PathLesson extends Component {
    state = { isOpen: this.hasAttribute('open'), askedKey: '' };

    /**
     * Affiche le titre et l'avancement, puis les étapes si la leçon est dépliée.
     *
     * @return {string} HTML.
     */
    render() {
        const sheetId = this.getAttribute('sheet');
        const { isOpen } = this.state;
        return `
            <button class="plesson" data-action="toggle" aria-expanded="${isOpen}">
                <span><b>${getSheet(sheetId).title}</b><small>${STATUS_NAMES[getLessonStatus(sheetId)]}</small></span>
                ${renderLessonDots(sheetId)}
            </button>
            ${isOpen ? `<div class="psteps">${this.renderSteps(sheetId)}</div>` : ''}`;
    }

    /**
     * Affiche les étapes. Celle à faire maintenant est mise en avant.
     *
     * @param {string} sheetId Fiche.
     * @return {string} HTML.
     */
    renderSteps(sheetId) {
        const [current] = listPendingSteps(sheetId);
        return joinHtml(getLessonSteps(sheetId), (step, index) => {
            const status = getStepStatus(sheetId, step);
            const { name } = STEP_TEXTS[step.key];
            const isCurrent = step === current;
            return `
                <button class="pstep ${isCurrent ? 'now' : ''}" data-action="openStep" data-step="${step.key}">
                    <i class="pmark st-${status}">${this.renderMark(status, index + 1)}</i>
                    <span><b>${name}</b><small>${this.describeStep(sheetId, step, status)}</small></span>
                    <span class="pcount">${status === STATUS.DONE ? '' : this.renderCount(sheetId, step, isCurrent)}</span>
                </button>
                ${this.state.askedKey === step.key ? this.renderSkipPanel(sheetId, step.key) : ''}`;
        });
    }

    /**
     * Choisit le signe d'une étape.
     *
     * @param {string} status État.
     * @param {number} rank Rang de l'étape.
     * @return {string} Coche, point d'exclamation ou numéro.
     */
    renderMark(status, rank) {
        return { [STATUS.DONE]: '✓', [STATUS.FRAGILE]: '!' }[status] || rank;
    }

    /**
     * Dit ce que l'on fait dans une étape, ou ce qu'il y manque.
     *
     * @param {string} sheetId Fiche.
     * @param {import('../../learning/path.js').LessonStep} step Étape.
     * @param {string} status État.
     * @return {string} Texte.
     */
    describeStep(sheetId, step, status) {
        const [skipped] = listSkippedSteps(sheetId, step.key);
        if (status === STATUS.FRAGILE) {
            return 'Des erreurs récentes : à consolider';
        }
        if (status !== STATUS.DONE && skipped) {
            return `Après «\u00a0${STEP_TEXTS[skipped.key].name}\u00a0»`;
        }
        return STEP_TEXTS[step.key].task;
    }

    /**
     * Affiche les réussites d'une étape, et l'invitation à continuer celle du moment.
     *
     * @param {string} sheetId Fiche.
     * @param {import('../../learning/path.js').LessonStep} step Étape.
     * @param {boolean} isCurrent Vrai pour l'étape à faire maintenant.
     * @return {string} HTML.
     */
    renderCount(sheetId, step, isCurrent) {
        const count = countSuccesses(sheetId, step);
        const score = step.key === LESSON_STEPS.READ ? '' : `${count}/${step.goal}`;
        const label = count ? 'Continuer' : 'Commencer';
        return isCurrent ? `${score} <b>${label}</b>` : score;
    }

    /**
     * Propose de faire d'abord ce qui manque, ou de prouver qu'on le sait déjà.
     *
     * @param {string} sheetId Fiche.
     * @param {string} key Étape demandée.
     * @return {string} HTML.
     */
    renderSkipPanel(sheetId, key) {
        const names = listSkippedSteps(sheetId, key).map((step) => STEP_TEXTS[step.key].name);
        const list = names.map((name) => `«\u00a0${name}\u00a0»`).join(' et ');
        return `
            <div class="note pskip" role="status">
                <p>Avant «\u00a0${STEP_TEXTS[key].name}\u00a0», il reste ${list}. Vous le savez déjà ? Un mini-test sans faute le prouve.</p>
                ${renderButton(`Commencer par «\u00a0${names[0]}\u00a0»`, 'startMissing')}
                ${renderButton('Passer le mini-test', 'startSkip', 'alt')}
            </div>`;
    }

    /**
     * Déplie ou replie la leçon.
     *
     * @return {void}
     */
    toggle() {
        this.setState({ isOpen: !this.state.isOpen, askedKey: '' });
        this.find('.plesson').focus({ preventScroll: true });
    }

    /**
     * Ouvre une étape, ou montre ce qui manque avant elle.
     *
     * @param {HTMLElement} button Étape touchée.
     * @return {void}
     */
    openStep(button) {
        const { step: key } = button.dataset;
        const sheetId = this.getAttribute('sheet');
        const isPending = listPendingSteps(sheetId).some((step) => step.key === key);
        if (isPending && listSkippedSteps(sheetId, key).length) {
            this.setState({ askedKey: key });
            this.find('.pskip .next').focus();
            return;
        }
        startStep(sheetId, key);
    }

    /**
     * Commence la première étape qui manque.
     *
     * @return {void}
     */
    startMissing() {
        const sheetId = this.getAttribute('sheet');
        startStep(sheetId, listSkippedSteps(sheetId, this.state.askedKey)[0].key);
    }

    /**
     * Démarre le mini-test.
     *
     * @return {void}
     */
    startSkip() {
        startSkipTest(this.getAttribute('sheet'), this.state.askedKey);
    }
}

defineComponent('m-path-lesson', PathLesson);
