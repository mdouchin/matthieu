/**
 * @file Formats des données enregistrées dans le navigateur.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { cleanTests } from './test-history.js';

/*
 * Correspondance entre les noms utilisés dans le code et les noms courts enregistrés. La
 * progression est la seule grande table : c'est elle que l'on raccourcit. Ces noms ne doivent
 * jamais changer : ils relisent la progression de tous les utilisateurs.
 */
const PROGRESS_FIELDS = { box: 'b', dueAt: 'd', seenAt: 's', cold: 'c' };

/**
 * Applique une conversion à chaque valeur d'une table.
 *
 * @param {Object} table Table { clé: valeur }.
 * @param {function(Object): Object} convert Conversion d'une valeur.
 * @return {Object} Table convertie.
 */
function convertValues(table, convert) {
    return Object.fromEntries(Object.entries(table).map(([key, value]) => [key, convert(value)]));
}

/**
 * Renomme les champs d'une ligne de progression.
 *
 * @param {Object} entry Ligne.
 * @param {Array<[string, string]>} names Couples [nom actuel, nouveau nom].
 * @return {Object} Ligne renommée.
 */
function renameFields(entry, names) {
    return Object.fromEntries(names.map(([name, newName]) => [newName, entry[name]]));
}

/** Valeur enregistrée telle quelle. */
export const plainFormat = { encode: (value) => value, decode: (value) => value };

/** Oui ou non, enregistré sous la forme 1 ou 0. */
export const flagFormat = { encode: (value) => (value ? 1 : 0), decode: (value) => value !== 0 };

export const progressFormat = {
    encode: (table) =>
        convertValues(table, (entry) => renameFields(entry, Object.entries(PROGRESS_FIELDS))),
    decode: (table) => {
        const names = Object.entries(PROGRESS_FIELDS).map(([name, shortName]) => [shortName, name]);
        return convertValues(table, (entry) => renameFields(entry, names));
    },
};

/** Tests terminés, contrôlés à la lecture. */
export const testListFormat = {
    encode: (tests) => tests,
    decode: (tests) => (Array.isArray(tests) ? cleanTests(tests.filter(Boolean)) : []),
};
