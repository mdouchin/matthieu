/**
 * @file Sauvegarde et restauration de la progression.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { DAY, MINUTE, REVIEW_DELAYS } from '../core/constants.js';
import { getDayKey } from '../core/dates.js';
import { store } from '../core/state.js';
import { cleanTests } from '../core/test-history.js';
import { getExercise } from '../content/exercises.js';
import { getSheet } from '../content/sheets.js';
import { getTotalCounts } from './journal.js';
import { LESSON_STEPS, OLD_APPLY_STEP } from './lesson-steps.js';
import { clearSeries } from './series.js';

/** Marque des sauvegardes. Ne pas la changer : elle permet de relire les anciennes. */
const BACKUP_APP = 'matthieu';
const BACKUP_VERSION = 1;

/** Réponses à partir desquelles on conseille une sauvegarde. */
const REMINDER_MIN_ANSWERS = 80;
const REMINDER_DELAY = 14 * DAY;

/**
 * Produit le texte de sauvegarde : progression, journal et tests.
 *
 * @return {string} Texte compact à conserver.
 */
export function createBackup() {
    const progress = {};
    for (const [id, entry] of Object.entries(store.get('progress'))) {
        progress[id] = [
            entry.box,
            Math.round(entry.dueAt / MINUTE),
            Math.round(entry.seenAt / MINUTE),
            entry.cold,
        ];
    }
    return JSON.stringify({
        app: BACKUP_APP,
        v: BACKUP_VERSION,
        le: getDayKey(),
        s: progress,
        log: store.get('journal'),
        test: cleanTests(store.get('tests')),
        path: store.get('path'),
        lus: Object.keys(store.get('readSheets')),
        auto: store.get('automatismLog'),
    });
}

/**
 * Relit la progression d'une sauvegarde, en contrôlant chaque valeur.
 *
 * @param {Object} saved Table { identifiant: [boîte, révision, dernière réponse, à froid] }.
 * @return {Object} Progression valide.
 */
function parseProgress(saved) {
    const progress = {};
    for (const [id, values] of Object.entries(saved)) {
        const isValid =
            getExercise(id) &&
            Array.isArray(values) &&
            values.slice(0, 3).filter(Number.isFinite).length === 3;
        if (isValid) {
            const [box, dueMinutes, seenMinutes, cold] = values;
            const lastBox = REVIEW_DELAYS.length - 1;
            progress[id] = {
                box: Math.max(0, Math.min(lastBox, Math.trunc(box))),
                dueAt: dueMinutes * MINUTE,
                seenAt: seenMinutes * MINUTE,
                cold: Number(Boolean(cold)),
            };
        }
    }
    return progress;
}

/**
 * Relit le journal d'une sauvegarde.
 *
 * @param {Object} saved Table { jour: [réponses, réponses justes] }.
 * @return {Object} Journal valide.
 */
function parseJournal(saved) {
    const journal = {};
    for (const [day, counts] of Object.entries(saved || {})) {
        const isDay = /^\d{4}-\d\d-\d\d$/.test(day);
        if (isDay && Array.isArray(counts) && counts.slice(0, 2).every(Number.isFinite)) {
            journal[day] = [counts[0], counts[1]];
        }
    }
    return journal;
}

/**
 * Relit le parcours d'une sauvegarde. Les plus anciennes n'en ont pas.
 *
 * @param {Object} saved Table { fiche: [étapes validées] }.
 * @return {Object} Parcours valide.
 */
function parsePath(saved) {
    const keys = [...Object.values(LESSON_STEPS), OLD_APPLY_STEP];
    const lessons = Object.entries(saved || {}).filter(
        ([id, steps]) => getSheet(id) && Array.isArray(steps),
    );
    return Object.fromEntries(
        lessons.map(([id, steps]) => [id, steps.filter((key) => keys.includes(key))]),
    );
}

/**
 * Relit les séances d'automatismes. Les plus anciennes sauvegardes n'en ont pas.
 *
 * @param {Object[]} saved Séances.
 * @return {Object[]} Séances valides.
 */
function parseDrills(saved) {
    const isValid = (drill) =>
        drill &&
        typeof drill.theme === 'string' &&
        [drill.date, drill.correct, drill.count, drill.seconds].every(Number.isFinite);
    return Array.isArray(saved) ? saved.filter(isValid) : [];
}

/**
 * Relit un texte de sauvegarde.
 *
 * @param {string} text Texte collé par l'utilisateur.
 * @return {{progress: Object, journal: Object, tests: Object[], path: Object,
 *     readSheets: Object, automatismLog: Object[]}|null} Contenu, ou null si le
 *     texte n'est pas une sauvegarde.
 */
export function parseBackup(text) {
    let backup;
    try {
        backup = JSON.parse(text.trim());
    } catch {
        return null;
    }
    if (!backup || backup.app !== BACKUP_APP || !backup.s || typeof backup.s !== 'object') {
        return null;
    }
    return {
        progress: parseProgress(backup.s),
        journal: parseJournal(backup.log),
        tests: Array.isArray(backup.test) ? cleanTests(backup.test.filter(Boolean)) : [],
        path: parsePath(backup.path),
        automatismLog: parseDrills(backup.auto),
        readSheets: Object.fromEntries(
            (Array.isArray(backup.lus) ? backup.lus : [])
                .filter((id) => getSheet(String(id)))
                .map((id) => [id, 1]),
        ),
    };
}

/**
 * Remplace toute la progression, et abandonne ce qui était commencé.
 *
 * @param {{progress: Object, journal: Object, tests: Object[], path: Object,
 *     readSheets: Object, automatismLog: Object[]}} content Nouvelle progression.
 * @return {void}
 */
export function replaceProgress(content) {
    const { progress, journal, tests, path = {}, readSheets, automatismLog = [] } = content;
    store.set('runningTest', null);
    store.set('exam', null);
    store.set('savedSeries', null);
    store.set('daily', null);
    store.set('progress', progress);
    store.set('journal', journal);
    store.set('tests', tests);
    store.set('path', path);
    store.set('automatismLog', automatismLog);
    if (readSheets) {
        store.set('readSheets', readSheets);
    }
    clearSeries();
}

/**
 * Efface toute la progression, tests et fiches lues compris.
 *
 * @return {void}
 */
export function eraseProgress() {
    replaceProgress({ progress: {}, journal: {}, tests: [], readSheets: {} });
    store.set('checks', {});
}

/**
 * Dit s'il faut rappeler de faire une sauvegarde.
 *
 * @return {boolean} Vrai après assez d'exercices et deux semaines sans copie.
 */
export function isBackupDue() {
    const [firstDay] = Object.keys(store.get('journal')).sort();
    if (!firstDay || getTotalCounts().answered < REMINDER_MIN_ANSWERS) {
        return false;
    }
    const reference = store.get('lastBackupAt') || new Date(firstDay).getTime();
    return Date.now() - reference > REMINDER_DELAY;
}
