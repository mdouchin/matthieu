/**
 * @file Fournit à Node le module « matthieu:content », comme esbuild le fait pour la page.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { CONTENT_MODULE_NAME, writeContentModule } from '../../build/content-module.js';

/**
 * Reconnaît le nom du module de contenu.
 *
 * @param {string} name Nom importé.
 * @param {Object} context Contexte donné par Node.
 * @param {function} nextResolve Recherche habituelle.
 * @return {Object|Promise<Object>} Adresse du module.
 */
export function resolve(name, context, nextResolve) {
    return name === CONTENT_MODULE_NAME
        ? { url: CONTENT_MODULE_NAME, shortCircuit: true }
        : nextResolve(name, context);
}

/**
 * Fabrique le module de contenu à partir de data/.
 *
 * @param {string} url Adresse du module.
 * @param {Object} context Contexte donné par Node.
 * @param {function} nextLoad Lecture habituelle.
 * @return {Object|Promise<Object>} Code du module.
 */
export function load(url, context, nextLoad) {
    return url === CONTENT_MODULE_NAME
        ? { format: 'module', source: writeContentModule(), shortCircuit: true }
        : nextLoad(url, context);
}
