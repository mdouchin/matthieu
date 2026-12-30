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

/** Chiffres en indice, comme dans x₁. */
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';

/**
 * Écritures du clavier et leur équivalent mathématique. L'événement contraire de A s'écrit « ~A » ;
 * on peut aussi taper « non A ».
 */
const REPLACEMENTS = [
    [/\bsqrt\b|racine/gi, '√'],
    [/\binf(?:ini)?\b/gi, '∞'],
    [/\bpi\b/g, 'π'],
    [/<=/g, '≤'],
    [/>=/g, '≥'],
    [/!=/g, '≠'],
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

const TOKEN_PATTERNS = [
    ['number', /^\d+(?:[.,]\d+)?/],
    ['word', new RegExp(`^(?:${WORDS.join('|')})(?=\\()`)],
    ['name', /^(?:\+∞|~[A-Z]|P_~?[A-Z]|[a-zA-Zα-ωΑ-ΩΔ∞ℝ∅…](?:_[0-9a-zA-Z])?'?)/],
    ['operator', /^[-+±×/^()√']/],
    ['symbol', /^(?:\\[{}]|[=<>≤≥≠≈∈∉⇔⇒;[\]∪∩|↦:%↗↘])/],
];

/** Formule que l'on ne sait pas lire. */
export class FormulaError extends Error {}

/**
 * Remplace les écritures du clavier par les signes mathématiques.
 *
 * @param {string} text Formule tapée.
 * @return {string} Formule avec les signes attendus.
 */
export function normalizeFormula(text) {
    const withoutSubscripts = text.replace(/[₀-₉]/g, (digit) => `_${SUBSCRIPTS.indexOf(digit)}`);
    return REPLACEMENTS.reduce(
        (result, [pattern, sign]) => result.replace(pattern, sign),
        withoutSubscripts,
    );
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
        const found = TOKEN_PATTERNS.map(([type, pattern]) => [type, rest.match(pattern)]).find(
            ([, match]) => match,
        );
        if (!found) {
            throw new FormulaError(`signe inconnu : ${rest[0]}`);
        }
        const [type, [match]] = found;
        tokens.push({ type, text: match });
        rest = rest.slice(match.length).trimStart();
    }
    return tokens;
}
