/**
 * @file Énoncés à nombres variables : tirage des valeurs et remplacement dans les textes.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { evaluateText, isTrue } from './evaluate.js';
import {
    formatAngle,
    formatDecimal,
    formatNumber,
    formatQuadraticRoot,
    formatRemarkable,
    formatRoot,
} from './numbers.js';

/** Tirages essayés avant de renoncer. */
const MAX_ATTEMPTS = 20000;

/** Énoncé dont on ne peut pas tirer les valeurs, ou mal écrit. */
export class TemplateError extends Error {}

/**
 * Découpe un texte, sans couper à l'intérieur des accolades.
 *
 * @param {string} text Texte.
 * @param {string} separator Séparateur d'un caractère.
 * @return {string[]} Morceaux, sans espaces autour.
 */
function splitOutsideBraces(text, separator) {
    const parts = [''];
    let depth = 0;
    for (const character of text) {
        if (character === separator && depth === 0) {
            parts.push('');
            continue;
        }
        depth += { '{': 1, '}': -1 }[character] || 0;
        parts[parts.length - 1] += character;
    }
    return parts.map((part) => part.trim());
}

/**
 * Lit une liste de définitions, écrites « a = … ; b = … ».
 *
 * @param {string} text Définitions.
 * @return {Array<[string, string]>} Couples [lettre, définition].
 */
function readDefinitions(text) {
    return text
        .split(' ; ')
        .filter(Boolean)
        .map((definition) => {
            const match = definition.trim().match(/^([a-zA-Z]) = (.+)$/);
            if (!match) {
                throw new TemplateError(`définition mal écrite : ${definition}`);
            }
            return [match[1], match[2]];
        });
}

/**
 * Tire une valeur.
 *
 * @param {string} choices Intervalle d'entiers « -3..3 » ou liste « 1 | 2 | 5 ».
 * @param {function(): number} random Tirage au sort.
 * @return {number} Valeur.
 */
function drawValue(choices, random) {
    const range = choices.match(/^(-?\d+)\.\.(-?\d+)$/);
    if (range) {
        const [start, end] = range.slice(1).map(Number);
        return start + Math.floor(random() * (end - start + 1));
    }
    const values = choices.split(' | ').map((choice) => evaluateText(choice));
    return values[Math.floor(random() * values.length)];
}

/**
 * Tire les valeurs d'un énoncé, jusqu'à respecter ses conditions.
 *
 * @param {Object} template Énoncé.
 * @param {string} [template.draw] Valeurs à tirer : « a = 1..4 ; r = -5..5 ».
 * @param {string} [template.let] Valeurs qui s'en déduisent : « b = -a × r ».
 * @param {string} [template.where] Conditions à respecter : « r ≠ 0 ; r < s ».
 * @param {function(): number} random Tirage au sort.
 * @param {function(Object): (*|null)} build Construit le résultat ; null pour tirer de nouveau.
 * @return {*} Résultat de build().
 */
export function drawTemplate(template, random, build) {
    const drawn = readDefinitions(template.draw || '');
    const deduced = readDefinitions(template.let || '');
    const conditions = (template.where || '').split(' ; ').filter(Boolean);
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const values = {};
        for (const [name, choices] of drawn) {
            values[name] = drawValue(choices, random);
        }
        for (const [name, formula] of deduced) {
            values[name] = evaluateText(formula, values);
        }
        const isSuitable = conditions.every((condition) => isTrue(condition, values));
        const result = isSuitable ? build(values) : null;
        if (result) {
            return result;
        }
    }
    throw new TemplateError('aucun tirage ne convient');
}

/** Écritures particulières, sous la forme « {nom: valeurs} ». */
const DIRECTIVES = {
    if: (text, values) => {
        const [condition, positive, negative = ''] = splitOutsideBraces(text, '|');
        return fillTemplate(isTrue(condition, values) ? positive : negative, values);
    },
    dec: (text, values) => formatDecimal(evaluateText(text, values)),
    root: (text, values) => formatRoot(evaluateText(text, values)),
    // « {pi: 2/3} » écrit 2π/3 ; « {cos: 2/3} » et « {sin: 2/3} » donnent la valeur exacte à cet angle
    pi: (text, values) => formatAngle(evaluateText(text, values)),
    cos: (text, values) => formatRemarkable(Math.cos(Math.PI * evaluateText(text, values))),
    sin: (text, values) => formatRemarkable(Math.sin(Math.PI * evaluateText(text, values))),
    quad: (text, values) =>
        formatQuadraticRoot(...text.split(';').map((part) => evaluateText(part, values))),
};

/**
 * Remplace un repère par sa valeur.
 *
 * @param {string} content Contenu des accolades : un calcul ou une écriture particulière.
 * @param {Object<string, number>} values Valeurs tirées.
 * @return {string} Texte.
 */
function fillMark(content, values) {
    const match = content.match(/^(\w+): ([\s\S]+)$/);
    if (match && DIRECTIVES[match[1]]) {
        return DIRECTIVES[match[1]](match[2], values);
    }
    return formatNumber(evaluateText(content, values));
}

/**
 * Remplace les repères « {…} » d'un texte par leur valeur. « \{ » donne une vraie accolade.
 *
 * @param {string} text Texte.
 * @param {Object<string, number>} values Valeurs tirées.
 * @return {string} Texte complet.
 */
export function fillTemplate(text, values) {
    let result = '';
    let mark = '';
    let depth = 0;
    for (let i = 0; i < text.length; i++) {
        const character = text[i];
        if (character === '\\' && depth === 0) {
            result += character + text[i + 1];
            i++;
            continue;
        }
        if (character === '}') {
            depth--;
            if (depth === 0) {
                result += fillMark(mark, values);
                mark = '';
                continue;
            }
        }
        if (depth > 0) {
            mark += character;
        } else if (character !== '{') {
            result += character;
        }
        if (character === '{') {
            depth++;
        }
    }
    if (depth) {
        throw new TemplateError(`accolade non fermée : ${text}`);
    }
    return result;
}
