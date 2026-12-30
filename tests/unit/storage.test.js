/**
 * @file Tests de l’enregistrement : formats, sauvegarde et rappel.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXERCISES } from '../../src/content/exercises.js';
import { DAY } from '../../src/core/constants.js';
import { getDayKey } from '../../src/core/dates.js';
import { loadPersistedState } from '../../src/core/persistence.js';
import { store } from '../../src/core/state.js';
import { escapeHtml } from '../../src/core/text.js';
import {
    createBackup,
    eraseProgress,
    isBackupDue,
    parseBackup,
    replaceProgress,
} from '../../src/learning/backup.js';
import { recordAnswer } from '../../src/learning/progress.js';

test('noms enregistrés : ils ne doivent jamais changer', () => {
    const saved = {
        'matthieu.progress': '{"sd-equ-01":{"b":3,"d":1000,"s":500,"c":1}}',
        'matthieu.journal': '{"2026-12-30":[4,3]}',
        'matthieu.typing': '0',
        'matthieu.phoneKeyboard': '1',
        'matthieu.settings': '{"level":"methodes","size":"courte","problems":"sans","goal":"3"}',
        'matthieu.readSheets': '{"delta":1}',
        'matthieu.tests':
            '[{"date":5,"level":"bases","exerciseIds":["sd-equ-01#7"],"results":"1","answers":{},"estimate":null}]',
    };
    globalThis.localStorage = { getItem: (key) => saved[key] ?? null };
    const state = loadPersistedState();
    delete globalThis.localStorage;
    assert.deepEqual(state.progress['sd-equ-01'], { box: 3, dueAt: 1000, seenAt: 500, cold: 1 });
    assert.deepEqual(state.journal, { '2026-12-30': [4, 3] });
    assert.equal(state.isTypingMode, false);
    assert.equal(state.usesPhoneKeyboard, true);
    assert.equal(state.dailySettings.size, 'courte');
    assert.deepEqual(state.readSheets, { delta: 1 });
    assert.equal(state.tests[0].exerciseIds[0], 'sd-equ-01#7');
});

test('sauvegarde relue à l’identique', () => {
    eraseProgress();
    EXERCISES.slice(0, 40).forEach((exercise, index) => recordAnswer(exercise, index % 3 > 0));
    const backup = createBackup();
    eraseProgress();
    assert.notEqual(createBackup(), backup);
    replaceProgress(parseBackup(backup));
    assert.equal(createBackup(), backup);
});

test('texte qui n’est pas une sauvegarde refusé, valeurs abîmées ignorées', () => {
    assert.equal(parseBackup('n’importe quoi'), null);
    assert.equal(parseBackup('{"app":"deutsch","s":{}}'), null);
    const damaged = {
        app: 'matthieu',
        s: { 'sd-equ-01': [99, 1, 1, 1], 'sd-equ-02': ['x'], inconnu: [1, 1, 1] },
        test: [null, { date: 'hier' }, { date: 1, level: 'bases', results: '1' }],
    };
    const { progress, tests } = parseBackup(JSON.stringify(damaged));
    assert.deepEqual(Object.keys(progress), ['sd-equ-01']);
    assert.equal(progress['sd-equ-01'].box, 6);
    assert.deepEqual(tests, []);
});

test('rappel de sauvegarde après deux semaines et assez d’exercices', () => {
    const oldDay = getDayKey(new Date(Date.now() - 20 * DAY));
    store.set('lastBackupAt', 0);
    store.set('journal', { [oldDay]: [50, 40] });
    assert.ok(!isBackupDue());
    store.set('journal', { [oldDay]: [120, 90] });
    assert.ok(isBackupDue());
    store.set('lastBackupAt', Date.now());
    assert.ok(!isBackupDue());
});

test('texte de l’utilisateur sans danger dans la page', () => {
    assert.equal(escapeHtml('<b>"x" & y'), '&lt;b&gt;&quot;x&quot; &amp; y');
});
