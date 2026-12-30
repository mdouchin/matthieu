/**
 * @file Lecture des fichiers du projet.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Dossier du projet. */
export const PROJECT_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/**
 * Donne le chemin complet d'un fichier du projet.
 *
 * @param {...string} parts Dossiers et nom du fichier.
 * @return {string} Chemin complet.
 */
export function getPath(...parts) {
    return path.join(PROJECT_DIR, ...parts);
}

/**
 * Lit un fichier de texte du projet.
 *
 * @param {...string} parts Dossiers et nom du fichier.
 * @return {string} Contenu.
 */
export function readText(...parts) {
    return fs.readFileSync(getPath(...parts), 'utf8');
}

/**
 * Lit un fichier JSON du projet.
 *
 * @param {...string} parts Dossiers et nom du fichier.
 * @return {*} Contenu.
 */
export function readJson(...parts) {
    return JSON.parse(readText(...parts));
}

/**
 * Liste les fichiers d'un dossier.
 *
 * @param {string} directory Dossier du projet.
 * @param {string} extension Fin du nom des fichiers voulus.
 * @return {string[]} Noms, par ordre alphabétique.
 */
export function listFiles(directory, extension) {
    return fs
        .readdirSync(getPath(directory))
        .filter((name) => name.endsWith(extension))
        .sort();
}
