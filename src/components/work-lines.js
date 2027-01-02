/**
 * @file Lignes du calcul écrit par l’élève, avec leur vérification.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { escapeHtml, joinHtml } from '../core/text.js';
import { renderFormula } from '../math/display.js';
import { isProse, splitProse } from '../math/prose.js';
import { FormulaError } from '../math/tokenizer.js';
import { markUnits } from '../math/units.js';
import { LINK_PATTERN, normalizeLine } from '../math/work.js';

/** Marque d'une ligne vérifiée ou à revoir. */
const MARKS = {
    true: '<small aria-label="vérifié">✓</small>',
    false: '<small>à revoir</small>',
};

/**
 * Affiche une saisie : les calculs comme des formules, les mots tels quels.
 *
 * @param {string} typed Saisie, par exemple « donc l’aire est (x + 3)^2 ».
 * @param {string[]} [units] Unités possibles (voir math/units.js).
 * @return {string} HTML, vide si la saisie n'est pas encore lisible.
 */
export function renderPreview(typed, units) {
    const text = markUnits(typed, units);
    if (!isProse(text)) {
        return renderFormulas(text);
    }
    return joinHtml(splitProse(text), (segment) => {
        const html = segment.isText ? '' : renderFormulas(segment.text);
        const [end] = segment.text.match(/\s*$/);
        return html ? html + end : escapeHtml(segment.text.replace(/[⟨⟩]/g, ''));
    });
}

/**
 * Affiche des calculs sans phrase.
 *
 * @param {string} text Calculs, par exemple « x1 = 2 ou x2 = 3 ».
 * @return {string} HTML, vide s'ils ne sont pas lisibles.
 */
function renderFormulas(text) {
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
 * @param {{editedLine?: number, canEdit?: boolean, units?: string[]}} [options] Rang de la ligne reprise, et vrai si
 *     l'on peut toucher une ligne pour la reprendre.
 * @return {string} HTML.
 */
export function renderWork(lines, checks, { editedLine = -1, canEdit = false, units } = {}) {
    const rows = joinHtml(lines, (line, index) => {
        const check = checks[index];
        const className = [
            check === true ? 'y' : '',
            check === false ? 'n' : '',
            index === editedLine ? 'edited' : '',
        ].join(' ');
        const content = `<span>${renderPreview(line, units) || escapeHtml(line)}</span>${MARKS[check] || ''}`;
        return canEdit
            ? `<li><button type="button" class="${className}" data-action="editLine" data-line="${index}">${content}</button></li>`
            : `<li><div class="${className}">${content}</div></li>`;
    });
    return `<ol class="work" aria-label="Votre calcul">${rows}</ol>`;
}
