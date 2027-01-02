/**
 * @file Particularités de l’appareil.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

const { userAgent } = navigator;

/** Vrai sur un iPhone ou un iPad. */
export const IS_IOS = /iPhone|iPad|iPod/.test(userAgent);

/** Vrai sur un téléphone ou une tablette Android. */
const IS_ANDROID = /Android/.test(userAgent);

/**
 * Dit si l'on écrit avec le doigt : téléphone ou tablette, sans souris.
 *
 * @return {boolean} Faux sur un ordinateur.
 */
export function hasTouchScreen() {
    return matchMedia('(hover: none) and (pointer: coarse)').matches;
}

/**
 * Dit si l'application est affichée dans la page d'un autre site, qui peut bloquer les fichiers.
 *
 * @return {boolean} Vrai si c'est le cas.
 */
export function isEmbedded() {
    return window.self !== window.top;
}

/**
 * Dit si l'application peut être ajoutée à l'écran d'accueil du téléphone.
 *
 * @return {boolean} Faux si elle y est déjà, ou si elle est affichée dans une autre page.
 */
export function canInstallApp() {
    const isInstalled = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    return (
        (IS_IOS || IS_ANDROID) && location.protocol === 'https:' && !isEmbedded() && !isInstalled
    );
}
