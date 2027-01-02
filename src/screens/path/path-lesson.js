/**
 * @file Une leçon du parcours : son avancement, et ses étapes quand elle est dépliée.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { openStep, startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderButton } from '../../components/markup.js';
import { renderStars } from '../../components/stars.js';
import { getSheet } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVELS } from '../../core/constants.js';
import { joinHtml } from '../../core/text.js';
import { SKIP_LENGTH, startSkipTest } from '../../learning/path-series.js';
import {
    countLevelSuccesses,
    countSuccesses,
    getLessonStatus,
    getStepStatus,
    listPendingSteps,
    listSkippedSteps,
    STATUS,
    STATUS_MARKS,
    STATUS_NAMES,
} from '../../learning/path.js';
import { getLessonSteps, LESSON_STEPS, STEP_TEXTS } from '../../learning/lesson-steps.js';

/** Leçon du chemin : <m-path-lesson sheet="taux" rank="1" current></m-path-lesson>. */
class PathLesson extends Component {
    state = { isOpen: this.hasAttribute('current'), askedKey: '' };

    /**
     * Affiche la marque, le titre et l'avancement, puis les étapes si la leçon est dépliée.
     *
     * @return {string} HTML.
     */
    render() {
        const sheetId = this.getAttribute('sheet');
        const status = getLessonStatus(sheetId);
        const { isOpen } = this.state;
        const isCurrent = this.hasAttribute('current');
        const progress = this.describeLesson(sheetId, status);
        const title = `
            <button class="plesson ${isCurrent ? 'here' : ''} is-${status}" data-action="toggle" aria-expanded="${isOpen}">
                <i class="pmark st-${status}">${STATUS_MARKS[status] || this.getAttribute('rank')}</i>
                <span><b>${getSheet(sheetId).title}</b>${progress ? `<small>${progress}</small>` : ''}</span>
            </button>`;
        return isOpen
            ? `<div class="pcard">${title}<div class="psteps">${this.renderSteps(sheetId)}</div></div>`
            : title;
    }

    /**
     * Résume l'avancement d'une leçon. Une leçon terminée ou à faire se comprend à sa marque.
     *
     * @param {string} sheetId Fiche.
     * @param {string} status État.
     * @return {string} Texte.
     */
    describeLesson(sheetId, status) {
        const steps = getLessonSteps(sheetId);
        const doneCount = steps.filter(
            (step) => getStepStatus(sheetId, step) === STATUS.DONE,
        ).length;
        if (this.hasAttribute('current')) {
            return `Vous êtes ici · ${doneCount} sur ${steps.length}`;
        }
        const texts = {
            [STATUS.STARTED]: `En cours · ${doneCount} sur ${steps.length}`,
            [STATUS.FRAGILE]: 'Fragile : à consolider',
        };
        return texts[status] || '';
    }

    /**
     * Affiche les étapes. Celle à faire maintenant est mise en avant.
     *
     * @param {string} sheetId Fiche.
     * @return {string} HTML.
     */
    renderSteps(sheetId) {
        const [current] = listPendingSteps(sheetId);
        const rows = joinHtml(getLessonSteps(sheetId), (step) => {
            const status = getStepStatus(sheetId, step);
            const { name, task } = STEP_TEXTS[step.key];
            const isCurrent = step === current;
            const count = status === STATUS.DONE ? '' : this.renderCount(sheetId, step, isCurrent);
            return `
                <button class="pstep ${isCurrent ? 'now' : ''} is-${status}" data-action="openStep" data-step="${step.key}"
                    ${isCurrent ? 'aria-current="step"' : ''} aria-label="${name}, ${STATUS_NAMES[status]}">
                    <i class="pmark tiny st-${status}">${STATUS_MARKS[status] || ''}</i>
                    <span><b>${name}</b>${isCurrent ? `<small>${task}</small>${this.renderLevels(step)}` : ''}</span>
                    <span class="pcount">${count}</span>
                </button>
                ${this.state.askedKey === step.key ? this.renderSkipPanel(sheetId, step.key) : ''}`;
        });
        return rows + (current ? this.renderSkipLink(sheetId, current) : '');
    }

    /**
     * Propose de passer l'étape du moment si on la sait déjà. Lire ne se vérifie pas, et après la
     * dernière étape il n'y a rien à atteindre.
     *
     * @param {string} sheetId Leçon.
     * @param {import('../../learning/lesson-steps.js').LessonStep} current Étape du moment.
     * @return {string} HTML.
     */
    renderSkipLink(sheetId, current) {
        const steps = getLessonSteps(sheetId);
        const next = steps[steps.indexOf(current) + 1];
        return next && current.exercises.length && !this.state.askedKey
            ? `<button class="next alt" data-action="startSkip" data-step="${next.key}">Je sais déjà : passer l’étape<small>${SKIP_LENGTH} questions au plus, sans faute</small></button>`
            : '';
    }

    /**
     * Détaille « S'exercer » : ce qui est réussi à chaque niveau.
     *
     * @param {import('../../learning/lesson-steps.js').LessonStep} step Étape.
     * @return {string} HTML, vide pour une autre étape.
     */
    renderLevels(step) {
        if (!step.quotas) {
            return '';
        }
        const counts = countLevelSuccesses(step);
        const levels = LEVELS.filter((level) => step.quotas[level] > 0);
        const items = joinHtml(
            levels,
            (level) => `<span>${renderStars(level)} ${counts[level]}/${step.quotas[level]}</span>`,
        );
        return `<small class="plevels">${items}</small>`;
    }

    /**
     * Affiche les réussites d'une étape, et l'invitation à continuer celle du moment.
     *
     * @param {string} sheetId Fiche.
     * @param {import('../../learning/lesson-steps.js').LessonStep} step Étape.
     * @param {boolean} isCurrent Vrai pour l'étape à faire maintenant.
     * @return {string} HTML.
     */
    renderCount(sheetId, step, isCurrent) {
        const count = countSuccesses(sheetId, step);
        const isDetailed = isCurrent && step.quotas; // les étoiles disent déjà ce qui est réussi
        const score = step.key === LESSON_STEPS.READ || isDetailed ? '' : `${count}/${step.goal}`;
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
                <p>Avant «\u00a0${STEP_TEXTS[key].name}\u00a0», il reste ${list}. Vous le savez déjà ? Trois questions au plus, sans faute, suffisent.</p>
                ${renderButton(`Commencer par «\u00a0${names[0]}\u00a0»`, 'startMissing')}
                ${renderButton('Je sais déjà', 'startSkip', 'alt')}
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
        openStep(sheetId, key);
    }

    /**
     * Commence la première étape qui manque.
     *
     * @return {void}
     */
    startMissing() {
        const sheetId = this.getAttribute('sheet');
        openStep(sheetId, listSkippedSteps(sheetId, this.state.askedKey)[0].key);
    }

    /**
     * Pose les questions qui permettent de passer des étapes.
     *
     * @param {HTMLElement} button Bouton touché. Sans étape, on vise celle que l'on a demandée.
     * @return {void}
     */
    startSkip(button) {
        const key = button.dataset.step || this.state.askedKey;
        startInstead(WORK_KINDS.SERIES, () => startSkipTest(this.getAttribute('sheet'), key));
    }
}

defineComponent('m-path-lesson', PathLesson);
