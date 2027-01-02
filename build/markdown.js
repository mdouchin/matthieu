/**
 * @file Lecture des documents Markdown de data/.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { AUTOMATISM_THEMES } from '../src/content/automatism-themes.js';
import { CHAPTERS } from '../src/content/chapters.js';
import { listFiles, readText } from './paths.js';

/**
 * @typedef {Object} MarkdownDocument Un document.
 * @property {string} place Chemin du fichier, pour les messages.
 * @property {Object<string, string>} fields Champs de l'en-tête.
 * @property {string} title Titre.
 * @property {string[]} intro Lignes placées avant la première partie.
 * @property {Array<{title: string, lines: string[]}>} sections Parties, dans l'ordre.
 */

/**
 * Applique la typographie française : apostrophe courbe et espaces insécables. Les formules,
 * entre deux signes $, et les repères, entre accolades, ne changent pas.
 *
 * @param {string} text Texte tapé au clavier.
 * @return {string} Texte à afficher.
 */
export function applyTypography(text) {
    return text
        .split(/(\$[^$]*\$)/)
        .map((part) =>
            part.startsWith('$')
                ? part
                : part
                      .replace(/'/g, '’')
                      .replace(/ ([:;?!»%])/g, '\u00a0$1')
                      .replace(/« /g, '«\u00a0'),
        )
        .join('');
}

/**
 * Lit les champs de l'en-tête, écrits « nom: valeur ».
 *
 * @param {string} header Texte entre les deux lignes « --- ».
 * @return {Object<string, string>} Champs. Une valeur peut être entre apostrophes.
 */
function readFields(header) {
    const fields = {};
    for (const line of header.split('\n').filter((text) => text.includes(':'))) {
        const separator = line.indexOf(':');
        const value = line.slice(separator + 1).trim();
        const isQuoted = /^'.*'$/.test(value);
        fields[line.slice(0, separator).trim()] = isQuoted
            ? value.slice(1, -1).replace(/''/g, "'")
            : value;
    }
    return fields;
}

/**
 * Découpe un document.
 *
 * @param {string} place Chemin du fichier.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {MarkdownDocument} Document.
 */
export function parseDocument(place, problems) {
    const text = readText(place)
        .replace(/^\uFEFF/, '')
        .replace(/\r\n?/g, '\n');
    const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) {
        problems.push(`${place} : l’en-tête entre deux lignes « --- » manque`);
    }
    const [, header, body] = match || ['', '', text];
    const document = { place, fields: readFields(header), title: '', intro: [], sections: [] };
    let lines = document.intro;
    for (const line of body.split('\n')) {
        if (line.startsWith('# ')) {
            document.title = applyTypography(line.slice(2).trim());
        } else if (line.startsWith('## ')) {
            lines = [];
            document.sections.push({ title: line.slice(3).trim(), lines });
        } else {
            lines.push(line.trimEnd());
        }
    }
    return document;
}

/**
 * Lit tous les documents d'un dossier, chapitre par chapitre dans l'ordre du programme, puis dans l'ordre des
 * noms (1, 2, 10).
 *
 * @param {string} folder Dossier de data/, qui contient un dossier par chapitre.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {MarkdownDocument[]} Documents.
 */
export function readDocuments(folder, problems) {
    const { compare } = new Intl.Collator('en', { numeric: true });
    const isTheme = folder === 'automatisms';
    const chapters = (isTheme ? AUTOMATISM_THEMES : CHAPTERS).map(({ id }) => id);
    const folders = listFiles(`data/${folder}`, '').sort(
        (first, second) => chapters.indexOf(first) - chapters.indexOf(second),
    );
    return folders.flatMap((chapter) =>
        listFiles(`data/${folder}/${chapter}`, '.md')
            .sort(compare)
            .map((fileName) => parseDocument(`data/${folder}/${chapter}/${fileName}`, problems)),
    );
}

/**
 * Trouve une partie d'un document, et note un problème si elle manque.
 *
 * @param {MarkdownDocument} document Document.
 * @param {string} title Titre de la partie.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {string[]} Lignes, vides si la partie manque.
 */
export function getSection(document, title, problems) {
    const section = document.sections.find((candidate) => candidate.title === title);
    if (!section || !section.lines.some((line) => line)) {
        problems.push(`${document.place} : la partie « ## ${title} » manque ou est vide`);
        return [];
    }
    return section.lines;
}

/**
 * Lit des paragraphes. Chacun devient une ligne du texte affiché.
 *
 * @param {string[]} lines Lignes.
 * @return {string} Texte, un paragraphe par ligne.
 */
export function readParagraphs(lines) {
    return applyTypography(
        lines
            .join('\n')
            .trim()
            .split(/\n\s*\n/)
            .map((paragraph) => paragraph.replace(/\n/g, ' ').trim())
            .join('\n'),
    );
}

/**
 * Lit une liste à puces.
 *
 * @param {string[]} lines Lignes.
 * @return {string[]} Éléments.
 */
export function readList(lines) {
    return lines
        .filter((line) => line.startsWith('- '))
        .map((line) => applyTypography(line.slice(2).trim()));
}

/**
 * Lit un tableau, sans la ligne de tirets qui suit les titres.
 *
 * @param {string[]} lines Lignes qui commencent par une barre verticale.
 * @return {string[][]} Lignes du tableau ; la première donne les titres.
 */
export function readRows(lines) {
    return lines
        .filter((line) => line.startsWith('|') && !/^\|[\s|:-]*-{3}[\s|:-]*$/.test(line))
        .map((line) =>
            line
                .replace(/^\||\|$/g, '')
                .split('|')
                .map((cell) => applyTypography(cell.trim())),
        );
}
