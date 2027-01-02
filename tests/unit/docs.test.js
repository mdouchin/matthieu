/**
 * @file Documentation utilisateur : titres de leçons, nombres, liens et images.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

import { READY_CHAPTERS } from '../../src/content/chapters.js';
import { SHEETS } from '../../src/content/sheets.js';
import { ALL_LEVELS } from '../../src/core/constants.js';
import { SESSION_LENGTH } from '../../src/learning/automatism-series.js';
import { EXAM_KINDS, EXAM_PARTS, getExamDuration } from '../../src/learning/exam-parts.js';
import { getTestLength } from '../../src/learning/test-builder.js';

const PAGES = ['README.md', 'docs/guide.md', 'docs/programme.md'];
const [, GUIDE, PROGRAMME] = PAGES.map((path) => readFileSync(path, 'utf8'));

/**
 * Donne l'ancre que GitHub crée pour un titre.
 *
 * @param {string} title Titre, sans ses dièses.
 * @return {string} Ancre.
 */
function createAnchor(title) {
    return title
        .toLowerCase()
        .replace(/[^\p{L}\p{N} _-]/gu, '')
        .replace(/ /g, '-');
}

test('programme : chaque leçon y est, dans son chapitre, sous son vrai titre', () => {
    for (const { id, name } of READY_CHAPTERS) {
        const [, section] = PROGRAMME.split(`\n## ${name}\n`);
        assert.ok(section, name);
        const [table] = section.split('\n## ');
        const listed = [...table.matchAll(/\*([^*]+)\*/g)].map(([, title]) => title);
        const titles = SHEETS.filter(({ chapter }) => chapter === id).map(({ title }) =>
            title.replace(/\u00a0/g, ' '),
        );
        assert.deepEqual([...listed].sort(), [...titles].sort(), name);
    }
});

test('programme : seul ce qui est facultatif s’appelle « Pour aller plus loin »', () => {
    for (const { title, isExtra } of SHEETS) {
        assert.equal(title.startsWith('Pour aller plus loin'), isExtra, title);
    }
});

test('guide : les nombres annoncés sont ceux de l’application', () => {
    const { flash, problemes, automatismes, exercices } = EXAM_PARTS;
    const facts = [
        `${getTestLength('bases')} questions d'un niveau, ou ${getTestLength(ALL_LEVELS)} de tous`,
        `${flash.exerciseCount} questions flash, puis ${problemes.exerciseCount} problèmes`,
        `${getExamDuration()} minutes`,
        `${automatismes.exerciseCount} automatismes, ${exercices.exerciseCount} exercices`,
        `| ${getExamDuration(EXAM_KINDS.MOCK) / 60} heures |`,
        `${SESSION_LENGTH} questions de tête`,
    ];
    for (const fact of facts) {
        assert.ok(GUIDE.includes(fact), fact);
    }
    const sizes = READY_CHAPTERS.map(
        ({ id }) => SHEETS.filter(({ chapter }) => chapter === id).length,
    );
    assert.deepEqual([READY_CHAPTERS.length, Math.min(...sizes), Math.max(...sizes)], [11, 10, 17]);
});

test('documentation : chaque image et chaque lien interne existe', () => {
    for (const page of PAGES) {
        const text = readFileSync(page, 'utf8');
        const targets = [...text.matchAll(/\]\(([^)]+)\)|src="([^"]+)"/g)].map(
            ([, link, image]) => link || image,
        );
        for (const target of targets.filter((item) => !item.startsWith('http'))) {
            const [path, anchor] = target.split('#');
            const file = path ? join(dirname(page), path) : page;
            assert.ok(existsSync(file), `${page} : ${target}`);
            if (anchor) {
                const titles = [...readFileSync(file, 'utf8').matchAll(/^#+ (.+)$/gm)];
                const anchors = titles.map(([, title]) => createAnchor(title));
                assert.ok(anchors.includes(anchor), `${page} : ${target}`);
            }
        }
    }
});
