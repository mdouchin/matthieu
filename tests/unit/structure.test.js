/**
 * @file Tests de la structure du code : documentation, dépendances, état et exports.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

import { ANSWER_KINDS } from '../../src/math/answer-kinds.js';
import { TYPED_KINDS } from '../../src/math/answer.js';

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

/**
 * Cherche un motif interdit dans src/.
 *
 * @param {RegExp} pattern Motif, avec l'option « g ».
 * @param {string[]} [allowed] Fichiers où il est permis.
 * @return {string[]} Endroits trouvés.
 */
function findForbidden(pattern, allowed = []) {
    return listScripts('src')
        .filter((file) => !allowed.includes(file))
        .flatMap((file) =>
            (fs.readFileSync(file, 'utf8').match(pattern) || []).map(
                (found) => `${file} : ${found.trim()}`,
            ),
        );
}

test('état : jamais modifié en douce, ni gardé dans une variable de module', () => {
    const direct = /(?:this|\w+)\.(?:state|props)\.\w+(?:\.\w+)* ?(?:=[^=>]|\+\+|\+=)/g;
    assert.deepEqual(findForbidden(direct), [], 'passer par setState, keepState ou store');
    assert.deepEqual(findForbidden(/^(?:let|var) .*/gm), [], 'variable de module');
    assert.deepEqual(findForbidden(/store\.state\b/g), [], 'passer par store.get()');
    const storage = 'src/core/persistence.js';
    assert.deepEqual(findForbidden(/(?:local|session)Storage\.\w+/g, [storage]), []);
});

test('sortes de réponses : chaque correction a sa description, et l’inverse', () => {
    assert.deepEqual(Object.keys(ANSWER_KINDS).sort(), [...TYPED_KINDS].sort());
});

test('chaque export sert dans un autre fichier', () => {
    const journeys = fs.readdirSync('tests').filter((name) => name.endsWith('.py'));
    const files = [
        ...['src', 'build', 'tests'].flatMap(listScripts),
        ...journeys.map((name) => path.join('tests', name)),
    ];
    const sources = new Map(files.map((file) => [file, fs.readFileSync(file, 'utf8')]));
    const unused = listScripts('src').flatMap((file) =>
        [...sources.get(file).matchAll(/^export (?:async )?(?:function|const|class) (\w+)/gm)]
            .map(([, name]) => name)
            .filter((name) => {
                const pattern = new RegExp(`\\b${name}\\b`);
                return !files.some((other) => other !== file && pattern.test(sources.get(other)));
            })
            .map((name) => `${file} : ${name}`),
    );
    assert.deepEqual(unused, []);
});
