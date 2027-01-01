/**
 * @file Étoiles d'un exercice : une, deux ou trois selon sa difficulté.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { LEVEL_STARS, LEVELS } from '../core/constants.js';

/**
 * Affiche les étoiles d'un niveau.
 *
 * @param {string} level Niveau.
 * @return {string} HTML.
 */
export function renderStars(level) {
    const rank = LEVELS.indexOf(level) + 1;
    return `<span class="stars" role="img" aria-label="niveau ${rank} sur ${LEVELS.length}">${LEVEL_STARS[level]}</span>`;
}
