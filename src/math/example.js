/**
 * @file Découpe un exemple de fiche en lignes : une virgule entre deux formules se lit mal.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

/** Une formule entre deux signes $, ou ce qui les sépare. */
const PART_PATTERN = /\$[^$]+\$|[^$]+/g;

const RELATION = /[=<>≤≥≠≈]/;

/** Virgule juste après une formule, ou point-virgule entre deux formules. */
const COMMA_START = /^, /;
const SEMICOLON_END = / ; $/;

/** Mots qui commencent une nouvelle étape du calcul. */
const STEP_START = /^, (?:puis|donc|et) /;

/**
 * Dit où couper un texte qui sépare deux formules.
 *
 * @param {string} text Texte.
 * @param {string} before Formule qui précède, vide au début.
 * @param {string} after Formule qui suit, vide à la fin.
 * @return {string} Texte, avec un retour à la ligne à la place du signe qui sépare.
 */
function breakSeparator(text, before, after) {
    const isAfterRelation = RELATION.test(before);
    if (text === ' et ' && isAfterRelation && RELATION.test(after)) {
        return '\n';
    }
    const isStep = before && STEP_START.test(text);
    const start = isStep || isAfterRelation ? text.replace(COMMA_START, '\n') : text;
    return after ? start.replace(SEMICOLON_END, '\n') : start;
}

/**
 * Découpe un exemple : chaque égalité a sa ligne.
 *
 * @param {string} text Par exemple « $u_0 = 1$, $u_1 = 2$ ».
 * @return {string[]} Lignes.
 */
export function splitExample(text) {
    const parts = text.match(PART_PATTERN) || [];
    const isSentence = !text.startsWith('$'); // « avec a = 2 et b = 3 » reste d'un seul tenant
    return parts
        .map((part, index) =>
            part.startsWith('$') || (isSentence && part === ' et ')
                ? part
                : breakSeparator(part, parts[index - 1] || '', parts[index + 1] || ''),
        )
        .join('')
        .split('\n');
}
