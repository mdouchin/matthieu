/**
 * @file Calcul écrit ligne à ligne : vérification des égalités, et réponse à en tirer.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { readSet } from './answer.js';
import { areEqual, evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';
import { FormulaError, normalizeFormula } from './tokenizer.js';

/** Valeurs de x où l'on compare deux membres. */
const SAMPLE_VALUES = [-2.7, -1.3, 0.4, 1.9, 3.1];

/** Réponses qui sont une expression en x : deux écritures doivent y être égales pour tout x. */
const EXPRESSION_KINDS = ['expanded', 'factored', 'canonical', 'function', 'line'];

/** Écart relatif sous lequel deux nombres différents sont sans doute un arrondi. */
const ROUNDING = 0.02;

/** Mots entre deux égalités d'une même ligne. */
export const LINK_PATTERN = /\bou\b|\bet\b/;

/** Signes d'une ligne que l'on ne vérifie pas : inégalités, ensembles, équivalences. */
const UNCHECKED_PATTERN = /[<>≤≥≠≈∈⇔⇒;[\]∪]/;

/** Début d'une ligne qui donne un résultat : « x = », « x₁ = » ou « S = ». */
const RESULT_PATTERN = /^(?:S|x(?:_\d)?)\s*=/;

/**
 * Nom de la fonction cherchée : f(x), ou f'(x) si l'on demande une dérivée. Dans une équation de
 * tangente, ni f(x) ni f'(x) n'est la réponse.
 */
const TARGET_PATTERNS = { function: /^[^uv]'\(x\)$/, line: /^$/ };

const DEFAULT_TARGET = /^[a-zA-Z]\(x\)$/;

/** Lettres qui n'ont pas de valeur fixe : x, et h dans un taux de variation. */
const UNKNOWN_PATTERN = /[xh]/;

/**
 * @typedef {Object} WorkContext Ce que l'on sait de la question.
 * @property {string} kind Sorte de réponse (voir answer.js).
 * @property {string} [expected] Réponse attendue ; sans elle, seules les identités sont vérifiées.
 */

/**
 * Écrit une ligne avec les signes attendus : x1 devient x₁.
 *
 * @param {string} text Ligne tapée.
 * @return {string} Ligne normalisée.
 */
export function normalizeLine(text) {
    return normalizeFormula(text).replace(/\bx([0-2])\b/g, 'x_$1');
}

/**
 * Calcule un membre pour plusieurs valeurs de x.
 *
 * @param {string} member Membre d'une égalité.
 * @param {WorkContext} context Question.
 * @param {Object<string, number>} values Lettres déjà connues, comme Δ.
 * @return {number[]|null} Valeurs, ou null si l'on ne sait pas calculer ce membre.
 */
function evaluateMember(member, { kind, expected }, values) {
    const isExpression = EXPRESSION_KINDS.includes(kind);
    const target = TARGET_PATTERNS[kind] || DEFAULT_TARGET;
    const source = target.test(member) && isExpression && expected ? expected : member;
    try {
        const node = parseExpression(source);
        const results = SAMPLE_VALUES.map((value) =>
            evaluate(node, { h: value / 3 + 0.05, ...values, x: value }),
        );
        return results.some(Number.isNaN) ? null : results;
    } catch (error) {
        if (error instanceof FormulaError) {
            return null;
        }
        throw error;
    }
}

/**
 * Dit si une équation est vérifiée par l'une au moins des solutions attendues.
 *
 * @param {string} left Membre de gauche.
 * @param {string} right Membre de droite.
 * @param {WorkContext} context Question.
 * @param {Object<string, number>} values Lettres déjà connues.
 * @return {boolean|null} Vrai ou faux, ou null si la question n'attend pas de solutions.
 */
function hasExpectedSolution(left, right, { kind, expected }, values) {
    const solutions = kind === 'set' && expected ? readSet(expected) : [];
    if (!solutions.length || left === 'x' || right === 'x') {
        return null; // « x = 3 » est la réponse : on ne la corrige pas d'avance
    }
    const [leftNode, rightNode] = [left, right].map(parseExpression);
    return solutions.some((solution) => {
        const known = { ...values, x: solution };
        return areEqual(evaluate(leftNode, known), evaluate(rightNode, known));
    });
}

/**
 * Vérifie une égalité entre deux membres que l'on sait calculer.
 *
 * @param {{text: string, results: number[]}} left Membre de gauche.
 * @param {{text: string, results: number[]}} right Membre de droite.
 * @param {WorkContext} context Question.
 * @param {Object<string, number>} values Lettres déjà connues.
 * @return {boolean|null} Vrai, faux, ou null si l'on ne peut pas trancher.
 */
function checkEquality(left, right, context, values) {
    if (left.results.every((result, index) => areEqual(result, right.results[index]))) {
        return true;
    }
    const isLeftUnknown = UNKNOWN_PATTERN.test(left.text);
    const isRightUnknown = UNKNOWN_PATTERN.test(right.text);
    if (!isLeftUnknown && !isRightUnknown) {
        const [first, second] = [left.results[0], right.results[0]];
        return Math.abs(first - second) <= ROUNDING * Math.abs(second) ? null : false;
    }
    const isSatisfied = hasExpectedSolution(left.text, right.text, context, values);
    if (isSatisfied !== null) {
        return isSatisfied;
    }
    const hasEquation = left.text.includes('x') || right.text.includes('x');
    const isIdentity = EXPRESSION_KINDS.includes(context.kind) || !hasEquation;
    return isLeftUnknown && isRightUnknown && isIdentity ? false : null;
}

/**
 * Vérifie une suite d'égalités, et retient la valeur des lettres qu'elle définit.
 *
 * @param {string[]} members Membres.
 * @param {WorkContext} context Question.
 * @param {Object<string, number>} values Lettres déjà connues, complétées au passage.
 * @return {boolean|null} Faux si une égalité est fausse, vrai si l'une au moins est vérifiée.
 */
function checkMembers(members, context, values) {
    const [name] = members;
    const isDefinition = /^(?:Δ|[a-wα-ω]|x_\d)$/.test(name) && !(name in values);
    const evaluated = (isDefinition ? members.slice(1) : members)
        .map((text) => ({ text, results: evaluateMember(text, context, values) }))
        .filter(({ results }) => results);
    const last = evaluated[evaluated.length - 1];
    if (isDefinition && last && !UNKNOWN_PATTERN.test(last.text)) {
        [values[name]] = last.results;
    }
    const checks = evaluated
        .slice(1)
        .map((member, index) => checkEquality(evaluated[index], member, context, values));
    if (checks.includes(false)) {
        return false;
    }
    return checks.includes(true) ? true : null;
}

/**
 * Vérifie un calcul écrit ligne à ligne.
 *
 * @param {string[]} lines Lignes tapées. Une ligne qui commence par « = » continue la précédente.
 * @param {WorkContext} context Question.
 * @return {Array<boolean|null>} Pour chaque ligne : vrai si elle est vérifiée, faux si elle est à
 *     revoir, null si l'on ne sait pas.
 */
export function checkLines(lines, context) {
    const values = {};
    let previousMember = '';
    return lines.map((line) => {
        const text = normalizeLine(line).trim();
        if (UNCHECKED_PATTERN.test(text)) {
            previousMember = '';
            return null;
        }
        const checks = text.split(LINK_PATTERN).map((part) => {
            const members = part.split('=').map((member) => member.trim());
            if (!members[0]) {
                members[0] = previousMember;
            }
            previousMember = members[members.length - 1];
            return checkMembers(members.filter(Boolean), context, values);
        });
        if (checks.includes(false)) {
            return false;
        }
        return checks.includes(true) ? true : null;
    });
}

/**
 * Tire la réponse d'une ligne : ce qui suit le dernier signe égal. Une ligne qui donne plusieurs
 * solutions les garde toutes.
 *
 * @param {string} kind Sorte de réponse.
 * @param {string} line Ligne.
 * @return {string} Réponse, vide si la ligne n'en est pas une : une équation, ou le calcul de Δ
 *     quand on attend des solutions.
 */
function extractAnswer(kind, line) {
    const parts = line.split(/;|\bou\b|\bet\b/).map((part) => part.trim());
    const isAnswer = ['set', 'interval'].includes(kind)
        ? parts.every((part) => !part.includes('=') || RESULT_PATTERN.test(normalizeLine(part)))
        : true;
    return isAnswer
        ? parts.map((part) => part.slice(part.lastIndexOf('=') + 1).trim()).join(' ; ')
        : '';
}

/**
 * Donne la réponse d'un calcul : la ligne en cours, sinon la dernière écrite. Deux solutions
 * écrites sur deux lignes, x1 = … puis x2 = …, sont réunies.
 *
 * @param {string} kind Sorte de réponse.
 * @param {string[]} lines Lignes écrites.
 * @param {string} current Ligne en cours.
 * @return {string} Réponse, vide s'il n'y en a pas encore.
 */
export function getWorkAnswer(kind, lines, current) {
    const written = [...lines, current].map((line) => line.trim()).filter(Boolean);
    if (!written.length) {
        return '';
    }
    const last = written[written.length - 1];
    if (kind === 'set') {
        const findSolution = (rank) =>
            written.filter((line) => normalizeLine(line).startsWith(`x_${rank}`)).pop();
        const [first, second] = [findSolution(1), findSolution(2)];
        if (first && second && [first, second].includes(last)) {
            return [first, second].map((line) => extractAnswer(kind, line)).join(' ; ');
        }
    }
    return extractAnswer(kind, last);
}
