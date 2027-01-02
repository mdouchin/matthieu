/**
 * @file Programme en Python, ou algorithme en français, affiché dans un énoncé.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { escapeHtml, writePythonNumbers } from '../core/text.js';

const PROGRAM_PREFIX = 'code:';

/** Marque d'un retrait au début d'une ligne : une par niveau. */
const INDENT_PATTERN = /→ ?/g;

const INDENT = '    ';

/** Affectation d'un algorithme écrit en français : « u ← 2 ». Python n'a pas ce signe. */
const NATURAL_SIGN = '←';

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
        .map((line) => writePythonNumbers(line.trim().replace(INDENT_PATTERN, INDENT)));
    const label = text.includes(NATURAL_SIGN) ? 'Algorithme' : 'Programme en Python';
    return `<pre class="program" role="img" aria-label="${label}">${escapeHtml(lines.join('\n'))}</pre>`;
}
