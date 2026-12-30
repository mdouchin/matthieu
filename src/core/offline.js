/**
 * @file Ouverture sans réseau, quand l'application vient d'un site.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * Demande au navigateur de garder l'application. Sans effet si la page est un fichier ouvert
 * directement, déjà sur l'appareil, ou si elle est affichée dans une autre page.
 *
 * @return {void}
 */
export function keepOffline() {
    const isSite = location.protocol.startsWith('http') && window.self === window.top;
    if (isSite && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').catch(() => {
            // l'hébergeur ne le permet pas : l'application marche, avec le réseau
        });
    }
}
