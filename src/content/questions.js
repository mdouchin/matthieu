/**
 * @file Questions : de l’énoncé à nombres variables à la question posée.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ANSWER_KINDS } from '../math/answer-kinds.js';
import { checkAnswer, TYPED_KINDS } from '../math/answer.js';
import { ANSWER_STATUS, sortSet } from '../math/number-sets.js';
import { renderText } from '../math/rich-text.js';
import { isFigure, renderFigure } from '../math/figure.js';
import { fillTemplate } from '../math/template.js';

/**
 * @typedef {Object} Question Question posée, avec ses nombres.
 * @property {string} text Énoncé ; les formules sont entre deux signes $.
 * @property {string} [figure] Description d'une figure (voir math/figure.js).
 * @property {string} expect Sorte de réponse : 'choice', ou l'une de TYPED_KINDS.
 * @property {string[]} options Réponses proposées ; la bonne est toujours la première.
 * @property {string} [hint] Coup de pouce.
 * @property {string[]} [letters] Touches de lettres imposées ; sinon, elles viennent de letters.js.
 * @property {string} solution Solution rédigée, une étape par ligne.
 */

/** Réponses d'une question « vrai ou faux », toujours affichées dans cet ordre. */
export const TRUE_FALSE = ['Vrai', 'Faux'];

/**
 * Dit si la réponse d'une question peut être tapée.
 *
 * @param {{expect: string}} question Question.
 * @return {boolean} Faux s'il faut choisir une proposition.
 */
export function isTypedQuestion(question) {
    return TYPED_KINDS.includes(question.expect);
}

/**
 * Donne le composant où écrire la réponse à une question.
 *
 * @param {Question} question Question que l'on peut taper.
 * @return {string} Nom de la balise.
 */
export function getFieldTag({ expect }) {
    return expect === 'table' ? 'm-variation-table' : 'm-formula-field';
}

/**
 * Affiche une réponse : une formule, une figure ou un texte.
 *
 * @param {Question} question Question.
 * @param {string} option Réponse.
 * @return {string} HTML.
 */
export function renderOption(question, option) {
    if (isFigure(option)) {
        return renderFigure(option);
    }
    return renderText(isTypedQuestion(question) ? `$${option}$` : option);
}

/**
 * Dit si les réponses proposées sont toutes différentes, et une seule juste. Un tirage au sort
 * peut les rendre égales, par exemple quand une racine vaut 0.
 *
 * @param {Question} question Question.
 * @return {boolean} Vrai si la question peut être posée.
 */
function hasDistinctOptions(question) {
    const { expect, options } = question;
    const contents = options.map((option) => renderOption(question, option));
    if (new Set(contents).size < contents.length) {
        return false;
    }
    const [answer, ...others] = options;
    return (
        !isTypedQuestion(question) ||
        others.every((option) => checkAnswer(expect, option, answer) !== ANSWER_STATUS.CORRECT)
    );
}

/**
 * Remplace les nombres variables d'une question.
 *
 * @param {Object} template Question lue dans data/.
 * @param {Object<string, number>} values Valeurs tirées.
 * @return {Question|null} Question, ou null si ce tirage ne convient pas.
 */
export function buildQuestion(template, values) {
    const fill = (text) => (text ? fillTemplate(text, values) : '');
    const options = [template.answer, ...template.wrong].map(fill);
    const question = {
        text: fill(template.question),
        figure: fill(template.figure),
        expect: template.expect,
        options: ANSWER_KINDS[template.expect]?.isList ? options.map(sortSet) : options,
        hint: fill(template.hint),
        solution: fill(template.solution),
    };
    return hasDistinctOptions(question) ? question : null;
}
