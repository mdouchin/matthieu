/**
 * @file Lecture d’une formule : du texte à l’arbre de calcul.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { createProduct, ungroup } from './formula-tree.js';
import { DOT, FormulaError, tokenize } from './tokenizer.js';

/** @typedef {import('./formula-tree.js').FormulaNode} FormulaNode */

/** Noms de fonctions : f(x) est une image, alors que a(x) est un produit. */
const FUNCTION_NAMES = [
    ...['f', 'g', 'h', 'u', 'v', 'P', 'A', 'B', 'C', 'V'],
    ...['E', 'X', 'Y', 'σ'],
].flatMap((name) => [name, `${name}'`]);

/** Probabilité conditionnelle : P_A(B), ou P_~A(B) sachant le contraire de A. */
const CONDITIONAL_PATTERN = /^P_~?[A-Z]$/;

/** Signes entre deux événements, ou deux ensembles. */
const EVENT_OPERATORS = ['∩', '∪', '∖'];

/** Signes d'une comparaison, dans une probabilité. */
const COMPARISON_SIGNS = ['=', '≠', '<', '>', '≤', '≥'];

/** Morceaux qui peuvent commencer un facteur. */
const FACTOR_STARTS = ['(', '√'];

/** Sortes de morceaux qui peuvent commencer un facteur. */
const STARTING_TYPES = ['number', 'name', 'word', 'function', 'vector', 'angle', 'norm', 'event'];

/** Mots qui entourent leur contenu d'un signe : ‖u‖ pour « norm », {X = 2} pour « event ». */
const WRAPPER_TYPES = ['norm', 'event'];

/** Lecture des morceaux qui forment un élément à eux seuls. Un vecteur s'écrit « vec(AB) ». */
const LEAF_READERS = {
    number: (text) => ({ type: 'number', value: text.replace('.', ',') }),
    vector: (text) => ({ type: 'vector', name: text.replace(/^vec\(|\)$/g, '') }),
    angle: (text) => ({ type: 'angle', name: text.replace(/^angle\(|\)$/g, '') }),
};

/** Lecteur de formules, par descente récursive : somme, produit, puissance, atome. */
class Parser {
    /**
     * Prépare la lecture.
     *
     * @param {import('./tokenizer.js').Token[]} tokens Morceaux.
     */
    constructor(tokens) {
        this.tokens = tokens;
        this.position = 0;
    }

    /**
     * Donne le morceau suivant sans avancer.
     *
     * @return {import('./tokenizer.js').Token|undefined} Morceau, ou rien à la fin.
     */
    peek() {
        return this.tokens[this.position];
    }

    /**
     * Dit si le morceau suivant est un signe donné.
     *
     * @param {...string} texts Signes possibles.
     * @return {boolean} Vrai si l'un d'eux suit.
     */
    isNext(...texts) {
        const token = this.peek();
        return token !== undefined && texts.includes(token.text);
    }

    /**
     * Avance d'un morceau.
     *
     * @return {import('./tokenizer.js').Token} Morceau lu.
     */
    take() {
        const token = this.peek();
        if (!token) {
            throw new FormulaError('la formule n’est pas finie');
        }
        this.position++;
        return token;
    }

    /**
     * Avance d'un morceau, qui doit être celui attendu.
     *
     * @param {string} text Signe attendu.
     * @return {void}
     */
    expect(text) {
        if (!this.isNext(text)) {
            throw new FormulaError(`il manque « ${text} »`);
        }
        this.position++;
    }

    /**
     * Lit une somme.
     *
     * @return {FormulaNode} Somme, ou son seul terme.
     */
    parseSum() {
        const terms = [];
        let sign = this.isNext('+', '±') ? this.take().text : '+';
        terms.push({ sign, node: this.parseTerm() });
        while (this.isNext('+', '-', '±')) {
            sign = this.take().text;
            terms.push({ sign, node: this.parseTerm() });
        }
        return terms.length === 1 && terms[0].sign === '+' ? terms[0].node : { type: 'sum', terms };
    }

    /**
     * Lit un terme : un produit ou un quotient, avec un éventuel signe moins devant.
     *
     * @return {FormulaNode} Terme.
     */
    parseTerm() {
        if (this.isNext('-')) {
            this.take();
            return { type: 'negative', node: this.parseTerm() };
        }
        let factors = [{ isExplicit: false, node: this.parsePower() }];
        while (this.isNext('×', DOT, '/') || this.startsFactor()) {
            if (this.isNext('/')) {
                this.take();
                // « 2/3 × 4/5 » est un produit de deux quotients : on ne remonte pas avant le signe ×
                const start = Math.max(
                    0,
                    factors.map((factor) => factor.isExplicit).lastIndexOf(true),
                );
                const { isExplicit } = factors[start];
                const top = createProduct(factors.slice(start));
                const bottom = this.parseFactor();
                const quotient = { type: 'fraction', top, bottom };
                factors = [...factors.slice(0, start), { isExplicit, node: quotient }];
            } else {
                const isDot = this.isNext(DOT);
                const isExplicit = isDot || this.isNext('×');
                if (isExplicit) {
                    this.take();
                }
                factors.push({ isExplicit, isDot, node: this.parseFactor() });
            }
        }
        return createProduct(factors);
    }

    /**
     * Dit si un facteur suit sans signe, comme dans 2x ou 3(x + 1).
     *
     * @return {boolean} Vrai si c'est le cas.
     */
    startsFactor() {
        const token = this.peek();
        return (
            token !== undefined &&
            (STARTING_TYPES.includes(token.type) || FACTOR_STARTS.includes(token.text))
        );
    }

    /**
     * Lit un facteur, qui peut être négatif après × ou /.
     *
     * @return {FormulaNode} Facteur.
     */
    parseFactor() {
        if (this.isNext('-')) {
            this.take();
            return { type: 'negative', node: this.parsePower() };
        }
        return this.parsePower();
    }

    /**
     * Lit une puissance.
     *
     * @return {FormulaNode} Puissance, ou sa base seule.
     */
    parsePower() {
        let base = this.parseAtom();
        if (this.isNext("'")) {
            this.take();
            base = { type: 'prime', node: base };
        }
        if (!this.isNext('^')) {
            return base;
        }
        this.take();
        return { type: 'power', base, exponent: ungroup(this.parseFactor()) };
    }

    /**
     * Lit la suite de cos, sin ou exp : une puissance facultative, comme dans cos²(x), puis l'angle entre
     * parenthèses. Sans elles, on ne sait pas où l'angle s'arrête : la formule est refusée.
     *
     * @param {string} name Fonction.
     * @return {FormulaNode} Appel, ou puissance d'un appel.
     */
    parseNamedFunction(name) {
        let exponent = null;
        if (this.isNext('^')) {
            this.take();
            exponent = this.parseAtom();
        }
        const call = { type: 'call', name, args: this.parseArguments() };
        return exponent ? { type: 'power', base: call, exponent } : call;
    }

    /**
     * Lit un nombre, une lettre, une racine ou une parenthèse.
     *
     * @return {FormulaNode} Atome.
     */
    parseAtom() {
        const token = this.take();
        if (LEAF_READERS[token.type]) {
            return LEAF_READERS[token.type](token.text);
        }
        if (WRAPPER_TYPES.includes(token.type)) {
            return { type: token.type, node: ungroup(this.parseAtom()) };
        }
        if (token.type === 'word') {
            return { type: 'call', name: token.text, args: this.parseArguments() };
        }
        if (token.type === 'function') {
            return this.parseNamedFunction(token.text);
        }
        if (token.type === 'name') {
            const isFunction =
                FUNCTION_NAMES.includes(token.text) || CONDITIONAL_PATTERN.test(token.text);
            const isCall = isFunction && this.isNext('(');
            return isCall
                ? { type: 'call', name: token.text, args: this.parseArguments() }
                : { type: 'name', name: token.text };
        }
        if (token.text === '√') {
            return { type: 'root', node: ungroup(this.parseAtom()) };
        }
        if (token.text === '(') {
            this.position--;
            const contents = this.parseArguments();
            // des coordonnées, comme (2 ; 3), s'affichent comme les valeurs d'une fonction
            return contents.length > 1
                ? { type: 'call', name: '', args: contents }
                : { type: 'group', node: contents[0] };
        }
        throw new FormulaError(`signe mal placé : ${token.text}`);
    }

    /**
     * Lit un calcul, ou une comparaison comme X = 2 ou 1 ≤ X ≤ 3.
     *
     * @return {FormulaNode} Calcul ou comparaison.
     */
    parseComparison() {
        const members = [this.parseSum()];
        const signs = [];
        while (this.isNext(...COMPARISON_SIGNS)) {
            signs.push(this.take().text);
            members.push(this.parseSum());
        }
        return signs.length ? { type: 'comparison', members, signs } : members[0];
    }

    /**
     * Lit une valeur donnée à une fonction : un calcul, une comparaison, ou des événements réunis
     * par ∩ ou ∪.
     *
     * @return {FormulaNode} Valeur.
     */
    parseArgument() {
        let left = this.parseComparison();
        while (this.isNext(...EVENT_OPERATORS)) {
            const operator = this.take().text;
            left = { type: 'events', operator, left, right: this.parseComparison() };
        }
        return left;
    }

    /**
     * Lit les valeurs données à une fonction, séparées par des points-virgules.
     *
     * @return {FormulaNode[]} Valeurs.
     */
    parseArguments() {
        this.expect('(');
        const args = [this.parseArgument()];
        while (this.isNext(';')) {
            this.take();
            args.push(this.parseArgument());
        }
        this.expect(')');
        return args;
    }
}

/**
 * Lit un seul calcul, sans signe d'égalité ni séparateur.
 *
 * @param {string} text Formule.
 * @return {FormulaNode} Arbre de calcul. Lève FormulaError si la formule est mal écrite.
 */
export function parseExpression(text) {
    const parser = new Parser(tokenize(text));
    const node = parser.parseSum();
    if (parser.peek()) {
        throw new FormulaError(`signe mal placé : ${parser.peek().text}`);
    }
    return node;
}

/**
 * Lit une ligne de maths : des calculs séparés par des signes (=, ≤, ;, crochets…).
 *
 * @param {string} text Ligne.
 * @return {Array<{symbol?: string, node?: FormulaNode}>} Signes et calculs, dans l'ordre.
 */
export function parseRow(text) {
    const parser = new Parser(tokenize(text));
    const items = [];
    while (parser.peek()) {
        const isSymbol = parser.peek().type === 'symbol';
        items.push(isSymbol ? { symbol: parser.take().text } : { node: parser.parseSum() });
    }
    return items;
}
