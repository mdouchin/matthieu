/**
 * @file Affichage d’une formule, en HTML et en texte simple.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { escapeHtml } from '../core/text.js';
import { parseExpression, parseRow, ungroup } from './parser.js';
import { tidy } from './tidy.js';

const THIN_SPACE = '\u2009';

/** Longueur jusqu'à laquelle une expression ne se coupe pas en fin de ligne. */
const MAX_UNBROKEN_LENGTH = 18;

/** Empêche d'aller à la ligne entre une formule et la ponctuation qui la suit. */
const WORD_JOINER = '\u2060';

/** Signes collés à ce qui les suit ou les précède : crochets et accolades. */
const TIGHT_SYMBOLS = ['[', ']', '\\{', '\\}', '|', '%'];

/** Signes suivis d'un espace, mais collés à ce qui précède. */
const SEPARATORS = [';', ':'];

/** Noms qui sont des signes : un trou à remplir, et les termes que l'on n'écrit pas tous. */
const LONE_SIGNS = { '…': '<span class="gap">…</span>', '⋯': '…' };

/** Signes que l'on sait écrire en indice. */
const SUBSCRIPTS = { ...'₀₁₂₃₄₅₆₇₈₉', n: 'ₙ', '+': '₊', '-': '₋' };

/** Signes qui changent dans la page. */
const HTML_SIGNS = { '<': '&lt;', '>': '&gt;', '-': '−', '\\{': '{', '\\}': '}', '%': '\u00a0%' };

/**
 * Écrit un signe.
 *
 * @param {string} sign Signe.
 * @return {string} HTML.
 */
function renderSign(sign) {
    return HTML_SIGNS[sign] || sign;
}

/**
 * Écrit un nom : une lettre en italique, avec son indice.
 *
 * @param {string} name Nom, par exemple « x_1 ».
 * @return {string} HTML.
 */
function renderName(name) {
    if (name.startsWith('~')) {
        return `<span class="opposite">${name.slice(1)}</span>`;
    }
    const [letter, index] = name.replace("'", '′').split('_');
    const letterHtml = /[a-zα-ω]/.test(letter) && letter !== 'π' ? `<i>${letter}</i>` : letter;
    if (!index) {
        return letterHtml;
    }
    const isCalculation = index.startsWith('(');
    const indexHtml = isCalculation
        ? renderNode(tidy(parseExpression(index.slice(1, -1))))
        : renderName(index);
    return `${letterHtml}<sub>${indexHtml}</sub>`;
}

/**
 * Dit s'il faut écrire le signe × entre deux facteurs.
 *
 * @param {{isExplicit: boolean, node: Object}} factor Second facteur.
 * @return {boolean} Vrai si le signe est écrit, ou si l'on lirait un seul nombre sans lui.
 */
function needsTimes({ isExplicit, node }) {
    const start = node.type === 'power' ? node.base : node;
    return isExplicit || start.type === 'number';
}

/** HTML de chaque sorte d'élément. */
const HTML_RENDERERS = {
    number: ({ value }) => value,
    name: ({ name }) => LONE_SIGNS[name] || renderName(name),
    sum: ({ terms }) =>
        terms
            .map(({ sign, node }, index) => {
                const space = index ? ' ' : '';
                const signHtml = index || sign !== '+' ? `${space}${renderSign(sign)}${space}` : '';
                return signHtml + renderNode(node);
            })
            .join(''),
    product: ({ factors }) =>
        factors
            .map((factor, index) => {
                const times = index && needsTimes(factor) ? ' × ' : '';
                return times + renderNode(factor.node);
            })
            .join(''),
    fraction: ({ top, bottom }) =>
        `<span class="frac"><span>${renderNode(ungroup(top))}</span><span>${renderNode(ungroup(bottom))}</span></span>`,
    power: ({ base, exponent }) => `${renderNode(base)}<sup>${renderNode(exponent)}</sup>`,
    negative: ({ node }) => `−${renderNode(node)}`,
    root: ({ node }) => `<span class="root"><span>${renderNode(node)}</span></span>`,
    group: ({ node }) => {
        const isTall = node.type === 'fraction' || /class="frac"/.test(renderNode(node));
        return `<span class="${isTall ? 'par tall' : 'par'}">${renderNode(node)}</span>`;
    },
    events: ({ operator, left, right }) =>
        `${renderNode(left)}\u00a0${operator}\u00a0${renderNode(right)}`,
    prime: ({ node }) => `${renderNode(node)}′`,
    call: ({ name, args }) => {
        const html = `${renderName(name)}<span class="par">${args.map(renderNode).join(' ; ')}</span>`;
        return name.startsWith('P_') ? `<span class="expr">${html}</span>` : html;
    },
};

/**
 * Écrit un calcul en HTML.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre simplifié.
 * @return {string} HTML.
 */
function renderNode(node) {
    return HTML_RENDERERS[node.type](node);
}

/**
 * Écrit un nom en texte simple : x₁, uₙ₊₁, ou « non A » pour un événement contraire.
 *
 * @param {string} name Nom.
 * @return {string} Texte.
 */
function writeName(name) {
    const [letter, index = ''] = name.replace('⋯', '…').replace('~', 'non ').split('_');
    const signs = [...index.replace(/[()\s]/g, '')];
    const isSmall = signs.every((sign) => sign in SUBSCRIPTS);
    return letter + (isSmall ? signs.map((sign) => SUBSCRIPTS[sign]).join('') : index);
}

/** Texte de chaque sorte d'élément. */
const TEXT_WRITERS = {
    number: ({ value }) => value,
    name: ({ name }) => writeName(name),
    sum: ({ terms }) =>
        terms
            .map(({ sign, node }, index) => {
                const space = index ? ' ' : '';
                const signText = index || sign !== '+' ? `${space}${sign}${space}` : '';
                return signText + writeNode(node);
            })
            .join(''),
    product: ({ factors }) =>
        factors
            .map((factor, index) => {
                const times = index && needsTimes(factor) ? ' × ' : '';
                const isFraction = factor.node.type === 'fraction';
                return (
                    times + (isFraction ? `(${writeNode(factor.node)})` : writeNode(factor.node))
                );
            })
            .join(''),
    fraction: ({ top, bottom }) => `${writeFractionPart(top)}/${writeFractionPart(bottom)}`,
    power: ({ base, exponent }) => {
        const text = writeNode(exponent);
        const isShort = ['number', 'name'].includes(exponent.type);
        return (
            writeNode(base) + ({ 2: '²', 3: '³' }[text] || (isShort ? `^${text}` : `^(${text})`))
        );
    },
    negative: ({ node }) => `-${writeNode(node)}`,
    root: ({ node }) =>
        ['number', 'name'].includes(node.type) ? `√${writeNode(node)}` : `√(${writeNode(node)})`,
    group: ({ node }) => `(${writeNode(node)})`,
    events: ({ operator, left, right }) => `${writeNode(left)} ${operator} ${writeNode(right)}`,
    prime: ({ node }) => `${writeNode(node)}'`,
    call: ({ name, args }) => `${name}(${args.map(writeNode).join(' ; ')})`,
};

/**
 * Écrit un calcul sur une ligne de texte.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre simplifié.
 * @return {string} Texte, que l'on peut relire avec parseExpression().
 */
function writeNode(node) {
    return TEXT_WRITERS[node.type](node);
}

/**
 * Écrit le haut ou le bas d'un quotient, entre parenthèses si besoin.
 *
 * @param {import('./parser.js').FormulaNode} node Élément.
 * @return {string} Texte.
 */
function writeFractionPart(node) {
    const content = ungroup(node);
    const isShort = ['number', 'name', 'root', 'power', 'call'].includes(content.type);
    return isShort ? writeNode(content) : `(${writeNode(content)})`;
}

/**
 * Assemble les calculs et les signes d'une ligne.
 *
 * @param {string} text Ligne de maths.
 * @param {function(Object): string} writeExpression Écriture d'un calcul simplifié.
 * @param {function(string): string} writeSign Écriture d'un signe.
 * @return {string} Ligne assemblée.
 */
function assembleRow(text, writeExpression, writeSign) {
    return parseRow(text)
        .map(({ symbol, node }) => {
            if (!symbol) {
                return writeExpression(tidy(node));
            }
            const sign = writeSign(symbol);
            if (TIGHT_SYMBOLS.includes(symbol)) {
                return sign;
            }
            return SEPARATORS.includes(symbol) ? `${THIN_SPACE}${sign} ` : ` ${sign} `;
        })
        .join('')
        .trim();
}

/**
 * Affiche un calcul, d'un seul tenant s'il est court.
 *
 * @param {import('./parser.js').FormulaNode} node Arbre simplifié.
 * @return {string} HTML.
 */
function renderExpression(node) {
    const isShort = writeNode(node).length <= MAX_UNBROKEN_LENGTH;
    return isShort ? `<span class="expr">${renderNode(node)}</span>` : renderNode(node);
}

/**
 * Affiche une ligne de maths. Les lecteurs d'écran lisent la version en texte simple.
 *
 * @param {string} text Ligne, par exemple « f(x) = 2x^2 - 3 ».
 * @return {string} HTML.
 */
export function renderFormula(text) {
    const html = assembleRow(text, renderExpression, renderSign);
    const isShort = writeFormula(text).length <= MAX_UNBROKEN_LENGTH;
    const plain = writeFormula(text).replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<span class="math ${isShort ? 'expr' : ''}"><span class="sr">${plain}</span><span aria-hidden="true">${html}</span></span>`;
}

/**
 * Écrit une ligne de maths en texte simple.
 *
 * @param {string} text Ligne.
 * @return {string} Texte.
 */
export function writeFormula(text) {
    return assembleRow(text, writeNode, (sign) => sign.replace('\\', ''));
}

/** Formule entre deux signes $, ou code Python entre deux accents graves. */
const MARKED_PARTS = /(\$[^$]+\$|`[^`]+`)/;

/**
 * Affiche un morceau de texte sans formule : du code, ou des mots avec du gras. Un nombre ne se
 * sépare pas de son unité en fin de ligne.
 *
 * @param {string} part Morceau.
 * @return {string} HTML.
 */
function renderWords(part) {
    return part.startsWith('`')
        ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
        : part.replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/(\d) ([%€])/g, '$1\u00a0$2');
}

/**
 * Remplace les formules d'un texte, écrites entre deux signes $.
 *
 * @param {string} text Texte.
 * @param {function(string): string} convert Écriture d'une formule.
 * @return {string} Texte converti.
 */
function replaceFormulas(text, convert) {
    return text.replace(/\$([^$]+)\$/g, (match, formula) => convert(formula));
}

/**
 * Affiche un texte : les formules entre $, le gras entre astérisques, le code entre accents graves.
 *
 * @param {string} text Texte.
 * @return {string} HTML.
 */
export function renderText(text) {
    const parts = text.split(MARKED_PARTS);
    const withBold = parts.map((part) => (part.startsWith('$') ? part : renderWords(part)));
    return replaceFormulas(withBold.join(''), renderFormula).replace(
        /<\/span>(?=[.,)])/g,
        `</span>${WORD_JOINER}`,
    );
}

/**
 * Écrit un texte sans mise en forme, par exemple pour une recherche.
 *
 * @param {string} text Texte.
 * @return {string} Texte simple.
 */
export function writeText(text) {
    const parts = text
        .split(MARKED_PARTS)
        .map((part) =>
            part.startsWith('`') ? part.slice(1, -1) : part.replace(/\*([^*$]+)\*/g, '$1'),
        );
    return replaceFormulas(parts.join(''), writeFormula);
}
