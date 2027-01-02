/**
 * @file Travaux en cours : une série, un test et un devoir au plus. Les quitter, les reprendre, les abandonner.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { getChapter } from '../content/chapters.js';
import { SERIES_KINDS } from '../core/constants.js';
import { isCurrentScreen, navigate } from '../core/router.js';
import { store } from '../core/state.js';
import { EXAM_KINDS, getExamSteps } from './exam-parts.js';
import { getRunningExam } from './exam.js';
import { LESSON_STEPS } from './lesson-steps.js';
import { PATH_MODES } from './path-diagnosis.js';
import { startStep } from './path-series.js';
import {
    discardSavedSeries,
    getSavedSeries,
    isSeriesRunning,
    resumeSavedSeries,
} from './saved-series.js';
import { clearSeries } from './series.js';
import { getTestName } from './test-results.js';
import { getRunningTest, resumeTest } from './test-series.js';

/** Sortes de travail. */
export const WORK_KINDS = { SERIES: 'series', TEST: 'test', EXAM: 'exam' };

/**
 * @typedef {Object} Work Travail en cours.
 * @property {string} kind Sorte (voir WORK_KINDS).
 * @property {string} title Ce que fait le bouton de reprise.
 * @property {string} noun Nom, avec son article.
 * @property {string} details Contenu et avancement.
 * @property {boolean} hasAnswers Vrai si l'abandonner perd des réponses.
 * @property {function(): void} resume Reprend le travail.
 * @property {function(): void} discard L'abandonne.
 */

/** Description de chaque sorte de travail ; null s'il n'y en a pas. */
const DESCRIBERS = {
    [WORK_KINDS.EXAM]: () => {
        const exam = getRunningExam();
        if (!exam) {
            return null;
        }
        const isMock = exam.kind === EXAM_KINDS.MOCK;
        const step = getExamSteps(exam)[exam.partIndex].name;
        return {
            title: isMock ? 'Reprendre l’épreuve blanche' : 'Reprendre le devoir',
            noun: isMock ? 'l’épreuve blanche' : 'le devoir',
            details: isMock ? step : `${getChapter(exam.chapter).name} · ${step}`,
            hasAnswers: exam.partIndex > 0 || Object.keys(exam.answers).length > 0,
            resume: () => navigate('exam'),
            discard: () => store.set('exam', null),
        };
    },
    [WORK_KINDS.TEST]: () => {
        const test = getRunningTest();
        return (
            test && {
                title: 'Reprendre le test',
                noun: 'le test',
                details: `${getTestName(test.level)} · ${test.results.length}\u00a0sur\u00a0${test.exerciseIds.length}`,
                hasAnswers: test.results.length > 0,
                resume: resumeTest,
                discard: () => {
                    if (store.get('series').kind === SERIES_KINDS.TEST) {
                        clearSeries();
                    }
                    store.set('runningTest', null);
                },
            }
        );
    },
    [WORK_KINDS.SERIES]: () => {
        const series = getSavedSeries();
        return (
            series && {
                title: 'Reprendre ma série',
                noun: 'la série',
                details: `${series.label} · ${series.position}\u00a0sur\u00a0${series.total}`,
                hasAnswers: series.position > 0 || series.steps.length > 0,
                resume: resumeSavedSeries,
                discard: discardSavedSeries,
            }
        );
    },
};

/**
 * Trouve un travail en cours.
 *
 * @param {string} kind Sorte (voir WORK_KINDS).
 * @return {Work|null} Travail, ou null s'il n'y en a pas de cette sorte.
 */
export function getRunningWork(kind) {
    const work = DESCRIBERS[kind]();
    return work ? { kind, ...work } : null;
}

/**
 * Trouve le travail affiché à l'écran. Les révisions du jour n'en sont pas un : elles se retrouvent
 * toujours sur l'accueil.
 *
 * @return {Work|null} Travail que l'on interrompt en changeant d'écran.
 */
function getShownWork() {
    if (isCurrentScreen('exam')) {
        return getRunningWork(WORK_KINDS.EXAM);
    }
    if (!isCurrentScreen('training')) {
        return null;
    }
    if (store.get('series').kind === SERIES_KINDS.TEST) {
        return getRunningWork(WORK_KINDS.TEST);
    }
    return isSeriesRunning() ? getRunningWork(WORK_KINDS.SERIES) : null;
}

/**
 * Change d'écran. Si un travail est en cours, demande d'abord s'il faut le garder.
 *
 * @param {function(): void} open Ouvre l'autre écran.
 * @return {void}
 */
export function leaveTo(open) {
    const work = getShownWork();
    if (!work) {
        open();
        return;
    }
    const pause = work.kind === WORK_KINDS.EXAM ? ' Le chronomètre s’arrête.' : '';
    store.set('dialog', {
        title: `Quitter ${work.noun} ?`,
        text: `${work.details}. Gardé, ce travail vous attend sur l’accueil, là où vous l’avez laissé.${pause}`,
        buttons: [
            { label: 'Garder pour plus tard', run: open },
            {
                label: 'Abandonner',
                variant: 'no',
                needsConfirmation: work.hasAnswers && work.kind !== WORK_KINDS.SERIES,
                run: () => {
                    work.discard();
                    open();
                },
            },
            { label: 'Continuer', variant: 'alt', run: () => {} },
        ],
    });
}

/**
 * Démarre un travail. S'il en existe déjà un de la même sorte, demande d'abord lequel garder.
 *
 * @param {string} kind Sorte (voir WORK_KINDS).
 * @param {function(): void} start Démarre le nouveau travail.
 * @return {void}
 */
export function startInstead(kind, start) {
    const work = getRunningWork(kind);
    if (!work || !work.hasAnswers) {
        start();
        return;
    }
    store.set('dialog', {
        title: 'Vous avez déjà commencé',
        text: `${work.details}. En commencer un autre abandonne celui-ci.`,
        buttons: [
            { label: work.title, run: work.resume },
            { label: 'Commencer l’autre', variant: 'no', run: start },
            { label: 'Annuler', variant: 'alt', run: () => {} },
        ],
    });
}

/**
 * Ouvre une étape de leçon. Si elle est déjà commencée, on la reprend là où on l'a laissée.
 *
 * @param {string} sheetId Fiche.
 * @param {string} stepKey Étape.
 * @return {void}
 */
export function openStep(sheetId, stepKey) {
    const start = () => startStep(sheetId, stepKey);
    if (stepKey === LESSON_STEPS.READ) {
        start();
        return;
    }
    const { path } = getSavedSeries() || {};
    const isSameStep =
        path &&
        path.mode === PATH_MODES.STEP &&
        path.sheetId === sheetId &&
        path.stepKey === stepKey;
    if (isSameStep) {
        resumeSavedSeries();
    } else {
        startInstead(WORK_KINDS.SERIES, start);
    }
}
