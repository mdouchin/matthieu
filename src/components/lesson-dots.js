/**
 * @file Avancement d'une leçon, en points de couleur.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { joinHtml, pluralize } from '../core/text.js';
import { getStepStatus, STATUS } from '../learning/path.js';
import { getLessonSteps } from '../learning/lesson-steps.js';

/**
 * Affiche un point par étape d'une leçon. La forme double la couleur : plein, moitié, vide.
 *
 * @param {string} sheetId Fiche.
 * @return {string} HTML.
 */
export function renderLessonDots(sheetId) {
    const statuses = getLessonSteps(sheetId).map((step) => getStepStatus(sheetId, step));
    const doneCount = statuses.filter((status) => status === STATUS.DONE).length;
    const fragileCount = statuses.filter((status) => status === STATUS.FRAGILE).length;
    const done = `${doneCount} ${pluralize(doneCount, 'étape terminée', 'étapes terminées')} sur ${statuses.length}`;
    const label = fragileCount ? `${done}, ${fragileCount} à consolider` : done;
    const dots = joinHtml(statuses, (status) => `<i class="st-${status}"></i>`);
    return `<span class="pdots" role="img" aria-label="${label}">${dots}</span>`;
}
