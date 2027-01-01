/**
 * @file Ligne à toucher, avec une icône, un titre et une précision.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { NEUTRAL_FAMILY, renderFamilyIcon } from '../content/families.js';

/**
 * Affiche la ligne.
 *
 * @param {string} action Méthode du composant à appeler.
 * @param {string} title Titre.
 * @param {string} details Précision, en petit.
 * @param {string} [family] Famille, qui donne la couleur et l'icône.
 * @return {string} HTML.
 */
export function renderRow(action, title, details, family = NEUTRAL_FAMILY) {
    return `
        <button class="hrow f-${family}" data-action="${action}">
            ${renderFamilyIcon(family)}
            <span><b>${title}</b><br><small>${details}</small></span>
        </button>`;
}
