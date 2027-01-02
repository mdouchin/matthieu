/**
 * @file Lecture de l'aide-mémoire, dans data/basics.md.
 * @author Michaël Douchin
 * @date 2027-01-02
 * @license GPL-3.0-or-later
 */

import { parseDocument, readParagraphs } from './markdown.js';
import { readBlocks } from './sheets.js';

/** Fichier de l'aide-mémoire. */
const BASICS_PATH = 'data/basics.md';

/**
 * Lit l'aide-mémoire : ce qu'il faut savoir avant la première.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {{title: string, blocks: Object[]}[]} Parties, dans l'ordre.
 */
export function readBasics(problems) {
    const { place, sections } = parseDocument(BASICS_PATH, problems);
    return sections.map(({ title, lines }) => ({
        title: readParagraphs([title]),
        blocks: readBlocks(lines, place, problems),
    }));
}
