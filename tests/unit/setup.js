/**
 * @file Prépare Node pour les tests unitaires : contenu et peu de navigateur simulé.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { register } from 'node:module';

register('./content-hook.js', import.meta.url);

/** Navigateur sans voix : les règles demandent parfois d'arrêter le son. */
globalThis.window = globalThis;

/**
 * Changer d'écran remonte en haut de la page : sans effet ici.
 *
 * @return {void}
 */
globalThis.scrollTo = () => {};
