/**
 * @file Fiches de cours et liens avec les exercices.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { DATA } from 'matthieu:content';
import { removeAccents } from '../core/text.js';
import { writeText } from '../math/rich-text.js';
import { isFigure } from '../math/figure.js';
import { EXERCISES } from './exercises.js';

/**
 * @typedef {Object} Sheet Une fiche de cours.
 * @property {string} id Identifiant.
 * @property {string} chapter Chapitre.
 * @property {string} level Niveau.
 * @property {boolean} isExtra Vrai pour un approfondissement, au-delà du programme.
 * @property {string[]} skills Compétences liées.
 * @property {string} preview Formule ou figure montrée dans le menu.
 * @property {string} title Titre.
 * @property {string} reason Ce que l'on sait déjà, et la question à laquelle la leçon répond. Peut être
 *     vide.
 * @property {string} idea Idée principale.
 * @property {Array} blocks Tableaux, figures, titres, textes et règles.
 * @property {string[][]} examples Exemples [exemple, explication].
 * @property {string} trap Piège à éviter.
 */

/** Toutes les fiches, dans l'ordre du cours. */
export const SHEETS = DATA.sheets;

/**
 * Trouve une fiche par son identifiant.
 *
 * @param {string} id Identifiant.
 * @return {Sheet|undefined} La fiche.
 */
export function getSheet(id) {
    return SHEETS.find((sheet) => sheet.id === id);
}

/**
 * Trouve la fiche la plus utile pour un exercice.
 *
 * @param {import('./exercises.js').Exercise} exercise Exercice.
 * @return {Sheet|undefined} La fiche.
 */
export function findSheetForExercise(exercise) {
    return getSheet(exercise.sheet);
}

/** Exercices de chaque fiche, calculés une seule fois. */
const EXERCISES_BY_SHEET = new Map(SHEETS.map((sheet) => [sheet.id, []]));
for (const exercise of EXERCISES) {
    const exercises = EXERCISES_BY_SHEET.get(exercise.sheet);
    if (exercises) {
        exercises.push(exercise);
    }
}

/**
 * Donne les exercices liés à une fiche.
 *
 * @param {Sheet} sheet Fiche.
 * @return {import('./exercises.js').Exercise[]} Ses exercices.
 */
export function getSheetExercises(sheet) {
    return EXERCISES_BY_SHEET.get(sheet.id);
}

/**
 * Dit si des textes contiennent ce que l'on cherche, sans tenir compte des accents.
 *
 * @param {string[]} texts Textes.
 * @param {string} query Texte cherché.
 * @return {boolean} Vrai si le texte est trouvé, ou si la recherche est vide.
 */
function textsContain(texts, query) {
    const content = removeAccents(writeText(texts.join('\n')).replace(/\u00a0/g, ' '));
    return content.includes(removeAccents(query));
}

/**
 * Liste les textes de blocs, sans les figures.
 *
 * @param {Object[]} blocks Blocs.
 * @return {string[]} Textes.
 */
function listBlockTexts(blocks) {
    return blocks
        .filter(({ type }) => type !== 'figure')
        .flatMap((block) => (block.type === 'table' ? block.rows.flat() : [block.text]));
}

/**
 * Dit si une fiche contient un texte.
 *
 * @param {Sheet} sheet Fiche.
 * @param {string} query Texte cherché.
 * @return {boolean} Vrai si le texte est trouvé, ou si la recherche est vide.
 */
export function sheetContains(sheet, query) {
    const texts = [
        sheet.title,
        sheet.reason,
        sheet.idea,
        sheet.trap,
        ...listBlockTexts(sheet.blocks),
        ...sheet.examples.flat(),
    ];
    if (!isFigure(sheet.preview)) {
        texts.push(sheet.preview);
    }
    return textsContain(texts, query);
}

/**
 * @typedef {Object} BasicsPart Partie de l'aide-mémoire.
 * @property {string} title Titre.
 * @property {Object[]} blocks Tableaux, figures, textes et règles.
 */

/**
 * Aide-mémoire : ce qu'il faut savoir avant la première. Il ne compte pas comme une leçon.
 *
 * @type {BasicsPart[]}
 */
export const BASICS = DATA.basics;

/**
 * Cherche un texte dans l'aide-mémoire.
 *
 * @param {string} query Texte cherché.
 * @return {BasicsPart[]} Parties où il se trouve ; toutes, si la recherche est vide.
 */
export function findBasics(query) {
    return BASICS.filter(({ title, blocks }) =>
        textsContain([title, ...listBlockTexts(blocks)], query),
    );
}

/**
 * Liste les fiches d'un chapitre, dans l'ordre du cours.
 *
 * @param {string} chapter Chapitre.
 * @return {Sheet[]} Fiches.
 */
export function listChapterSheets(chapter) {
    return SHEETS.filter((sheet) => sheet.chapter === chapter);
}
