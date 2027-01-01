/**
 * @file Tests de la structure du code : documentation à sa place, dépendances dans un seul sens.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

/** Dossiers de src/, chacun ne pouvant dépendre que des précédents. */
const LAYERS = ['core', 'math', 'content', 'learning', 'components', 'exercises', 'screens'];

/** Deux commentaires de documentation à la suite : le premier a perdu ce qu'il décrit. */
const ORPHAN_PATTERN = /\/\*\*(?:(?!\*\/)[^])*\*\/\s*(?=\/\*\*)/g;

const IMPORT_PATTERN = /from '(\.[^']+)'/g;

/**
 * Liste les fichiers JavaScript d'un dossier, sous-dossiers compris.
 *
 * @param {string} folder Dossier.
 * @return {string[]} Chemins.
 */
function listScripts(folder) {
    return fs
        .readdirSync(folder, { recursive: true })
        .filter((name) => name.endsWith('.js'))
        .map((name) => path.join(folder, name));
}

test('chaque commentaire de documentation précède ce qu’il décrit', () => {
    const orphans = ['src', 'build', 'tests'].flatMap(listScripts).flatMap((file) => {
        const comments = fs.readFileSync(file, 'utf8').match(ORPHAN_PATTERN) || [];
        return comments
            .filter((comment) => !/@file|@typedef/.test(comment))
            .map((comment) => `${file} : ${comment}`);
    });
    assert.deepEqual(orphans, []);
});

test('les dépendances vont dans un seul sens', () => {
    const mistakes = LAYERS.flatMap((layer, rank) =>
        listScripts(`src/${layer}`).flatMap((file) =>
            [...fs.readFileSync(file, 'utf8').matchAll(IMPORT_PATTERN)]
                .map(([, target]) => path.join(path.dirname(file), target))
                .filter((target) => LAYERS.indexOf(target.split(path.sep)[1]) > rank)
                .map((target) => `${file} → ${target}`),
        ),
    );
    assert.deepEqual(mistakes, []);
});
