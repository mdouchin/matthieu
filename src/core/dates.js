/**
 * @file Écriture des dates et des durées.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/**
 * Donne la clé d'un jour, dans le fuseau de l'utilisateur.
 *
 * @param {Date} [date] Jour voulu, par défaut aujourd'hui.
 * @return {string} Date au format AAAA-MM-JJ.
 */
export function getDayKey(date = new Date()) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Écrit une date en toutes lettres.
 *
 * @param {number|string} date Horodatage ou date lisible par JavaScript.
 * @return {string} Par exemple « 28 décembre 2026 ».
 */
export function formatLongDate(date) {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(date).toLocaleDateString('fr-FR', options);
}

/**
 * Écrit une date en chiffres.
 *
 * @param {number} date Horodatage.
 * @return {string} Par exemple « 28/12/26 ».
 */
export function formatShortDate(date) {
    const options = { day: '2-digit', month: '2-digit', year: '2-digit' };
    return new Date(date).toLocaleDateString('fr-FR', options);
}

/**
 * Écrit une durée en minutes et secondes.
 *
 * @param {number} seconds Durée en secondes.
 * @return {string} Par exemple « 1:05 ».
 */
export function formatDuration(seconds) {
    const pad = (value) => String(Math.floor(value)).padStart(2, '0');
    const [hours, minutes] = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60];
    return hours
        ? `${hours}:${pad(minutes)}:${pad(seconds % 60)}`
        : `${minutes}:${pad(seconds % 60)}`;
}
