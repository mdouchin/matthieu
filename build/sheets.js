/**
 * @file Lecture des fiches de cours, dans data/sheets/.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { isFigure } from '../src/math/figure.js';
import { getSection, readDocuments, readList, readParagraphs, readRows } from './markdown.js';

/** Parties de chaque fiche qui ont leur propre place à l'écran. */
const RESERVED_SECTIONS = ['Examples', 'Trap'];

const MIN_EXAMPLES = 2;

/** Une raison d'être plus longue retarderait trop la leçon. */
const MAX_REASON_WORDS = 75;

/**
 * Découpe des lignes en tableaux, figures, règles et paragraphes.
 *
 * @param {string[]} lines Lignes.
 * @param {string} place Chemin du fichier.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Blocs de la fiche.
 */
export function readBlocks(lines, place, problems) {
    const blocks = [];
    let tableLines = [];

    /**
     * Termine le tableau en cours.
     *
     * @return {void}
     */
    const endTable = () => {
        if (!tableLines.length) {
            return;
        }
        const rows = readRows(tableLines);
        if (rows.some((row) => row.length !== rows[0].length)) {
            problems.push(`${place} : un tableau n’a pas le même nombre de cellules partout`);
        }
        blocks.push({ type: 'table', rows });
        tableLines = [];
    };

    for (const line of lines) {
        if (line.startsWith('|')) {
            tableLines.push(line);
            continue;
        }
        endTable();
        if (line.startsWith('- ')) {
            blocks.push({ type: 'rule', text: readList([line])[0] });
        } else if (isFigure(line)) {
            blocks.push({ type: 'figure', text: line });
        } else if (line.trim()) {
            blocks.push({ type: 'text', text: readParagraphs([line]) });
        }
    }
    endTable();
    return blocks;
}

/**
 * Lit la raison d'être d'une leçon : les lignes « > » placées avant l'idée principale.
 *
 * @param {string[]} intro Lignes placées avant la première partie.
 * @param {string} place Chemin du fichier.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {string} Texte, vide s'il n'y en a pas.
 */
function readReason(intro, place, problems) {
    const lines = intro.filter((line) => line.startsWith('> ')).map((line) => line.slice(2));
    const count = lines.join(' ').split(' ').length;
    if (count > MAX_REASON_WORDS) {
        problems.push(`${place} : raison d’être trop longue, ${count} mots`);
    }
    return lines.map((line) => readParagraphs([line])).join('\n');
}

/**
 * Sépare l'idée principale du reste de l'introduction.
 *
 * @param {string[]} intro Lignes placées avant la première partie, sans la raison d'être.
 * @return {{idea: string, lines: string[]}} Idée, et lignes suivantes.
 */
function splitIntro(intro) {
    const start = intro.findIndex((line) => line.startsWith('#') || line.trim());
    const end = intro.findIndex((line, index) => index > start && !line.trim());
    const last = end < 0 ? intro.length : end;
    return { idea: readParagraphs(intro.slice(start, last)), lines: intro.slice(last) };
}

/**
 * Lit une fiche.
 *
 * @param {import('./markdown.js').MarkdownDocument} document Document.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object} Fiche.
 */
function readSheet(document, problems) {
    const { fields, title, place, sections } = document;
    const { idea, lines } = splitIntro(document.intro.filter((line) => !line.startsWith('> ')));
    const blocks = readBlocks(lines, place, problems);
    for (const section of sections.filter((part) => !RESERVED_SECTIONS.includes(part.title))) {
        blocks.push({ type: 'title', text: readParagraphs([section.title]) });
        blocks.push(...readBlocks(section.lines, place, problems));
    }
    const [, ...examples] = readRows(getSection(document, 'Examples', problems));
    if (!idea || examples.length < MIN_EXAMPLES) {
        problems.push(
            `${place} : il faut une idée principale et au moins ${MIN_EXAMPLES} exemples`,
        );
    }
    return {
        id: fields.id,
        chapter: place.split('/')[2],
        level: fields.level,
        isExtra: Boolean(fields.extra),
        skills: (fields.skills || '').split(', ').filter(Boolean),
        preview: fields.preview || '',
        title,
        reason: readReason(document.intro, place, problems),
        idea,
        blocks,
        examples,
        trap: readParagraphs(getSection(document, 'Trap', problems)),
    };
}

/**
 * Lit toutes les fiches, dans l'ordre des noms de fichiers.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Fiches.
 */
export function readSheets(problems) {
    return readDocuments('sheets', problems).map((document) => readSheet(document, problems));
}
