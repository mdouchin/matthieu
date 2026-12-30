/**
 * @file Formules à connaître par cœur, sous trois formes de plus en plus exigeantes.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/**
 * Formes d'une formule : la reconnaître parmi des pièges, compléter un trou, l'écrire en entier.
 * Le numéro suit l'identifiant dans un repère, comme « fo-de-14#2 ».
 */
export const FORMULA_FORMS = { RECOGNISE: 1, FILL: 2, WRITE: 3 };

/**
 * Écrit une égalité.
 *
 * @param {Object} formula Formule.
 * @param {string} right Membre de droite.
 * @return {string} Formule entre deux signes $.
 */
export function writeEquality({ left, sign = '=' }, right) {
    return `$${left} ${sign} ${right}$`;
}

/** Signes d'une formule qui ont leur touche : images, lettres avec indice ou prime, lettres. */
const LETTER_PATTERN = /P_~?[A-Z]\(|P\(|[fg]'?\(|x_\d|~?[AB]|[∩∪]|[a-zα-ωΔ]'?/g;

/**
 * Liste les lettres utiles pour écrire une formule. On ajoute celles des pièges et du membre de
 * gauche : les touches ne doivent pas donner la réponse.
 *
 * @param {Object} formula Formule.
 * @return {string[]} Touches, sans répétition.
 */
function listLetters({ left, answer, wrong }) {
    const symbols = [left, answer, ...wrong].join(' ').match(LETTER_PATTERN);
    const keys = symbols.map((symbol) => symbol.replace(/_(?=\d)/, ''));
    return [...new Set(keys)].sort((first, second) => first.localeCompare(second));
}

/**
 * Dit si une formule ne se demande que sous forme de choix : c'est une propriété, en mots.
 *
 * @param {Object} formula Formule lue dans data/.
 * @return {boolean} Vrai si elle ne s'écrit pas.
 */
export function isProperty(formula) {
    return Boolean(formula.question);
}

/**
 * Crée la question qui interroge sur une formule.
 *
 * @param {Object} formula Formule lue dans data/.
 * @param {number} form Forme (voir FORMULA_FORMS).
 * @return {import('./questions.js').Question} Question.
 */
export function buildFormulaQuestion(formula, form) {
    const { question, name, answer, wrong, gap, fill, note } = formula;
    const common = { figure: '', hint: '' };
    if (isProperty(formula)) {
        const options = [answer, ...wrong];
        return { ...common, text: question, expect: 'choice', options, solution: note };
    }
    const solution = `${writeEquality(formula, answer)}\n${note}`;
    if (form === FORMULA_FORMS.RECOGNISE) {
        const options = [answer, ...wrong].map((right) => writeEquality(formula, right));
        const text = `${name}. Quelle est la bonne formule ?`;
        return { ...common, text, expect: 'choice', options, solution };
    }
    const isFilling = form === FORMULA_FORMS.FILL;
    const task = isFilling
        ? `Complétez : ${writeEquality(formula, gap)}`
        : `Écrivez la formule : ${writeEquality(formula, '…')}`;
    return {
        ...common,
        text: `${name}. ${task}`,
        expect: 'formula',
        options: [isFilling ? fill : answer],
        letters: listLetters(formula),
        solution,
    };
}
