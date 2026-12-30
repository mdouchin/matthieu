/**
 * @file Tirages au hasard.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/** Nombre de graines possibles : elles restent courtes dans les données enregistrées. */
const SEED_COUNT = 1e6;

/**
 * Crée un tirage au sort qui donne toujours la même suite pour une même graine
 * (algorithme mulberry32).
 *
 * @param {number} seed Graine, un entier.
 * @return {function(): number} Fonction qui donne un nombre entre 0 inclus et 1 exclu.
 */
export function createRandom(seed) {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let mixed = Math.imul(state ^ (state >>> 15), state | 1);
        mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
        return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
    };
}

/**
 * Tire une graine.
 *
 * @return {number} Graine pour createRandom().
 */
export function pickSeed() {
    return randomInt(SEED_COUNT);
}

/**
 * Tire un entier au hasard.
 *
 * @param {number} max Borne supérieure, exclue.
 * @return {number} Un entier entre 0 et max - 1.
 */
export function randomInt(max) {
    return Math.floor(Math.random() * max);
}

/**
 * Tire à pile ou face.
 *
 * @return {boolean} Vrai une fois sur deux.
 */
export function flipCoin() {
    return Math.random() < 0.5;
}

/**
 * Choisit un élément au hasard.
 *
 * @param {Array} list Liste non vide.
 * @return {*} Un élément de la liste.
 */
export function pickRandom(list) {
    return list[randomInt(list.length)];
}

/**
 * Mélange une liste (algorithme de Fisher-Yates).
 *
 * @param {Array} list Liste d'origine, laissée intacte.
 * @param {function(): number} [random] Tirage au sort, par défaut Math.random.
 * @return {Array} Une copie mélangée.
 */
export function shuffle(list, random = Math.random) {
    const copy = list.slice();
    for (let last = copy.length - 1; last > 0; last--) {
        const other = Math.floor(random() * (last + 1));
        [copy[last], copy[other]] = [copy[other], copy[last]];
    }
    return copy;
}

/**
 * Choisit un élément au hasard, les plus « lourds » sortant plus souvent.
 *
 * @param {Array} list Liste non vide.
 * @param {function(*): number} getWeight Poids d'un élément.
 * @return {*} Un élément de la liste.
 */
export function pickWeighted(list, getWeight) {
    const total = list.reduce((sum, element) => sum + getWeight(element), 0);
    let remaining = Math.random() * total;
    for (const element of list) {
        remaining -= getWeight(element);
        if (remaining <= 0) {
            return element;
        }
    }
    return list[list.length - 1];
}
