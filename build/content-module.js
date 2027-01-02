/**
 * @file Contenu fourni à l’application.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import fs from 'node:fs';
import { readLibrary } from './library.js';
import { getPath, readText } from './paths.js';

/** Nom sous lequel l'application importe le contenu. */
export const CONTENT_MODULE_NAME = 'matthieu:content';

/** Ce que contient chaque liste de la page. La source est dans data/ (voir data/README.md). */
const DESCRIPTIONS = {
    exercises: 'Questions, démonstrations et problèmes, avec leurs nombres variables',
    formulas: 'Formules à connaître par cœur',
    checks: 'Questions des bilans de départ',
    automatisms: 'Questions d’automatismes',
    automatismSkills: 'Savoir-faire des automatismes, avec leur méthode',
    sheets: 'Fiches de cours',
    basics: 'Aide-mémoire : ce qu’il faut savoir avant la première',
};

/**
 * Écrit une liste avec un élément par ligne, pour que la page construite reste lisible.
 *
 * @param {Array} list Liste.
 * @return {string} Code JavaScript.
 */
function writeList(list) {
    return `[\n${list.map((element) => JSON.stringify(element)).join(',\n')}\n]`;
}

/**
 * Lit une image de assets/ pour l'écrire dans la page : l'appli tient dans un seul fichier.
 *
 * @param {string} fileName Nom du fichier.
 * @return {string} Adresse « data: ».
 */
function readImage(fileName) {
    const data = fs.readFileSync(getPath('assets', fileName), 'base64');
    return `data:image/${fileName.split('.').pop()};base64,${data}`;
}

/**
 * Écrit le module qui donne le contenu à l'application.
 *
 * @return {string} Code JavaScript.
 */
export function writeContentModule() {
    const lists = Object.entries(readLibrary()).map(
        ([name, list]) => `/* ${DESCRIPTIONS[name]} */\n${name}: ${writeList(list)}`,
    );
    return `
        export const APP = ${readText('app.json')};
        export const LOGO = ${JSON.stringify(readText('assets', 'logo.svg'))};
        export const WRITING_DEMO = ${JSON.stringify(readImage('ecrire-une-reponse.webp'))};
        export const DATA = {\n${lists.join(',\n')}\n};`;
}

/** Extension d'esbuild : fournit le module « matthieu:content », fabriqué à partir de data/. */
export const contentPlugin = {
    name: 'contenu',
    /**
     * Branche le module dans esbuild.
     *
     * @param {import('esbuild').PluginBuild} build Construction en cours.
     * @return {void}
     */
    setup(build) {
        build.onResolve({ filter: new RegExp(`^${CONTENT_MODULE_NAME}$`) }, () => ({
            path: CONTENT_MODULE_NAME,
            namespace: 'contenu',
        }));
        build.onLoad({ filter: /.*/, namespace: 'contenu' }, () => ({
            contents: writeContentModule(),
            loader: 'js',
        }));
    },
};
