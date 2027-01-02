/**
 * @file Rangée de boutons, dont un seul est choisi.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { joinHtml } from '../core/text.js';

/**
 * Affiche la rangée.
 *
 * @param {Object} segments Rangée.
 * @param {string} segments.name Nom de ce que l'on choisit.
 * @param {string} segments.action Méthode du composant à appeler.
 * @param {{value: (string|number), html: string}[]} segments.choices Choix. La valeur est transmise
 *     dans data-value.
 * @param {string|number} segments.selected Valeur choisie.
 * @return {string} HTML.
 */
export function renderSegments({ name, action, choices, selected }) {
    const buttons = joinHtml(
        choices,
        ({ value, html }) =>
            `<button data-action="${action}" data-value="${value}" aria-pressed="${value === selected}">${html}</button>`,
    );
    return `<fieldset><legend>${name}</legend><div class="seg">${buttons}</div></fieldset>`;
}
