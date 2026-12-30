/**
 * @file Contrôle du contenu pédagogique.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { READY_CHAPTERS } from '../content/chapters.js';
import { drawExercise, EXERCISES } from '../content/exercises.js';
import { isTypedQuestion, renderOption } from '../content/questions.js';
import { getSheet, SHEETS } from '../content/sheets.js';
import { getGroupIndex } from '../content/skills.js';
import { ALL_LEVELS, LEVELS } from '../core/constants.js';
import { ANSWER_STATUS, checkAnswer } from '../math/answer.js';
import { renderText, writeText } from '../math/display.js';
import { isFigure, renderFigure } from '../math/figure.js';
import { renderSolution } from '../math/solution.js';
import { checkLines } from '../math/work.js';
import { EXAM_PARTS } from './exam-parts.js';
import { buildTest, getTestLength } from './test-builder.js';
import { getTestName } from './test-results.js';

/** Tirages contrôlés pour chaque exercice. */
const DRAW_COUNT = 40;

/** Sortes de réponses permises dans le champ « expect », en plus de celles que l'on tape. */
const CHOICE = 'choice';

/** Signes d'un énoncé mal rempli. */
const BROKEN_TEXT = /undefined|NaN|\$|\{if|Infinity/;

/**
 * Affiche une solution et vérifie chacune de ses égalités par le calcul.
 *
 * @param {string} solution Solution, une étape par ligne.
 * @return {string[]} Problèmes trouvés.
 */
function checkSolution(solution) {
    renderSolution(solution);
    const calculations = solution
        .split('\n')
        .filter((line) => /^\$[^$]+\$$/.test(line))
        .map((line) => line.slice(1, -1));
    // seules comptent les suites d'au moins trois membres, et celles qui n'ont pas d'inconnue
    const chains = calculations.filter(
        (line) => line.split('=').length > 2 || !/x(?!_)/.test(line),
    );
    const results = checkLines(chains, { kind: 'expanded' });
    return chains
        .filter((line, index) => results[index] === false)
        .map((line) => `égalité fausse dans la solution : ${line}`);
}

/**
 * Contrôle une question dont les nombres sont tirés.
 *
 * @param {import('../content/questions.js').Question} question Question.
 * @return {string[]} Problèmes trouvés.
 */
function checkQuestion(question) {
    const problems = [];
    const { expect, options, figure } = question;
    for (const text of [question.text, question.hint, question.solution]) {
        renderText(text);
        if (BROKEN_TEXT.test(writeText(text))) {
            problems.push(`texte mal rempli : ${text}`);
        }
    }
    problems.push(...checkSolution(question.solution));
    options.forEach((option) => renderOption(question, option));
    if (figure) {
        renderFigure(figure);
    }
    if (!isTypedQuestion(question)) {
        return expect === CHOICE ? problems : [...problems, `réponse « ${expect} » inconnue`];
    }
    const [answer] = options;
    if (checkAnswer(expect, answer, answer) !== ANSWER_STATUS.CORRECT) {
        problems.push(`la réponse attendue est refusée : ${answer}`);
    }
    return problems;
}

/**
 * Tire un exercice de nombreuses fois et contrôle chaque question.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {string[]} Problèmes trouvés, sans répétition.
 */
function checkDraws(exercise) {
    const problems = new Set();
    for (let seed = 1; seed <= DRAW_COUNT; seed++) {
        try {
            const { questions = [], text = '', figure } = drawExercise(exercise, seed);
            renderText(text);
            if (figure) {
                renderFigure(figure);
            }
            questions.flatMap(checkQuestion).forEach((problem) => problems.add(problem));
        } catch (error) {
            problems.add(error.message);
        }
    }
    return [...problems].slice(0, 3);
}

/**
 * Contrôle les textes d'une démonstration.
 *
 * @param {import('../content/exercises.js').Exercise} proof Démonstration.
 * @return {string[]} Problèmes trouvés.
 */
function checkProof({ statement, steps, extras, comment }) {
    try {
        [statement, ...steps, ...extras, comment].forEach(renderText);
        return [];
    } catch (error) {
        return [error.message];
    }
}

/**
 * Contrôle un exercice.
 *
 * @param {import('../content/exercises.js').Exercise} exercise Exercice.
 * @return {string[]} Problèmes trouvés.
 */
function checkExercise(exercise) {
    const problems = exercise.type === 'proof' ? checkProof(exercise) : checkDraws(exercise);
    if (getGroupIndex(exercise.skill) < 0) {
        problems.push('compétence inconnue');
    }
    if (!getSheet(exercise.sheet)) {
        problems.push('fiche inconnue');
    }
    return problems.map((problem) => `${exercise.id} : ${problem}`);
}

/**
 * Contrôle les formules et les figures d'une fiche.
 *
 * @param {import('../content/sheets.js').Sheet} sheet Fiche.
 * @return {string[]} Problèmes trouvés.
 */
function checkSheet(sheet) {
    const texts = [
        sheet.preview,
        sheet.idea,
        sheet.trap,
        ...sheet.examples.flat(),
        ...sheet.blocks.flatMap((block) =>
            block.type === 'table' ? block.rows.flat() : block.text,
        ),
    ];
    try {
        texts.forEach((text) => (isFigure(text) ? renderFigure(text) : renderText(text)));
        return [];
    } catch (error) {
        return [`fiche ${sheet.id} : ${error.message}`];
    }
}

/**
 * Contrôle qu'il y a assez d'exercices pour les tests et pour le devoir de chaque chapitre.
 *
 * @return {string[]} Problèmes trouvés.
 */
function checkCollections() {
    const poorTests = READY_CHAPTERS.flatMap(({ id, name }) =>
        [...LEVELS, ALL_LEVELS]
            .filter((level) => buildTest(level, id).length !== getTestLength(level))
            .map((level) => `pas assez de questions : ${getTestName(level)}, ${name}`),
    );
    const poorChapters = READY_CHAPTERS.filter(({ id }) => {
        const problems = EXERCISES.filter(
            ({ type, chapter }) => type === 'problem' && chapter === id,
        );
        return problems.length < EXAM_PARTS.problemes.exerciseCount;
    }).map(({ name }) => `pas assez de problèmes : ${name}`);
    return [...poorTests, ...poorChapters];
}

/**
 * Contrôle tout le contenu pédagogique.
 *
 * @return {string[]} Problèmes trouvés, vide si tout est bon.
 */
export function checkContent() {
    return [
        ...checkCollections(),
        ...EXERCISES.flatMap(checkExercise),
        ...SHEETS.flatMap(checkSheet),
    ];
}
