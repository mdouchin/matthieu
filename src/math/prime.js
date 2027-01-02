/**
 * @file Signe prime de f′ et de u′. Il est écrit à part, droit et décalé : dans une police en
 *     italique, il toucherait le haut du f et ne se verrait plus.
 * @author Michaël Douchin
 * @date 2027-01-02
 * @license GPL-3.0-or-later
 */

/** Signe prime, en HTML. */
export const PRIME_HTML = '<span class="prime">′</span>';

/**
 * Affiche des lettres, en italique s'il le faut, puis leur signe prime.
 *
 * @param {string} name Lettres, avec ou sans apostrophe : « f' ».
 * @param {boolean} isItalic Vrai pour des lettres en italique.
 * @return {string} HTML.
 */
export function renderLetters(name, isItalic) {
    const letters = name.replace(/'/g, '');
    const primes = PRIME_HTML.repeat(name.length - letters.length);
    return (isItalic ? `<i>${letters}</i>` : letters) + primes;
}
