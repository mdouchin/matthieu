/**
 * @file Contrôle du contenu pédagogique.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { hasChapterIcon } from '../content/chapter-icons.js';
import { READY_CHAPTERS } from '../content/chapters.js';
import { AUTOMATISM_THEMES } from '../content/automatism-themes.js';
import { AUTOMATISM_SKILLS, listAutomatisms } from '../content/automatisms.js';
import { AUTOMATISMS, CHECKS, drawExercise, EXERCISES, FORMULAS } from '../content/exercises.js';
import { isProperty, listForms } from '../content/formulas.js';
import { isTypedQuestion, renderOption } from '../content/questions.js';
import { BASICS, getSheet, getSheetExercises, SHEETS } from '../content/sheets.js';
import { getGroupIndex, SKILL_GROUPS } from '../content/skills.js';
import { ALL_LEVELS, LEVELS } from '../core/constants.js';
import { checkAnswer } from '../math/answer.js';
import { ANSWER_STATUS } from '../math/number-sets.js';
import { renderText, writeText } from '../math/rich-text.js';
import { isFigure, renderFigure } from '../math/figure.js';
import { renderSolution } from '../math/solution.js';
import { splitMembers } from '../math/members.js';
import { areSameFormulas } from '../math/symbolic.js';
import { checkLines, hasUnknown } from '../math/work.js';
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
        (line) => splitMembers(line).length > 2 || !hasUnknown(line.replace(/x_/g, '')),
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
    const seenDraws = new Set(); // un exercice de cours, ou à peu de cas, se répète
    for (let seed = 1; seed <= DRAW_COUNT; seed++) {
        try {
            const { questions = [], text = '', figure } = drawExercise(exercise, seed);
            const key = JSON.stringify([questions, text, figure]);
            if (seenDraws.has(key)) {
                continue;
            }
            seenDraws.add(key);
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
 * Contrôle une formule : le trou rempli redonne la formule, et chaque piège en est différent.
 *
 * @param {import('../content/formulas.js').Formula} formula Formule.
 * @return {string[]} Problèmes trouvés.
 */
function checkFormula(formula) {
    const { id, sheet, answer, gap, fill, wrong, mistake } = formula;
    const problems = listForms(formula).flatMap((form) =>
        checkQuestion(drawExercise(formula, form).questions[0]),
    );
    if (!getSheet(sheet)) {
        problems.push('fiche inconnue');
    }
    if (!isProperty(formula)) {
        gap.forEach((text, rank) => {
            const isShort = /^(?:[\w√]'?|[+−×])$/.test(fill[rank]);
            const filled = text.replace('…', isShort ? fill[rank] : `(${fill[rank]})`);
            if (!areSameFormulas(filled, answer)) {
                problems.push(`le trou rempli ne redonne pas la formule : ${text}`);
            }
        });
        problems.push(
            ...[...wrong, ...(mistake ? [mistake] : [])]
                .filter((option) => areSameFormulas(option, answer))
                .map((option) => `piège égal à la formule : ${option}`),
        );
    }
    return problems.map((problem) => `${id} : ${problem}`);
}

/**
 * Contrôle une question de bilan, et la leçon vers laquelle elle renvoie.
 *
 * @param {import('../content/exercises.js').Exercise} check Question.
 * @return {string[]} Problèmes trouvés.
 */
function checkCheck(check) {
    const problems = checkDraws(check);
    if (!check.about || (check.sheet && !getSheet(check.sheet))) {
        problems.push('notion ou fiche inconnue');
    }
    return problems.map((problem) => `${check.id} : ${problem}`);
}

/**
 * Contrôle une question d'automatisme.
 *
 * @param {import('../content/exercises.js').Exercise} automatism Question.
 * @return {string[]} Problèmes trouvés.
 */
function checkAutomatism(automatism) {
    const problems = checkDraws(automatism);
    if (automatism.sheet && !getSheet(automatism.sheet)) {
        problems.push('fiche inconnue');
    }
    return problems.map((problem) => `${automatism.id} : ${problem}`);
}

/**
 * Contrôle les savoir-faire des automatismes : méthode lisible, thème connu, deux questions au
 * moins.
 *
 * @return {string[]} Problèmes trouvés.
 */
function checkAutomatismSkills() {
    return AUTOMATISM_SKILLS.flatMap(({ id, method, chapter }) => {
        const problems = [];
        try {
            renderText(method);
        } catch (error) {
            problems.push(error.message);
        }
        if (!AUTOMATISM_THEMES.some((theme) => theme.id === chapter)) {
            problems.push(`thème inconnu : ${chapter}`);
        }
        if (listAutomatisms({ skill: id }).length < 2) {
            problems.push('il faut au moins deux questions');
        }
        return problems.map((problem) => `${id} : ${problem}`);
    });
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
export function checkExercise(exercise) {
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
 * Liste les textes et les figures de blocs.
 *
 * @param {Object[]} blocks Blocs.
 * @return {string[]} Textes.
 */
function listBlockTexts(blocks) {
    return blocks.flatMap((block) => (block.type === 'table' ? block.rows.flat() : block.text));
}

/**
 * Contrôle que des formules et des figures s'affichent.
 *
 * @param {string[]} texts Textes.
 * @param {string} place Endroit, pour le message.
 * @return {string[]} Problèmes trouvés.
 */
function checkTexts(texts, place) {
    try {
        texts.forEach((text) => (isFigure(text) ? renderFigure(text) : renderText(text)));
        return [];
    } catch (error) {
        return [`${place} : ${error.message}`];
    }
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
        sheet.reason,
        sheet.idea,
        sheet.trap,
        ...sheet.examples.flat(),
        ...listBlockTexts(sheet.blocks),
    ];
    return checkTexts(texts, `fiche ${sheet.id}`);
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
            ({ type, chapter, isExtra }) => type === 'problem' && chapter === id && !isExtra,
        );
        return problems.length < EXAM_PARTS.problemes.exerciseCount;
    }).map(({ name }) => `pas assez de problèmes : ${name}`);
    return [...poorTests, ...poorChapters];
}

/**
 * Contrôle qu'un chapitre annoncé comme prêt a tout ce que montre son parcours.
 *
 * @param {import('../content/chapters.js').Chapter} chapter Chapitre.
 * @return {string[]} Problèmes trouvés.
 */
function checkChapter({ id, name }) {
    const isHere = (item) => item.chapter === id;
    const sheets = SHEETS.filter(isHere);
    const needs = {
        'une icône (chapter-icons.js)': hasChapterIcon(id),
        'des compétences (skills.js)': SKILL_GROUPS.some(isHere),
        'des fiches': sheets.length > 0,
        'des formules': FORMULAS.some(isHere),
        'un bilan de départ': CHECKS.some(isHere),
        'une démonstration': EXERCISES.some((item) => isHere(item) && item.type === 'proof'),
    };
    const missing = Object.keys(needs).filter((need) => !needs[need]);
    const emptySheets = sheets.filter((sheet) => !getSheetExercises(sheet).length);
    return [
        ...missing.map((need) => `${name} : il manque ${need}`),
        ...emptySheets.map((sheet) => `fiche ${sheet.id} : aucun exercice`),
    ];
}

/**
 * Contrôle tout le contenu pédagogique.
 *
 * @return {string[]} Problèmes trouvés, vide si tout est bon.
 */
export function checkContent() {
    return [
        ...READY_CHAPTERS.flatMap(checkChapter),
        ...checkCollections(),
        ...EXERCISES.flatMap(checkExercise),
        ...FORMULAS.flatMap(checkFormula),
        ...CHECKS.flatMap(checkCheck),
        ...AUTOMATISMS.flatMap(checkAutomatism),
        ...checkAutomatismSkills(),
        ...SHEETS.flatMap(checkSheet),
        ...BASICS.flatMap(({ title, blocks }) => checkTexts(listBlockTexts(blocks), title)),
    ];
}
