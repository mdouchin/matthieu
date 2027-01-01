/**
 * @file Formules à connaître par cœur, sous trois formes de plus en plus exigeantes.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { readLetters, sortKeys } from './letters.js';

/**
 * Formes d'une formule : la reconnaître parmi des pièges, compléter un trou, l'écrire en entier,
 * trouver l'erreur d'un élève, ou l'appliquer à une phrase avec d'autres lettres. Le numéro suit
 * l'identifiant dans un repère, comme « fo-de-14#3 ». Pour un trou, les dizaines donnent son rang :
 * « fo-de-14#12 » est le deuxième.
 */
export const FORMULA_FORMS = { RECOGNISE: 1, FILL: 2, WRITE: 3, SPOT: 4, SITUATION: 5 };

/**
 * @typedef {Object} FormulaFields Champs propres à une formule ou à une propriété de data/.
 * @property {string} name Nom.
 * @property {string} left Membre de gauche.
 * @property {string} [sign] Signe entre les deux membres ; « = » par défaut.
 * @property {string} answer Membre de droite, ou bonne réponse d'une propriété.
 * @property {string[]} wrong Pièges.
 * @property {string} [question] Question d'une propriété, qui se dit en mots.
 * @property {string[]} gap Formule avec un trou, noté « … ».
 * @property {string[]} fill Contenu de chaque trou.
 * @property {string} [mistake] Formule fausse, avec `why` et `other` : l'erreur, et d'autres motifs.
 * @property {string} [situation] Phrase où l'appliquer, avec `right` et `trap` : les réponses.
 * @property {string} note Explication.
 */

/** @typedef {import('./exercises.js').Exercise & FormulaFields} Formula Formule ou propriété. */

/** Signes proposés quand le trou est un signe. */
const SIGNS = ['+', '−', '×'];

/**
 * Écrit une égalité.
 *
 * @param {Formula} formula Formule.
 * @param {string} right Membre de droite.
 * @return {string} Formule entre deux signes $.
 */
export function writeEquality({ left, sign = '=' }, right) {
    return `$${left} ${sign} ${right}$`;
}

/**
 * Liste les lettres utiles pour écrire une formule. On ajoute celles des pièges et du membre de
 * gauche : les touches ne doivent pas donner la réponse.
 *
 * @param {Formula} formula Formule.
 * @return {string[]} Touches, sans répétition.
 */
function listLetters({ left, answer, wrong }) {
    return sortKeys([left, answer, ...wrong].flatMap(readLetters));
}

/**
 * Dit si une formule ne se demande que sous forme de choix : c'est une propriété, en mots.
 *
 * @param {import('./exercises.js').Exercise} formula Formule lue dans data/.
 * @return {boolean} Vrai si elle ne s'écrit pas.
 */
export function isProperty(formula) {
    return Boolean(formula.question);
}

/**
 * Liste les formes possibles d'une formule, selon ce qui est écrit dans data/.
 *
 * @param {Formula} formula Formule.
 * @return {number[]} Numéros des formes, avec un numéro par trou.
 */
export function listForms(formula) {
    const { gap, mistake, situation } = formula;
    const { RECOGNISE, FILL, WRITE, SPOT, SITUATION } = FORMULA_FORMS;
    if (isProperty(formula)) {
        return [FILL]; // une propriété n'a qu'une question, toujours la même
    }
    return [
        RECOGNISE,
        WRITE,
        ...gap.map((text, rank) => rank * 10 + FILL),
        ...(mistake ? [SPOT] : []),
        ...(situation ? [SITUATION] : []),
    ];
}

/** Question de chaque forme. */
const BUILDERS = {
    [FORMULA_FORMS.RECOGNISE]: (formula) => ({
        text: `${formula.name}. Quelle est la bonne formule ?`,
        expect: 'choice',
        options: [formula.answer, ...formula.wrong].map((right) => writeEquality(formula, right)),
    }),
    [FORMULA_FORMS.FILL]: (formula, rank) => {
        const text = `${formula.name}. Complétez\u00a0: ${writeEquality(formula, formula.gap[rank])}`;
        const fill = formula.fill[rank];
        return SIGNS.includes(fill)
            ? {
                  text,
                  expect: 'choice',
                  options: [fill, ...SIGNS.filter((sign) => sign !== fill)],
              }
            : { text, expect: 'formula', options: [fill], letters: listLetters(formula) };
    },
    [FORMULA_FORMS.WRITE]: (formula) => ({
        text: `${formula.name}. Écrivez la formule\u00a0: ${writeEquality(formula, '…')}`,
        expect: 'formula',
        options: [formula.answer],
        letters: listLetters(formula),
    }),
    [FORMULA_FORMS.SPOT]: (formula) => ({
        text: `${formula.name}. Un élève écrit\u00a0: ${writeEquality(formula, formula.mistake)}. Quelle est son erreur ?`,
        expect: 'choice',
        options: [formula.why, ...formula.other],
    }),
    [FORMULA_FORMS.SITUATION]: ({ situation, right, trap }) => ({
        text: situation,
        expect: 'choice',
        options: [right, ...trap],
    }),
};

/**
 * Crée la question qui interroge sur une formule.
 *
 * @param {Formula} formula Formule lue dans data/.
 * @param {number} number Forme (voir FORMULA_FORMS), avec le rang du trou.
 * @return {import('./questions.js').Question} Question.
 */
export function buildFormulaQuestion(formula, number) {
    const { question, answer, wrong, note } = formula;
    const common = { figure: '', hint: '' };
    if (isProperty(formula)) {
        const options = [answer, ...wrong];
        return { ...common, text: question, expect: 'choice', options, solution: note };
    }
    const solution = `${writeEquality(formula, answer)}\n${note}`;
    return { ...common, ...BUILDERS[number % 10](formula, Math.floor(number / 10)), solution };
}
