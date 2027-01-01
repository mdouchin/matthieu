/**
 * @file Programme en Python affiché dans un énoncé.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';

const PROGRAM_PREFIX = 'code:';

/** Marque d'un retrait au début d'une ligne : une par niveau. */
const INDENT_PATTERN = /→ ?/g;

const INDENT = '    ';

/**
 * Affiche un programme.
 *
 * @param {string} text Lignes séparées par « | », avec « → » par niveau de retrait : par exemple
 *     « code: n = 0 | while n < 5: | → n = n + 1 ». Un nombre tiré garde un point décimal.
 * @return {string} HTML.
 */
export function renderProgram(text) {
    const lines = text
        .replace(PROGRAM_PREFIX, '')
        .split('|')
        .map((line) => line.trim().replace(INDENT_PATTERN, INDENT))
        .map((line) => line.replace(/(\d),(\d)/g, '$1.$2'));
    return `<pre class="program" role="img" aria-label="Programme en Python">${escapeHtml(lines.join('\n'))}</pre>`;
}
