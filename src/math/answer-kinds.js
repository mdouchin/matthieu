/**
 * @file Sortes de réponses que l’on tape : tout ce qui les distingue, hors leur correction.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

/**
 * @typedef {Object} AnswerKind Sorte de réponse. Seul `example` est obligatoire.
 * @property {string} example Exemple écrit dans le champ vide.
 * @property {string[]} keys Touches sous le champ, pour un clavier d'ordinateur.
 * @property {string[]} [signs] Deux signes propres à cette réponse, sur le clavier de l'application.
 * @property {string[]} [letters] Lettres dont on a toujours besoin.
 * @property {string} [advice] Message quand la réponse est égale, mais pas dans la forme demandée.
 * @property {boolean} [isExpression] Vrai pour une expression : deux écritures doivent y être
 *     égales pour toute valeur de la lettre, et une lettre seule, comme b = 3, n'est qu'une étape.
 * @property {RegExp} [target] Nom de ce que l'on cherche, qui vaut alors la réponse attendue.
 * @property {boolean} [isWhole] Vrai si toute la ligne est la réponse, signe égal compris.
 * @property {string} [guide] Mode d'emploi du champ vide. Il ne dit pas combien de valeurs on attend.
 * @property {boolean} [isSet] Vrai si « aucune solution » est une réponse.
 * @property {boolean} [isList] Vrai si l'ordre des valeurs ne compte pas : on les range pour les montrer.
 * @property {boolean} [isTestable] Vrai si une réponse égale, mais pas finie, compte dans un devoir :
 *     aucun message ne peut y demander de la reprendre.
 */

/** Nom de la fonction cherchée, comme f(x), pour la plupart des expressions. */
const IMAGE = /^[a-zA-Z]\(x\)$/;

/** Aucun nom : dans une équation de tangente, ni f(x) ni f'(x) n'est la réponse. */
const NOTHING = /^$/;

/**
 * Sortes de réponses. Les clés sont les valeurs du champ `expect` des données. La correction de
 * chacune est dans `answer.js`.
 *
 * @type {Object<string, AnswerKind>}
 */
export const ANSWER_KINDS = {
    number: {
        example: '−3, 5/2 ou 1+√5',
        keys: ['x', 'x²', '²', '√', '(', ')', 'Δ'],
        signs: ['^', '>'],
        advice: 'C’est bien égal, mais terminez le calcul : on demande le résultat.',
        isTestable: true,
    },
    percent: {
        example: '−20 %',
        keys: ['(', ')', '%'],
        signs: ['%', '^'],
    },
    set: {
        example: 'x = −1 ou x = 5/2',
        keys: ['x', 'x²', '²', '√', '(', ')', 'Δ', ';', '∅'],
        signs: [';', '∅'],
        guide: 'Une étape par ligne. Deux solutions : x\u00a0=\u00a01 ou x\u00a0=\u00a02. Aucune : ∅.',
        isSet: true,
        isList: true,
    },
    elements: {
        example: '2 ; 5 ; 8',
        keys: [';', '∅', '(', ')'],
        signs: [';', '∅'],
        guide: 'Séparez les éléments par des points-virgules. L’ordre ne compte pas. Aucun élément : ∅.',
        isSet: true,
        isList: true,
    },
    interval: {
        example: ']−∞ ; 2] ∪ [5 ; +∞[',
        keys: ['x²', '²', '√', 'Δ', ';', '∅', ']', '[', '−∞', '+∞', '∪', 'ℝ'],
        signs: [';', '∅'],
        isSet: true,
    },
    expanded: {
        example: '3x² − 2x + 1',
        keys: ['x', 'x²', '²', '(', ')'],
        advice: 'C’est bien égal, mais on demande la forme développée et réduite : sans parenthèses, avec tous les calculs faits.',
        isExpression: true,
        target: IMAGE,
    },
    factored: {
        example: '2(x − 1)(x + 3)',
        keys: ['x', 'x²', '²', '(', ')', '√'],
        advice: 'C’est bien égal, mais on demande la forme factorisée : un produit, comme 2(x − 1)(x + 3).',
        isExpression: true,
        target: IMAGE,
    },
    canonical: {
        example: '2(x − 1)² + 3',
        keys: ['x', 'x²', '²', '(', ')'],
        advice: 'C’est bien égal, mais on demande la forme canonique, comme 2(x − 1)² + 3.',
        isExpression: true,
        target: IMAGE,
    },
    function: {
        example: '3x² − 1/x, ou 1/(2√x)',
        keys: ['x', 'x²', '²', '^', '√', '(', ')'],
        signs: ['x³', '^'],
        isExpression: true,
        target: /^[^uv]'\(x\)$/, // on demande une dérivée : f'(x)
    },
    trigo: {
        example: '−cos(x), ou 2sin(x)',
        keys: ['x', '²', 'cos(', 'sin(', '(', ')'],
        signs: ['^', '>'],
        advice: 'C’est bien égal, mais simplifiez encore : il ne doit rester que cos(x) ou sin(x), le moins possible.',
        isExpression: true,
        target: IMAGE,
    },
    expo: {
        example: 'e^(2x+1), ou (x+1)e^x',
        keys: ['x', 'x²', '²', '^', '(', ')'],
        signs: ['^', '>'],
        advice: 'C’est bien égal, mais ce n’est pas la forme demandée : réunissez les exponentielles, puis développez ou factorisez selon l’énoncé.',
        isExpression: true,
        target: IMAGE,
    },
    sequence: {
        example: '5 + 3n, ou 2×3^n',
        keys: ['n', '^', '²', '(', ')'],
        signs: ['%', '>'],
        isExpression: true,
        target: NOTHING,
    },
    line: {
        example: 'y = 3x − 2',
        keys: ['x', 'y', '²', '(', ')'],
        signs: ['x³', '^'],
        letters: ['y', 'a', 'b', 'm', 'p'],
        advice: 'C’est bien égal, mais on demande l’équation réduite, comme y = 2x − 3.',
        isExpression: true,
        target: NOTHING,
    },
    equation: {
        example: '2x − 3y + 5 = 0',
        keys: ['x', 'y', '²', '(', ')', '√'],
        signs: ['^', '>'],
        letters: ['y'],
        advice: 'C’est bien la même droite, mais réduisez l’équation : sans parenthèses, un seul terme en x, un seul en y, un seul nombre.',
        isWhole: true,
        isTestable: true,
    },
    point: {
        example: '(3 ; −2)',
        keys: ['x', 'y', '²', '√', '(', ')', ';'],
        signs: [';', '^'],
        letters: ['y'],
        isWhole: true,
    },
    table: { example: '', keys: [] }, // un tableau a son propre composant
    formula: {
        example: 'de mémoire',
        keys: ['²', '^', '√', '(', ')'],
        signs: ['n', '^'],
    },
};
