/**
 * @file Membres d’une égalité : « P(X = 2) = 0,3 » n’en a que deux.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

/** Changement de profondeur à chaque parenthèse. */
const DEPTHS = { '(': 1, ')': -1 };

/**
 * Découpe une suite d'égalités, sans couper dans une parenthèse.
 *
 * @param {string} text Par exemple « P(X = 2) = 1 - 0,7 = 0,3 ».
 * @return {string[]} Membres, dans l'ordre.
 */
export function splitMembers(text) {
    const members = [''];
    let depth = 0;
    for (const sign of text) {
        depth = Math.max(0, depth + (DEPTHS[sign] || 0));
        if (sign === '=' && depth === 0) {
            members.push('');
        } else {
            members[members.length - 1] += sign;
        }
    }
    return members.map((member) => member.trim());
}

/**
 * Donne le dernier membre d'une suite d'égalités.
 *
 * @param {string} text Ligne.
 * @return {string} Ce qui suit le dernier signe égal, ou tout le texte s'il n'y en a pas.
 */
export function getLastMember(text) {
    return splitMembers(text).pop();
}
