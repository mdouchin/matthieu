/**
 * @file Écriture des nombres : entiers, fractions exactes et décimaux à virgule.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { areEqual, gcd } from './evaluate.js';
import { FormulaError } from './tokenizer.js';

/** Plus grand dénominateur cherché : au-delà, le nombre s'écrit avec une virgule. */
const MAX_DENOMINATOR = 144;

const DECIMAL_DIGITS = 6;

/**
 * Cherche la fraction irréductible égale à un nombre.
 *
 * @param {number} value Nombre.
 * @return {{top: number, bottom: number}|null} Fraction, ou null s'il n'y en a pas de simple.
 */
function findFraction(value) {
    for (let bottom = 1; bottom <= MAX_DENOMINATOR; bottom++) {
        const top = Math.round(value * bottom);
        if (areEqual(top / bottom, value)) {
            return { top, bottom };
        }
    }
    return null;
}

/**
 * Écrit un nombre avec une virgule.
 *
 * @param {number} value Nombre.
 * @return {string} Par exemple « 2,5 ».
 */
export function formatDecimal(value) {
    return String(Number(value.toFixed(DECIMAL_DIGITS))).replace('.', ',');
}

/**
 * Écrit un nombre sous sa forme exacte, pour l'insérer dans une formule.
 *
 * @param {number} value Nombre.
 * @return {string} « 3 », « -2 », « (3/4) », « -(3/4) » ou « 1,414214 ».
 */
export function formatNumber(value) {
    if (!Number.isFinite(value)) {
        return value > 0 ? '∞' : '-∞';
    }
    const fraction = findFraction(value);
    if (!fraction) {
        return formatDecimal(value);
    }
    const { top, bottom } = fraction;
    if (bottom === 1) {
        return String(top === 0 ? 0 : top);
    }
    return `${top < 0 ? '-' : ''}(${Math.abs(top)}/${bottom})`;
}

/**
 * Écrit un multiple de π.
 *
 * @param {number} share Nombre qui multiplie π, par exemple 2/3.
 * @return {string} « 2π/3 », « -π/4 », « π » ou « 0 ».
 */
export function formatAngle(share) {
    const { top, bottom } = findFraction(share) || { top: NaN, bottom: NaN };
    if (Number.isNaN(top)) {
        throw new FormulaError(`angle trop compliqué : ${share} fois π`);
    }
    if (top === 0) {
        return '0';
    }
    const size = Math.abs(top) === 1 ? '' : Math.abs(top);
    return `${top < 0 ? '-' : ''}${size}π${bottom === 1 ? '' : `/${bottom}`}`;
}

/** Valeurs exactes d'un cosinus ou d'un sinus, selon quatre fois leur carré. */
const EXACT_VALUES = ['0', '1/2', '√2/2', '√3/2', '1'];

/**
 * Écrit la valeur exacte d'un cosinus ou d'un sinus remarquable.
 *
 * @param {number} value Valeur, par exemple 0,7071…
 * @return {string} « √2/2 », « -1/2 », « 0 »…
 */
export function formatRemarkable(value) {
    const rank = Math.round(4 * value ** 2);
    if (!areEqual(4 * value ** 2, rank)) {
        throw new FormulaError(`valeur non remarquable : ${value}`);
    }
    return `${value < 0 && rank ? '-' : ''}${EXACT_VALUES[rank]}`;
}

/**
 * Écrit la racine carrée d'un entier sous sa forme la plus simple.
 *
 * @param {number} value Entier positif.
 * @return {string} Par exemple « 2√3 » pour 12, « 5 » pour 25.
 */
export function formatRoot(value) {
    let outside = 1;
    let inside = value;
    for (let factor = 2; factor * factor <= inside; factor++) {
        while (inside % (factor * factor) === 0) {
            inside /= factor * factor;
            outside *= factor;
        }
    }
    if (inside <= 1) {
        return String(inside * outside);
    }
    return `${outside === 1 ? '' : outside}√${inside}`;
}

/**
 * Écrit (p + s√d) / q sous sa forme la plus simple : c'est l'écriture des racines d'un trinôme.
 *
 * @param {number} part Entier p.
 * @param {number} sign Signe s : 1 ou -1.
 * @param {number} radicand Entier d, strictement positif.
 * @param {number} bottom Entier q, non nul.
 * @return {string} Par exemple « (1 + √5)/2 », ou un nombre si d est un carré.
 */
export function formatQuadraticRoot(part, sign, radicand, bottom) {
    const root = Math.sqrt(radicand);
    if (Number.isInteger(root)) {
        return formatNumber((part + sign * root) / bottom);
    }
    const [, outsideText, insideText] = formatRoot(radicand).match(/^(\d*)√(\d+)$/);
    const outside = Number(outsideText || 1);
    const divisor = gcd(gcd(part, outside), bottom);
    const direction = bottom < 0 ? -1 : 1;
    const newPart = (direction * part) / divisor;
    const newOutside = outside / divisor;
    const newBottom = Math.abs(bottom) / divisor;
    const radical = `${newOutside === 1 ? '' : newOutside}√${insideText}`;
    const isPlus = sign * direction > 0;
    const top = newPart
        ? `${newPart} ${isPlus ? '+' : '-'} ${radical}`
        : `${isPlus ? '' : '-'}${radical}`;
    if (newBottom === 1) {
        return top;
    }
    return newPart ? `(${top})/${newBottom}` : `${top}/${newBottom}`;
}
