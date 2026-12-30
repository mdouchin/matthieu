/**
 * @file Garde l'application sur l'appareil, pour l'ouvrir sans réseau. Fichier à part, copié tel
 *     quel dans dist/ : le navigateur le lance en dehors de la page.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

const CACHE_NAME = 'matthieu';

/** Tout ce qu'il faut pour ouvrir l'application, dès la première visite. */
const FILES = ['./', 'manifest.json', 'icone-180.png', 'icone-192.png', 'icone-512.png'];

/** Attente avant de se passer du réseau, en millisecondes. */
const NETWORK_TIMEOUT = 3000;

/**
 * Cherche un fichier sur le réseau et en garde la dernière version.
 *
 * @param {Request} request Demande de la page.
 * @return {Promise<Response>} Réponse.
 */
async function fetchAndStore(request) {
    const response = await fetch(request);
    if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
    }
    return response;
}

/**
 * Attend, puis renonce au réseau.
 *
 * @return {Promise<never>} Échoue après le délai.
 */
function waitForTimeout() {
    return new Promise((resolve, reject) => {
        setTimeout(() => reject(new Error('réseau trop lent')), NETWORK_TIMEOUT);
    });
}

/**
 * Répond à la page : la version en ligne d'abord, pour rester à jour, sinon la copie gardée.
 *
 * @param {Request} request Demande de la page.
 * @return {Promise<Response>} Réponse.
 */
async function answer(request) {
    const online = fetchAndStore(request);
    try {
        return await Promise.race([online, waitForTimeout()]);
    } catch {
        const copy = await caches.match(request, { ignoreSearch: true });
        return copy || online;
    }
}

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES)));
    self.skipWaiting();
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method === 'GET' && request.url.startsWith(self.registration.scope)) {
        event.respondWith(answer(request));
    }
});
