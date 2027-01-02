/**
 * @file Enregistrement de l’état dans le navigateur.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import * as formats from './storage-formats.js';

/**
 * Tranches d'état gardées dans le navigateur : clé d'enregistrement, format et valeur par défaut.
 * Les clés ne doivent jamais changer. Elles sont propres à Matthieu : une autre application
 * servie à la même adresse ne les lit pas.
 */
const PERSISTED_SLICES = {
    progress: { key: 'matthieu.progress', format: formats.progressFormat, getDefault: () => ({}) },
    journal: { key: 'matthieu.journal', format: formats.plainFormat, getDefault: () => ({}) },
    filters: { key: 'matthieu.filters', format: formats.plainFormat, getDefault: () => null },
    isTypingMode: { key: 'matthieu.typing', format: formats.flagFormat, getDefault: () => true },
    isTypingAutomatisms: {
        key: 'matthieu.automatismTyping',
        format: formats.flagFormat,
        getDefault: () => false,
    },
    automatismLog: {
        key: 'matthieu.automatisms',
        format: formats.plainFormat,
        getDefault: () => [],
    },
    usesPhoneKeyboard: {
        key: 'matthieu.phoneKeyboard',
        format: formats.flagFormat,
        getDefault: () => false,
    },
    tests: { key: 'matthieu.tests', format: formats.testListFormat, getDefault: () => [] },
    runningTest: {
        key: 'matthieu.runningTest',
        format: formats.plainFormat,
        getDefault: () => null,
    },
    savedSeries: { key: 'matthieu.series', format: formats.plainFormat, getDefault: () => null },
    exam: { key: 'matthieu.exam', format: formats.plainFormat, getDefault: () => null },
    // chapitres cochés pour l'épreuve blanche ; null pour tous, même ceux qui viendront
    mockChapters: {
        key: 'matthieu.mockChapters',
        format: formats.plainFormat,
        getDefault: () => null,
    },
    daily: { key: 'matthieu.daily', format: formats.plainFormat, getDefault: () => null },
    // réglages de l'ancienne séance du jour : gardés pour relire ce qui est déjà enregistré
    dailySettings: {
        key: 'matthieu.settings',
        format: formats.plainFormat,
        getDefault: () => ({}),
    },
    readSheets: { key: 'matthieu.readSheets', format: formats.plainFormat, getDefault: () => ({}) },
    path: { key: 'matthieu.path', format: formats.plainFormat, getDefault: () => ({}) },
    checks: { key: 'matthieu.checks', format: formats.plainFormat, getDefault: () => ({}) },
    lastBackupAt: { key: 'matthieu.backup', format: formats.plainFormat, getDefault: () => 0 },
    colorTheme: { key: 'matthieu.theme', format: formats.plainFormat, getDefault: () => '' },
    hasSeenWelcome: { key: 'matthieu.welcome', format: formats.plainFormat, getDefault: () => 0 },
};

/**
 * Relit une tranche enregistrée.
 *
 * @param {string} slice Nom de la tranche.
 * @return {*} Valeur enregistrée, ou valeur par défaut si elle est absente ou illisible.
 */
export function loadSlice(slice) {
    const { key, format, getDefault } = PERSISTED_SLICES[slice];
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value === null ? getDefault() : format.decode(value);
    } catch {
        return getDefault();
    }
}

/**
 * Relit toutes les tranches enregistrées.
 *
 * @return {Object} Table { tranche: valeur }.
 */
export function loadPersistedState() {
    const names = Object.keys(PERSISTED_SLICES);
    return Object.fromEntries(names.map((name) => [name, loadSlice(name)]));
}

/**
 * Trouve la tranche liée à une clé d'enregistrement.
 *
 * @param {string} storageKey Clé du navigateur.
 * @return {string|undefined} Nom de la tranche.
 */
export function findSliceByKey(storageKey) {
    const names = Object.keys(PERSISTED_SLICES);
    return names.find((name) => PERSISTED_SLICES[name].key === storageKey);
}

/**
 * Enregistre automatiquement les tranches concernées à chaque changement.
 *
 * @param {import('./store.js').Store} store État de l'application.
 * @param {function(): void} onFirstFailure Appelée au premier échec d'une série d'échecs.
 * @return {void}
 */
export function persistChanges(store, onFirstFailure) {
    let hasFailed = false;
    store.subscribe(Object.keys(PERSISTED_SLICES), (slice) => {
        const { key, format } = PERSISTED_SLICES[slice];
        try {
            localStorage.setItem(key, JSON.stringify(format.encode(store.get(slice))));
            hasFailed = false;
        } catch {
            if (!hasFailed) {
                onFirstFailure();
            }
            hasFailed = true;
        }
    });
}
