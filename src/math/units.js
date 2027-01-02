/**
 * @file Unités écrites dans un calcul : « 25 cm = 0,25 m ».
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

/**
 * Valeur d'un mètre, d'un gramme et d'une seconde. Ces nombres n'ont pas de sens : ils sont sans lien
 * simple entre eux, pour que 3 m ne soit jamais égal à 3 m², ni à 3 g.
 */
const [METRE, GRAM, SECOND] = [1.3719, 2.2361, 3.1463];

/** Unités de chaque grandeur, et leur valeur. */
const QUANTITIES = {
    length: {
        mm: METRE / 1000,
        cm: METRE / 100,
        dm: METRE / 10,
        m: METRE,
        km: METRE * 1000,
    },
    mass: { mg: GRAM / 1000, g: GRAM, kg: GRAM * 1000 },
    volume: { mL: METRE ** 3 / 1e6, cL: METRE ** 3 / 1e5, L: METRE ** 3 / 1000 },
    time: { s: SECOND, min: SECOND * 60, h: SECOND * 3600 },
};

const UNIT_VALUES = Object.assign({}, ...Object.values(QUANTITIES));

/** Noms des unités, pour les reconnaitre dans un texte. */
export const UNIT_NAMES = Object.keys(UNIT_VALUES);

/** Mots d'un énoncé qui annoncent des longueurs. */
const LENGTH_WORDS = /\b(?:centi|déci|kilo|milli)?mètres?\b/;

/** Formules d'un énoncé : une lettre qui s'y trouve n'est pas une unité. */
const FORMULA_PATTERN = /\$[^$]*\$/g;

/** Noms de fonctions, dont les lettres ne sont pas des inconnues. */
const NAME_PATTERN = /[a-z]{3,}/g;

/** Unité collée à son nombre, entre deux signes que l'on ne tape pas : 25⟨cm⟩, 4⟨m2⟩. */
export const UNIT_MARK = '(?:⟨[^⟩]+⟩)';
const MARK_PATTERN = new RegExp(UNIT_MARK, 'g');

/** Nombre seul avec son unité. */
const MEASURE_PATTERN = new RegExp(`^-?[\\d.,]+${UNIT_MARK}$`);

/**
 * Liste les unités que l'on peut écrire pour répondre à un énoncé. Une lettre seule est souvent une
 * inconnue : h, s, g et L doivent être dans l'énoncé. Le mètre est permis dès qu'il y a une longueur.
 *
 * @param {string} statement Énoncé.
 * @return {string[]} Unités, les plus longues d'abord.
 */
export function listUnits(statement) {
    const words = statement.replace(FORMULA_PATTERN, '0');
    const letters = (statement.match(FORMULA_PATTERN) || []).join(' ').replace(NAME_PATTERN, '');
    const isWritten = (unit) =>
        new RegExp(`\\d ${unit}(?![\\p{L}'’])|\\ben ${unit}[²³]?(?![\\p{L}'’])`, 'u').test(words);
    const isLetter = (unit) => letters.includes(unit);
    return Object.entries(QUANTITIES)
        .flatMap(([quantity, units]) => {
            const names = Object.keys(units);
            const isUsed =
                names.some(isWritten) || (quantity === 'length' && LENGTH_WORDS.test(words));
            return isUsed
                ? names.filter((name) => name.length > 1 || name === 'm' || isWritten(name))
                : [];
        })
        .filter((name) => !isLetter(name))
        .sort((first, second) => second.length - first.length);
}

/**
 * Attache chaque unité à son nombre.
 *
 * @param {string} text Ligne tapée, par exemple « 25cm = 0,25 m ».
 * @param {string[]} [units] Unités possibles (voir listUnits).
 * @return {string} Ligne, par exemple « 25⟨cm⟩ = 0,25⟨m⟩ ».
 */
export function markUnits(text, units = []) {
    if (!units.length) {
        return text;
    }
    const pattern = new RegExp(
        `(\\d)\\s*(${units.join('|')})(?:\\^?([23])|([²³]))?(?![\\p{L}\\d(^²³'’_])`,
        'gu',
    );
    return text.replace(pattern, (match, digit, unit, power = '', sign = '') => {
        const exponent = power || { '²': '2', '³': '3' }[sign] || '';
        return `${digit}⟨${unit}${exponent}⟩`;
    });
}

/**
 * Retire les unités d'un calcul.
 *
 * @param {string} text Calcul.
 * @return {string} Nombres seuls.
 */
export function eraseUnits(text) {
    return text.replace(MARK_PATTERN, '');
}

/**
 * Dit si un calcul contient une unité.
 *
 * @param {string} text Calcul.
 * @return {boolean} Vrai si c'est le cas.
 */
export function hasUnits(text) {
    return eraseUnits(text) !== text;
}

/**
 * Dit si un membre n'est qu'une mesure, comme 25 cm.
 *
 * @param {string} text Membre.
 * @return {boolean} Faux pour un calcul.
 */
export function isMeasure(text) {
    return MEASURE_PATTERN.test(text);
}

/**
 * Sépare un nombre et son unité.
 *
 * @param {string} text Par exemple « 4⟨m2⟩ », ou « 4 ».
 * @return {{number: string, unit: string, factor: number}} Nombre, unité à afficher et valeur de
 *     l'unité, 1 s'il n'y en a pas.
 */
export function splitMeasure(text) {
    const [, number, unit = '', power = ''] = text.match(/^([^⟨]*)(?:⟨(\D+)(\d?)⟩)?$/);
    return {
        number,
        unit: unit + ({ 2: '²', 3: '³' }[power] || ''),
        factor: unit ? UNIT_VALUES[unit] ** Number(power || 1) : 1,
    };
}
