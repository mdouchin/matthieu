/**
 * @file Lignes du calcul écrit par l’élève, avec leur vérification.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { escapeHtml, joinHtml } from '../core/text.js';
import { renderFormula } from '../math/display.js';
import { FormulaError } from '../math/tokenizer.js';
import { LINK_PATTERN, normalizeLine } from '../math/work.js';

const MARKS = {
    true: '<small aria-label="vérifié">✓</small>',
    false: '<small>à revoir</small>',
};

/**
 * Affiche une saisie comme des formules.
 *
 * @param {string} text Saisie, par exemple « x1 = 2 ou x2 = 3 ».
 * @return {string} HTML, vide si la saisie n'est pas encore lisible.
 */
export function renderPreview(text) {
    const line = normalizeLine(text).replace(/[Uu](?=\s*[[\]])/g, '∪');
    const links = line.match(new RegExp(LINK_PATTERN, 'g')) || [];
    try {
        return line
            .split(LINK_PATTERN)
            .map((part) => renderFormula(part.trim()))
            .reduce((html, part, index) => `${html} ${links[index - 1]} ${part}`);
    } catch (error) {
        if (error instanceof FormulaError) {
            return '';
        }
        throw error;
    }
}

/**
 * Affiche un calcul.
 *
 * @param {string[]} lines Lignes.
 * @param {Array<boolean|null>} checks Vérification de chaque ligne (voir checkLines).
 * @param {{editedLine?: number, canEdit?: boolean}} [options] Rang de la ligne reprise, et vrai si
 *     l'on peut toucher une ligne pour la reprendre.
 * @return {string} HTML.
 */
export function renderWork(lines, checks, { editedLine = -1, canEdit = false } = {}) {
    const rows = joinHtml(lines, (line, index) => {
        const check = checks[index];
        const className = [
            check === true ? 'y' : '',
            check === false ? 'n' : '',
            index === editedLine ? 'edited' : '',
        ].join(' ');
        const content = `<span>${renderPreview(line) || escapeHtml(line)}</span>${MARKS[check] || ''}`;
        return canEdit
            ? `<li><button type="button" class="${className}" data-action="editLine" data-line="${index}">${content}</button></li>`
            : `<li><div class="${className}">${content}</div></li>`;
    });
    return `<ol class="work" aria-label="Votre calcul">${rows}</ol>`;
}
