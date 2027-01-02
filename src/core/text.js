/**
 * @file Mise en forme et recherche de textes.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/**
 * Écrit les nombres d'un programme comme Python : 0,5 devient 0.5.
 *
 * @param {string} code Programme, où une virgule suivie d'un espace sépare deux valeurs.
 * @return {string} Programme.
 */
export function writePythonNumbers(code) {
    return code.replace(/(\d),(\d)/g, '$1.$2');
}

/**
 * Protège un texte avant de l'insérer dans du HTML.
 *
 * @param {string} text Texte saisi ou venu de l'extérieur.
 * @return {string} Texte sans caractère actif.
 */
export function escapeHtml(text) {
    return text.replace(/[&<>"]/g, (character) => HTML_ENTITIES[character]);
}

/**
 * Transforme une liste en un seul morceau de HTML.
 *
 * @param {Array} list Éléments à afficher.
 * @param {function(*, number): string} toHtml HTML d'un élément.
 * @return {string} HTML de toute la liste.
 */
export function joinHtml(list, toHtml) {
    return list.map(toHtml).join('');
}

/**
 * Retire les accents et la casse d'un texte, pour une recherche tolérante.
 *
 * @param {string} text Texte.
 * @return {string} Texte simplifié.
 */
export function removeAccents(text) {
    return text
        .toLowerCase()
        .replace(/œ/g, 'oe')
        .replace(/’/g, "'")
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

/**
 * Accorde un nom avec un nombre.
 *
 * @param {number} count Nombre d'éléments.
 * @param {string} singular Forme au singulier.
 * @param {string} [plural] Forme au pluriel, par défaut le singulier suivi d'un s.
 * @return {string} La forme qui convient.
 */
export function pluralize(count, singular, plural = `${singular}s`) {
    return count > 1 ? plural : singular;
}

/**
 * Exprime un rapport en pourcentage.
 *
 * @param {number} part Partie.
 * @param {number} total Total.
 * @return {string} Pourcentage arrondi, ou un tiret si le total est nul.
 */
export function formatPercent(part, total) {
    return total ? `${Math.round((part / total) * 100)}\u00a0%` : '–';
}
