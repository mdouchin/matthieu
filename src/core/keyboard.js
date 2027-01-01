/**
 * @file Raccourcis clavier.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/** Éléments que le navigateur active lui-même avec Entrée. */
const NATIVE_ENTER_TAGS = ['BUTTON', 'TEXTAREA', 'SUMMARY'];

/**
 * Clique sur le bouton pour continuer, sinon sur le premier bouton principal visible.
 *
 * @param {KeyboardEvent} event Touche Entrée.
 * @return {void}
 */
function pressMainButton(event) {
    if (event.repeat) {
        event.preventDefault();
        return;
    }
    if (NATIVE_ENTER_TAGS.includes(event.target.tagName)) {
        return;
    }
    const buttons = document.querySelectorAll('.card .next');
    const visibleButtons = [...buttons].filter((button) => button.getClientRects().length > 0);
    const visibleButton =
        visibleButtons.find((button) => button.matches('.float')) || visibleButtons[0];
    if (visibleButton) {
        event.preventDefault();
        visibleButton.click();
    }
}

/**
 * Choisit une réponse par son numéro.
 *
 * @param {KeyboardEvent} event Touche de 1 à 9.
 * @return {void}
 */
function chooseOption(event) {
    if (['INPUT', 'TEXTAREA'].includes(event.target.tagName)) {
        return;
    }
    const option = document.querySelectorAll('.card .opt')[Number(event.key) - 1];
    if (option) {
        option.click();
    }
}

/**
 * Active les raccourcis : Entrée pour valider ou continuer, 1 à 9 pour choisir une réponse.
 *
 * @return {void}
 */
export function enableKeyboardShortcuts() {
    document.addEventListener('keydown', (event) => {
        const isAsking = document.querySelector('[role=alertdialog]') !== null;
        if (isAsking || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) {
            return;
        }
        if (event.key === 'Enter') {
            pressMainButton(event);
        } else if (/^[1-9]$/.test(event.key)) {
            chooseOption(event);
        }
    });
}
