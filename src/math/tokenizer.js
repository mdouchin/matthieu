/**
 * @file Découpage d’une formule en morceaux.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * @typedef {Object} Token Morceau de formule.
 * @property {string} type 'number', 'name', 'word', 'operator' ou 'symbol'.
 * @property {string} text Texte.
 */

/** Indices, comme dans x₁ ou uₙ₊₁, et leur écriture simple au même rang. */
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉ₙ₊₋';
const SUBSCRIPT_TEXTS = '0123456789n+-';

/**
 * Écritures du clavier et leur équivalent mathématique. L'événement contraire de A s'écrit « ~A » ;
 * on peut aussi taper « non A ». U majuscule est le signe de l'union,
 * et « inter » celui de l'intersection.
 */
const REPLACEMENTS = [
    [/\bsqrt\b|racine/gi, '√'],
    [/\binf(?:ini)?\b/gi, '∞'],
    [/\bpi\b/g, 'π'],
    [/<=/g, '≤'],
    [/>=/g, '≥'],
    [/!=/g, '≠'],
    [/inter/gi, '∩'],
    [/U/g, '∪'], // avant « non A » : dans AUB, A ne serait pas un mot seul
    [/\bnon ([A-Z])\b/g, '~$1'],
    [/²/g, '^2'],
    [/³/g, '^3'],
    [/[*·⋅]/g, '×'],
    [/[−–]/g, '-'],
    [/[\u00a0\u202f]/g, ' '],
    [/[’′`´]/g, "'"],
];

/** Fonctions qui servent aux calculs des énoncés ; elles ne s'affichent jamais. */
const WORDS = ['abs', 'gcd', 'isSquare', 'max', 'min', 'round', 'sign'];

/** Sortes de morceaux, dans l'ordre où on les cherche. */
const TOKEN_PATTERNS = [
    ['number', /^\d+(?:[.,]\d+)?/],
    ['word', new RegExp(`^(?:${WORDS.join('|')})(?=\\()`)],
    ['name', /^(?:\+∞|~[A-Z]|P_~?[A-Z]|[a-zA-Zα-ωΑ-ΩΔ∞ℝ∅…⋯](?:_(?:\d+|[a-zA-Z]|\([^()]*\)))?'?)/],
    ['operator', /^[-+±×/^()√']/],
    ['symbol', /^(?:\\[{}]|[=<>≤≥≠≈∈∉⇔⇒;[\]∪∩|↦:%↗↘])/],
];

/** Formule que l'on ne sait pas lire. */
export class FormulaError extends Error {}

/**
 * Écrit des indices avec un tiret bas : ₁₂ devient _12, et ₙ₊₁ devient _(n+1).
 *
 * @param {string} subscripts Indices qui se suivent.
 * @return {string} Écriture simple.
 */
function readSubscripts(subscripts) {
    const text = [...subscripts].map((sign) => SUBSCRIPT_TEXTS[SUBSCRIPTS.indexOf(sign)]).join('');
    return /[+-]/.test(text) ? `_(${text})` : `_${text}`;
}

/**
 * Remplace les écritures du clavier par les signes mathématiques.
 *
 * @param {string} text Formule tapée.
 * @return {string} Formule avec les signes attendus.
 */
export function normalizeFormula(text) {
    const withoutSubscripts = text.replace(/[₀-₉ₙ₊₋]+/g, readSubscripts);
    return REPLACEMENTS.reduce(
        (result, [pattern, sign]) => result.replace(pattern, sign),
        withoutSubscripts,
    );
}

/**
 * Lit le premier morceau d'une formule.
 *
 * @param {string} text Formule, sans espace au début.
 * @return {Token} Morceau.
 */
function readToken(text) {
    for (const [type, pattern] of TOKEN_PATTERNS) {
        const match = text.match(pattern);
        if (match) {
            return { type, text: match[0] };
        }
    }
    throw new FormulaError(`signe inconnu : ${text[0]}`);
}

/**
 * Découpe une formule en morceaux.
 *
 * @param {string} text Formule.
 * @return {Token[]} Morceaux, dans l'ordre.
 */
export function tokenize(text) {
    const tokens = [];
    let rest = normalizeFormula(text).trimStart();
    while (rest) {
        const token = readToken(rest);
        tokens.push(token);
        rest = rest.slice(token.text.length).trimStart();
    }
    return tokens;
}
