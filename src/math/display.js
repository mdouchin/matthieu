/**
 * @file Affichage d’une formule, en HTML et en texte simple.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { ungroup } from './formula-tree.js';
import { parseExpression, parseRow } from './parser.js';
import { tidy } from './tidy.js';
import { splitMeasure } from './units.js';
import { NAMED_FUNCTIONS, TRIGONOMETRIC_NAMES } from './tokenizer.js';
import { PRIME_HTML, renderLetters } from './prime.js';
import { isVectorProduct, VECTOR_RENDERERS, VECTOR_WRITERS } from './vectors.js';

const THIN_SPACE = '\u2009';

/** Longueur jusqu'à laquelle une expression ne se coupe pas en fin de ligne. */
const MAX_UNBROKEN_LENGTH = 18;

/** Signes collés à ce qui les suit ou les précède : crochets et accolades. */
const TIGHT_SYMBOLS = ['[', ']', '\\{', '\\}', '|', '%'];

/** Signes suivis d'un espace, mais collés à ce qui précède. */
const SEPARATORS = [';', ':'];

/** Noms qui sont des signes : un trou à remplir, et les termes que l'on n'écrit pas tous. */
const LONE_SIGNS = { '…': '<span class="gap">…</span>', '⋯': '…' };

/** Signes que l'on sait écrire en indice. */
const SUBSCRIPTS = { ...'₀₁₂₃₄₅₆₇₈₉', n: 'ₙ', '+': '₊', '-': '₋' };

/** Signes qui changent dans la page. */
const HTML_SIGNS = {
    '<': '&lt;',
    '>': '&gt;',
    '-': '−',
    '\\{': '{',
    '\\}': '}',
    '∖': '\\',
    '%': '\u00a0%',
};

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
    if (NAMED_FUNCTIONS.includes(name)) {
        return name; // un nom de fonction reste droit : cos n'est pas c × o × s
    }
    const [letter, index] = name.split('_');
    const isItalic = /[a-zα-ω]/.test(letter) && letter !== 'π';
    const letterHtml = renderLetters(letter, isItalic);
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
 * Écrit le signe entre deux facteurs : ×, le point d'un produit scalaire, ou rien.
 *
 * @param {{isExplicit: boolean, isDot: boolean, node: Object}} factor Second facteur.
 * @return {string} Signe écrit, ou celui sans lequel on lirait un seul nombre.
 */
function writeTimes({ isExplicit, isDot, node }) {
    if (isDot) {
        return '\u00a0·\u00a0'; // u · v ne se coupe pas en fin de ligne
    }
    const start = node.type === 'power' ? node.base : node;
    return isExplicit || start.type === 'number' ? ' × ' : '';
}

/** Longueur d'une parenthèse au carré qui reste sur une ligne. */
const MAX_UNBROKEN = 14;

/**
 * Dit si un élément est une puissance de cos ou sin : l'exposant s'écrit avant l'angle, cos²(x).
 *
 * @param {import('./formula-tree.js').FormulaNode} base Base de la puissance.
 * @return {boolean} Vrai si c'est le cas.
 */
function isTrigonometric(base) {
    return base.type === 'call' && TRIGONOMETRIC_NAMES.includes(base.name);
}

/**
 * Écrit ce qui est entre parenthèses, avec des parenthèses à la hauteur d'un quotient.
 *
 * @param {string} html Contenu.
 * @return {string} HTML.
 */
function renderParentheses(html) {
    return `<span class="${html.includes('class="frac"') ? 'par tall' : 'par'}">${html}</span>`;
}

/**
 * Écrit un nombre, et son unité s'il en a une.
 *
 * @param {string} value Nombre, par exemple « 25⟨cm⟩ ».
 * @return {string} Texte.
 */
function writeMeasure(value) {
    const { number, unit } = splitMeasure(value);
    return unit ? `${number}\u00a0${unit}` : number;
}

/** HTML de chaque sorte d'élément. */
const HTML_RENDERERS = {
    ...VECTOR_RENDERERS,
    number: ({ value }) => writeMeasure(value),
    name: ({ name }) => LONE_SIGNS[name] || renderName(name),
    sum: ({ terms }) =>
        terms
            .map(({ sign, node }, index) => {
                const space = index ? ' ' : '';
                const signHtml = index || sign !== '+' ? `${space}${renderSign(sign)}${space}` : '';
                return signHtml + renderNode(node);
            })
            .join(''),
    product: ({ factors }) => {
        const html = factors
            .map((factor, index) => (index ? writeTimes(factor) : '') + renderNode(factor.node))
            .join('');
        return isVectorProduct(factors) ? `<span class="expr">${html}</span>` : html;
    },
    fraction: ({ top, bottom }) =>
        `<span class="frac"><span>${renderNode(ungroup(top))}</span><span>${renderNode(ungroup(bottom))}</span></span>`,
    power: ({ base, exponent }) => {
        const exponentHtml = `<sup>${renderNode(exponent)}</sup>`;
        if (isTrigonometric(base)) {
            return `<span class="expr">${base.name}${exponentHtml}${renderArguments(base)}</span>`;
        }
        const html = `${renderNode(base)}${exponentHtml}`;
        // (x − 3)² ne se coupe pas en fin de ligne
        const isShort = base.type === 'group' && writeNode(base).length <= MAX_UNBROKEN;
        return isShort ? `<span class="expr">${html}</span>` : html;
    },
    negative: ({ node }) => `−${renderNode(node)}`,
    root: ({ node }) => `<span class="root"><span>${renderNode(node)}</span></span>`,
    group: ({ node }) => renderParentheses(renderNode(node)),
    events: ({ operator, left, right }) =>
        `${renderNode(left)}\u00a0${renderSign(operator)}\u00a0${renderNode(right)}`,
    comparison: ({ members, signs }) =>
        members
            .map(
                (node, index) =>
                    (index ? ` ${renderSign(signs[index - 1])} ` : '') + renderNode(node),
            )
            .join(''),
    event: ({ node }) => `<span class="expr">{${renderNode(node)}}</span>`,
    prime: ({ node }) => renderNode(node) + PRIME_HTML,
    call: (node) => {
        const { name } = node;
        const html = `${renderName(name)}${renderArguments(node)}`;
        const isUnbroken = name.startsWith('P') || NAMED_FUNCTIONS.includes(name);
        return isUnbroken ? `<span class="expr">${html}</span>` : html;
    },
};

/**
 * Écrit les valeurs données à une fonction, entre parenthèses.
 *
 * @param {import('./formula-tree.js').FormulaNode} call Appel.
 * @return {string} HTML.
 */
function renderArguments({ args }) {
    return renderParentheses(args.map(renderNode).join(' ; '));
}

/**
 * Écrit un calcul en HTML.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre simplifié.
 * @return {string} HTML.
 */
function renderNode(node) {
    return HTML_RENDERERS[node.type](node, renderNode);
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
    ...VECTOR_WRITERS,
    number: ({ value }) => writeMeasure(value),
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
                const times = index ? writeTimes(factor) : '';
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
        const sign = { 2: '²', 3: '³' }[text] || (isShort ? `^${text}` : `^(${text})`);
        return isTrigonometric(base)
            ? base.name + sign + writeNode({ ...base, name: '' })
            : writeNode(base) + sign;
    },
    negative: ({ node }) => `-${writeNode(node)}`,
    root: ({ node }) =>
        ['number', 'name'].includes(node.type) ? `√${writeNode(node)}` : `√(${writeNode(node)})`,
    group: ({ node }) => `(${writeNode(node)})`,
    comparison: ({ members, signs }) =>
        members
            .map((node, index) => (index ? ` ${signs[index - 1]} ` : '') + writeNode(node))
            .join(''),
    event: ({ node }) => `{${writeNode(node)}}`,
    events: ({ operator, left, right }) => `${writeNode(left)} ${operator} ${writeNode(right)}`,
    prime: ({ node }) => `${writeNode(node)}'`,
    call: ({ name, args }) => `${name}(${args.map(writeNode).join(' ; ')})`,
};

/**
 * Écrit un calcul sur une ligne de texte.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Arbre simplifié.
 * @return {string} Texte, que l'on peut relire avec parseExpression().
 */
function writeNode(node) {
    return TEXT_WRITERS[node.type](node, writeNode);
}

/**
 * Écrit le haut ou le bas d'un quotient, entre parenthèses si besoin.
 *
 * @param {import('./formula-tree.js').FormulaNode} node Élément.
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
 * @param {import('./formula-tree.js').FormulaNode} node Arbre simplifié.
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
