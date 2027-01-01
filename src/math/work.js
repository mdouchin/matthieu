/**
 * @file Calcul écrit ligne à ligne : vérification des égalités, et réponse à en tirer.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { readSet } from './number-sets.js';
import { areEqual, evaluate } from './evaluate.js';
import { parseExpression } from './parser.js';
import { findConclusion, getLinkedFormula, isProse, removeUnit } from './prose.js';
import { SAMPLES } from './samples.js';
import { describeTerms, normalizeTerms } from './sequences.js';
import { FormulaError, normalizeFormula } from './tokenizer.js';

/**
 * Réponses qui sont une expression en x : deux écritures doivent y être égales pour tout x, et une
 * lettre seule, comme b = 3, n'en est qu'un coefficient.
 */
const EXPRESSION_KINDS = ['expanded', 'factored', 'canonical', 'function', 'line', 'sequence'];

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
const TARGET_PATTERNS = { function: /^[^uv]'\(x\)$/, line: /^$/, sequence: /^$/ };

/** Nom de la fonction cherchée pour les autres réponses. */
const DEFAULT_TARGET = /^[a-zA-Z]\(x\)$/;

/** Lettres qui n'ont pas de valeur fixe : x, h dans un taux de variation, et le rang n. */
const UNKNOWN_PATTERN = /[xhn]/;

/** Terme de rang variable, seul : il porte un nom, on ne le calcule pas. */
const LONE_TERM = /^[a-zA-Z]_(?:n|\([^()]*\))$/;

/**
 * @typedef {Object} WorkContext Ce que l'on sait de la question.
 * @property {string} kind Sorte de réponse (voir answer.js).
 * @property {string} [expected] Réponse attendue ; sans elle, seules les identités sont vérifiées.
 */

/**
 * Écrit une ligne avec les signes attendus : x1 devient x₁, et un devient uₙ.
 *
 * @param {string} text Ligne tapée.
 * @return {string} Ligne normalisée.
 */
export function normalizeLine(text) {
    return normalizeTerms(normalizeFormula(text).replace(/\bx([0-2])\b/g, 'x_$1'));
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
    if (LONE_TERM.test(member)) {
        return null;
    }
    const isExpression = EXPRESSION_KINDS.includes(kind);
    const target = TARGET_PATTERNS[kind] || DEFAULT_TARGET;
    const source = target.test(member) && isExpression && expected ? expected : member;
    try {
        const node = parseExpression(source);
        const results = SAMPLES.map((sample) =>
            evaluate(node, { ...sample, ...values, x: sample.x }),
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
    if (describeTerms(left.text) !== describeTerms(right.text)) {
        return null; // v_n et u_n sont liées par l'énoncé : on ne peut pas trancher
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
    const isDefinition = /^(?:Δ|[a-wα-ω]|[a-zS]_\d+)$/.test(name) && !(name in values);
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
 * Vérifie un calcul écrit ligne à ligne. Une phrase n'est pas jugée, sauf « donc » suivi d'un calcul.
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
        const formula = isProse(line) ? getLinkedFormula(line) : line;
        const text = normalizeLine(formula).trim();
        if (!text || UNCHECKED_PATTERN.test(text)) {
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
 * Écrit une probabilité toujours de la même façon, pour la chercher dans un énoncé.
 *
 * @param {string} text Texte.
 * @return {string} Texte sans espaces, où PA(B) devient P_A(B).
 */
function normalizeProbability(text) {
    return normalizeFormula(text)
        .replace(/\s/g, '')
        .replace(/P(~?[A-Z])\(/g, 'P_$1(');
}

/**
 * Dit si une ligne calcule autre chose que ce que demande la question : une autre probabilité,
 * comme « P(dame) = 1/13 », ou un coefficient, comme « b = -6 », quand on attend une expression
 * en x. C'est sans doute une étape.
 *
 * @param {string} line Ligne.
 * @param {string} question Énoncé.
 * @param {string} [kind] Sorte de réponse attendue.
 * @return {string} Nom de ce qui est calculé, vide si la ligne peut être la réponse.
 */
export function findStepName(line, question, kind = '') {
    if (isProse(line)) {
        return findStepName(findConclusion(line, kind), question, kind);
    }
    const [, letter] = line.match(/^\s*([a-wzα-ω]|[a-zS]_?\d+)\s*=/) || [];
    if (letter && EXPRESSION_KINDS.includes(kind)) {
        return letter;
    }
    const [, name = ''] = line.match(/^\s*(P[^=]*\([^=]*\))\s*=/i) || [];
    const isAsked = normalizeProbability(question).includes(normalizeProbability(name));
    return isAsked ? '' : name.trim();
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
        ? parts
              .map((part) => part.slice(part.lastIndexOf('=') + 1).trim())
              .map((part) => (kind === 'number' ? removeUnit(part) : part))
              .join(' ; ')
        : '';
}

/**
 * Donne la réponse d'un calcul : la ligne en cours, sinon la dernière écrite. Deux solutions
 * écrites sur deux lignes, x1 = … puis x2 = …, sont réunies. D'une phrase, on garde le calcul final.
 *
 * @param {string} kind Sorte de réponse.
 * @param {string[]} lines Lignes écrites.
 * @param {string} current Ligne en cours.
 * @return {string} Réponse, vide s'il n'y en a pas encore.
 */
export function getWorkAnswer(kind, lines, current) {
    const isPhrase = (line) => kind !== 'formula' && isProse(line);
    const written = [...lines, current]
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => (isPhrase(line) ? findConclusion(line, kind) : line));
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
