/**
 * @file Barre d'un chapitre : un segment par leçon, et la leçon en cours mise en avant.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';
import { getLessonStatus } from '../learning/path.js';

/**
 * Affiche la barre. Elle double un texte : un lecteur d'écran l'ignore.
 *
 * @param {import('../content/sheets.js').Sheet[]} sheets Leçons du chapitre.
 * @param {string} [currentId] Leçon en cours.
 * @return {string} HTML.
 */
export function renderChapterBar(sheets, currentId = '') {
    const segments = joinHtml(
        sheets,
        ({ id }) => `<i class="st-${getLessonStatus(id)} ${id === currentId ? 'here' : ''}"></i>`,
    );
    return `<span class="pbar" aria-hidden="true">${segments}</span>`;
}
