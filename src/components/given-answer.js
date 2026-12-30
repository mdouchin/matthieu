/**
 * @file Réponse donnée par l’élève, tapée ou choisie.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderOption } from '../content/questions.js';
import { escapeHtml } from '../core/text.js';
import { isFigure, renderFigure } from '../math/figure.js';
import { renderPreview } from './work-lines.js';

/**
 * Affiche une réponse donnée.
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @param {string} answer Réponse.
 * @return {string} HTML.
 */
export function renderGivenAnswer(question, answer) {
    if (question.options.includes(answer)) {
        return renderOption(question, answer);
    }
    if (isFigure(answer)) {
        try {
            return renderFigure(answer);
        } catch {
            return 'tableau incomplet'; // une case ne se lit pas
        }
    }
    return renderPreview(answer) || escapeHtml(answer);
}
