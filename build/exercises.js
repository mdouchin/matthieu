/**
 * @file Lecture des questions, des problèmes et des démonstrations de data/.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import {
    applyTypography,
    getSection,
    readDocuments,
    readList,
    readParagraphs,
} from './markdown.js';

/** Champs d'un énoncé à nombres variables. */
const DRAW_FIELDS = ['draw', 'where', 'let'];

/** Champs d'une question qui ne s'écrivent qu'une fois. */
const SINGLE_FIELDS = [
    ...DRAW_FIELDS,
    'level',
    'sheet',
    'extra',
    'figure',
    'question',
    'expect',
    'answer',
    'hint',
    'about',
];

const REQUIRED_FIELDS = ['question', 'expect', 'answer', 'solution'];

/** Champs d'une formule à connaître qui sont des phrases. */
const FORMULA_TEXTS = ['name', 'question', 'note', 'situation', 'why', 'other', 'right', 'trap'];

/** Champs d'une formule que l'on peut écrire plusieurs fois. */
const FORMULA_LISTS = ['wrong', 'gap', 'fill', 'other', 'trap'];

/** Champs qui sont des phrases. */
const TEXT_FIELDS = ['question', 'hint', 'solution'];

const MIN_STEPS = 4;

/**
 * Garde les champs remplis d'un objet.
 *
 * @param {Object} fields Champs.
 * @param {string[]} names Noms des champs voulus.
 * @return {Object} Champs présents.
 */
function pickFields(fields, names) {
    return Object.fromEntries(
        names.filter((name) => fields[name]).map((name) => [name, fields[name]]),
    );
}

/**
 * Lit les champs d'une partie, écrits « - nom: valeur ».
 *
 * @param {string[]} lines Lignes.
 * @param {string} place Endroit, pour les messages.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object} Champs ; `wrong` est la liste des réponses fausses, et `solution` a une étape par
 *     ligne.
 */
function readFields(lines, place, problems) {
    const fields = { wrong: [] };
    for (const line of lines.filter(Boolean)) {
        const [, name, value] = line.match(/^- (\w+): (.+)$/) || [];
        if (name === 'wrong') {
            fields.wrong.push(value);
        } else if (name === 'solution') {
            fields.solution = fields.solution ? `${fields.solution}\n${value}` : value;
        } else if (!SINGLE_FIELDS.includes(name) || fields[name]) {
            problems.push(`${place} : ligne inconnue ou en double : ${line}`);
        } else {
            fields[name] = value;
        }
    }
    return fields;
}

/**
 * Prépare une question.
 *
 * @param {Object} fields Champs lus.
 * @param {string} place Endroit, pour les messages.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object} Question.
 */
function readQuestion(fields, place, problems) {
    for (const name of REQUIRED_FIELDS.filter((field) => !fields[field])) {
        problems.push(`${place} : le champ « ${name} » manque`);
    }
    if (!fields.wrong.length) {
        problems.push(`${place} : il faut au moins une réponse fausse (wrong)`);
    }
    const question = { ...pickFields(fields, ['figure', 'expect', 'answer']), wrong: fields.wrong };
    if (fields.expect === 'choice') {
        question.answer = applyTypography(question.answer || '');
        question.wrong = question.wrong.map(applyTypography);
    }
    for (const [name, text] of Object.entries(pickFields(fields, TEXT_FIELDS))) {
        question[name] = applyTypography(text);
    }
    return question;
}

/**
 * Lit des documents faits de questions : une partie par question, dont le titre est l'identifiant.
 *
 * @param {string} folder Dossier de data/.
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @param {function(Object, Object): Object} describe Donne les champs propres à ce dossier, à partir
 *     des champs de la question et de l'en-tête du fichier.
 * @return {Object[]} Exercices.
 */
function readSingleQuestions(folder, problems, describe) {
    return readDocuments(folder, problems).flatMap(({ place, fields: header, sections }) =>
        sections.map(({ title, lines }) => {
            const questionPlace = `${place}, ${title}`;
            const fields = readFields(lines, questionPlace, problems);
            return {
                id: title,
                ...describe(fields, header),
                ...pickFields(fields, DRAW_FIELDS),
                questions: [readQuestion(fields, questionPlace, problems)],
                place: questionPlace,
            };
        }),
    );
}

/**
 * Lit les questions courtes : un fichier par compétence.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Exercices.
 */
export function readQuestions(problems) {
    return readSingleQuestions('questions', problems, (fields, header) => ({
        type: 'question',
        skill: header.skill,
        level: fields.level,
        extra: fields.extra,
        sheet: fields.sheet || header.sheet,
    }));
}

/**
 * Lit les problèmes guidés : un fichier par problème, une partie par question.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Exercices.
 */
export function readProblems(problems) {
    return readDocuments('problems', problems).map(({ place, fields, title, intro, sections }) => ({
        ...pickFields(fields, ['id', 'skill', 'level', 'extra', 'sheet', 'figure', ...DRAW_FIELDS]),
        type: 'problem',
        title,
        text: readParagraphs(intro),
        questions: sections.map(({ lines }, index) => {
            const questionPlace = `${place}, question ${index + 1}`;
            const questionFields = readFields(lines, questionPlace, problems);
            return readQuestion(questionFields, questionPlace, problems);
        }),
        place,
    }));
}

/**
 * Lit les questions du bilan de départ de chaque chapitre.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Questions, avec la notion vérifiée.
 */
export function readChecks(problems) {
    return readSingleQuestions('checks', problems, (fields) => ({
        type: 'check',
        level: 'bases',
        about: applyTypography(fields.about || ''),
        sheet: fields.sheet || '',
    }));
}

/**
 * Lit les questions d'automatismes : un fichier par savoir-faire.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Questions.
 */
export function readAutomatisms(problems) {
    return readSingleQuestions('automatisms', problems, (fields, header) => ({
        type: 'automatism',
        skill: header.skill,
        level: 'bases',
        sheet: header.sheet || '',
    }));
}

/**
 * Lit les savoir-faire des automatismes : l'en-tête et le titre de chaque fichier.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Savoir-faire, avec leur méthode.
 */
export function readAutomatismSkills(problems) {
    return readDocuments('automatisms', problems).map(({ place, fields, title }) => {
        if (!fields.skill || !fields.method || !title) {
            problems.push(`${place} : il faut skill, method et un titre`);
        }
        const method = applyTypography(fields.method || '');
        return { id: fields.skill, name: title, method, place };
    });
}

/**
 * Lit les champs d'une formule.
 *
 * @param {string[]} lines Lignes « - nom: valeur ».
 * @return {Object} Champs ; ceux de FORMULA_LISTS sont des listes.
 */
function readFormulaFields(lines) {
    const fields = Object.fromEntries(FORMULA_LISTS.map((name) => [name, []]));
    for (const line of lines.filter(Boolean)) {
        const [, name, value = ''] = line.match(/^- (\w+): (.+)$/) || [];
        const content = FORMULA_TEXTS.includes(name) ? applyTypography(value) : value;
        if (FORMULA_LISTS.includes(name)) {
            fields[name].push(content);
        } else {
            fields[name] = content;
        }
    }
    return fields;
}

/**
 * Cherche ce qui manque à une formule.
 *
 * @param {Object} formula Formule lue.
 * @return {string[]} Problèmes, sans l'endroit.
 */
function inspectFormula(formula) {
    const required = ['sheet', 'note', ...(formula.question ? ['answer'] : ['name', 'left'])];
    const problems = required
        .filter((name) => !formula[name])
        .map((name) => `le champ « ${name} » manque`);
    if (!formula.wrong.length) {
        problems.push('il faut au moins une réponse fausse (wrong)');
    }
    if (formula.gap.length !== formula.fill.length) {
        problems.push('il faut un fill pour chaque gap');
    }
    return problems;
}

/**
 * Lit les formules à connaître par cœur. Une formule a un membre de gauche et une version à trou ;
 * une propriété, écrite avec `question`, se reconnaît seulement parmi des réponses.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Formules.
 */
export function readFormulas(problems) {
    return readDocuments('formulas', problems).flatMap(({ place, sections }) =>
        sections.map(({ title, lines }) => {
            const formula = {
                id: title,
                type: 'formula',
                level: 'bases',
                ...readFormulaFields(lines),
                place: `${place}, ${title}`,
            };
            problems.push(...inspectFormula(formula).map((text) => `${formula.place} : ${text}`));
            if (formula.question && formula.answer) {
                formula.answer = applyTypography(formula.answer);
                formula.wrong = formula.wrong.map(applyTypography);
            }
            return formula;
        }),
    );
}

/**
 * Lit les ordres acceptés d'une démonstration. Sans partie « Order », seul l'ordre écrit convient.
 *
 * @param {import('./markdown.js').MarkdownDocument} document Démonstration.
 * @param {number} stepCount Nombre d'étapes.
 * @return {number[][]} Ordres : rangs des étapes, à partir de 0.
 */
function readOrders(document, stepCount) {
    const section = document.sections.find(({ title }) => title === 'Order');
    if (!section) {
        return [Array.from({ length: stepCount }, (empty, index) => index)];
    }
    return readList(section.lines).map((order) => order.split(' ').map((rank) => Number(rank) - 1));
}

/**
 * Lit les démonstrations à remettre en ordre : un fichier par démonstration.
 *
 * @param {string[]} problems Problèmes trouvés, à compléter.
 * @return {Object[]} Exercices.
 */
export function readProofs(problems) {
    return readDocuments('proofs', problems).map((document) => {
        const { place, fields, title } = document;
        const steps = getSection(document, 'Steps', problems)
            .filter((line) => /^\d+\. /.test(line))
            .map((line) => readParagraphs([line.replace(/^\d+\. /, '')]));
        const orders = readOrders(document, steps.length);
        const isComplete = (order) =>
            order.length === steps.length && new Set(order).size === steps.length;
        if (steps.length < MIN_STEPS || !orders.every(isComplete)) {
            problems.push(
                `${place} : il faut au moins ${MIN_STEPS} étapes, toutes dans chaque ordre`,
            );
        }
        return {
            ...pickFields(fields, ['id', 'skill', 'level', 'sheet']),
            type: 'proof',
            title,
            statement: readParagraphs(getSection(document, 'Statement', problems)),
            steps,
            extras: readList(getSection(document, 'Extra', problems)),
            orders,
            comment: readParagraphs(getSection(document, 'Comment', problems)),
            place,
        };
    });
}
