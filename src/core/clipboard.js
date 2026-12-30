/**
 * @file Copie dans le presse-papiers.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/**
 * Copie par sélection, pour les navigateurs qui refusent le presse-papiers.
 *
 * @param {string} text Texte à copier.
 * @param {HTMLTextAreaElement} [field] Champ déjà affiché qui contient ce texte.
 * @return {boolean} Vrai si la copie a réussi.
 */
function copyBySelection(text, field) {
    const source = field || document.body.appendChild(document.createElement('textarea'));
    if (!field) {
        source.value = text;
    }
    source.focus();
    source.select();
    let isCopied = false;
    try {
        isCopied = document.execCommand('copy');
    } catch {
        isCopied = false;
    }
    if (!field) {
        source.remove();
    }
    return isCopied;
}

/**
 * Copie un texte dans le presse-papiers.
 *
 * @param {string} text Texte à copier.
 * @param {HTMLTextAreaElement} [field] Champ à sélectionner si la copie directe est refusée.
 * @return {Promise<boolean>} Vrai si la copie a réussi.
 */
export async function copyText(text, field) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return copyBySelection(text, field);
    }
}
