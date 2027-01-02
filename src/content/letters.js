/**
 * @file Lettres utiles pour écrire une réponse : celles de l'exercice d'abord.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ANSWER_KINDS } from '../math/answer-kinds.js';
import { getChapter } from './chapters.js';

/** Touches de lettres que l'on peut montrer sur une rangée. */
const MAX_KEYS = 8;

/** Formules d'un texte, entre deux signes $. */
const FORMULA_PATTERN = /\$([^$]+)\$/g;

/**
 * Signes d'une formule qui ont leur touche : probabilités conditionnelles, images, lettres avec un
 * indice comme x_1 ou u_n, cos, sin, exp, l'exponentielle « e^ », événements, réunions, lettres avec ou sans prime.
 */
const LETTER_PATTERN =
    /(?:cos|sin|exp)(?=[(^])|e\^\(?|P_~?[A-Z]\(|[A-Zfghσ]'?\(|[a-zS]_(?:\d+|n|\(n[+-]\d+\))|~?[A-Z]|[∩∪]|[a-zα-ω]'?/g;

/** Point donné par ses coordonnées, comme A(2 ; 3) : ce n'est pas une image. */
const POINT_PATTERN = /[A-Z]\([^()]*;[^()]*\)/g;

/** Vecteurs, angles, normes et cardinaux : l'élève ne les tape pas. */
const GEOMETRY_PATTERN = /(?:vec|angle)\([^()]*\)|norm|Card/g;

/** Lettres ajoutées s'il reste de la place, quand le chapitre n'a pas les siennes. */
const DEFAULT_LETTERS = ['x1', 'x2', 'a', 'b', 'c', 'α', 'β', 'f('];

/** Touches déjà présentes ailleurs, ou inutiles : l'ensemble des solutions S, la fonction seule. */
const HIDDEN_KEYS = ['x', 'S', 'f', 'g'];

/** Ordre des touches : images et probabilités, événements, signes, lettres. */
const GROUPS = [/\($/, /^~?[A-Z]$/, /^[∩∪]$/, /./];

/**
 * Range les touches par sorte, puis par ordre alphabétique.
 *
 * @param {string[]} keys Touches.
 * @return {string[]} Touches rangées, sans répétition.
 */
export function sortKeys(keys) {
    const getRank = (key) => GROUPS.findIndex((pattern) => pattern.test(key));
    return [...new Set(keys)].sort(
        (first, second) => getRank(first) - getRank(second) || first.localeCompare(second),
    );
}

/**
 * Relève les lettres d'une formule.
 *
 * @param {string} formula Formule, sans signe $.
 * @return {string[]} Touches, comme « x1 », « f'( », « cos( » ou « ~A ».
 */
export function readLetters(formula) {
    return (formula.match(LETTER_PATTERN) || []).map((letter) =>
        letter
            .replace(/_(?=\d)/, '')
            .replace(/^(?:cos|sin|exp)$/, '$&(')
            .replace(/^e\^$/, 'e^('),
    );
}

/**
 * Relève les lettres de toutes les formules d'un texte.
 *
 * @param {string} text Texte.
 * @return {string[]} Touches.
 */
function readTextLetters(text) {
    return [...text.matchAll(FORMULA_PATTERN)].flatMap(([, formula]) =>
        readLetters(formula.replace(GEOMETRY_PATTERN, '').replace(POINT_PATTERN, '')),
    );
}

/**
 * Choisit les lettres à proposer pour une question : celles de l'énoncé, celles qu'il faut pour
 * cette sorte de réponse, celles de la correction, puis celles du chapitre.
 *
 * @param {import('./questions.js').Question} question Question.
 * @param {import('./exercises.js').Exercise} exercise Exercice.
 * @return {string[]} Touches.
 */
export function chooseLetters(question, exercise) {
    const { text = '' } = exercise;
    const { letters = DEFAULT_LETTERS, hasEvents = false } = getChapter(exercise.chapter) || {};
    // sans événements, une majuscule seule est un point ou une aire : on ne la tape pas
    const isUseful = (key) =>
        !HIDDEN_KEYS.includes(key) &&
        !letters.includes(`${key}_n`) && // le nom d'une suite, seul, ne s'écrit pas dans un calcul
        (hasEvents || !/^~?[A-Z]$/.test(key));
    const wanted = [
        ...readTextLetters(question.text),
        ...(ANSWER_KINDS[question.expect]?.letters || []),
        ...readTextLetters(question.solution),
        ...readTextLetters(text),
        ...letters,
    ];
    return sortKeys([...new Set(wanted)].filter(isUseful).slice(0, MAX_KEYS));
}
