/**
 * @file Choix entre le clavier de l’application et celui du téléphone.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { hasTouchScreen } from './device.js';
import { store } from './state.js';

/**
 * Dit si les champs s'écrivent avec le clavier de l'application.
 *
 * @return {boolean} Faux sur un ordinateur, si l'on préfère le clavier du téléphone, ou le temps
 *     d'écrire une phrase.
 */
export function usesAppKeyboard() {
    return hasTouchScreen() && !store.get('usesPhoneKeyboard') && !store.get('isWritingText');
}

/**
 * Donne l'attribut d'un champ qui empêche le téléphone d'ouvrir son clavier.
 *
 * @return {string} Attribut HTML, vide si ce clavier doit s'ouvrir.
 */
export function getInputMode() {
    return usesAppKeyboard() ? 'inputmode="none"' : '';
}

/**
 * Met la page en accord avec le clavier choisi : les touches sous les champs feraient double
 * emploi avec le clavier de l'application.
 *
 * @return {void}
 */
export function followKeyboardChoice() {
    /**
     * Marque la page selon le clavier choisi.
     *
     * @return {void}
     */
    const update = () => {
        const { classList } = document.documentElement;
        classList.toggle('app-keyboard', usesAppKeyboard());
        classList.toggle('phone-keyboard', hasTouchScreen() && !usesAppKeyboard());
    };
    store.subscribe(['usesPhoneKeyboard', 'isWritingText'], update);
    update();
}
