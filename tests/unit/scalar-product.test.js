/**
 * @file Produit scalaire : réponses recalculées avec des coordonnées.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { drawExercise, EXERCISES } from '../../src/content/exercises.js';
import { evaluateText } from '../../src/math/evaluate.js';

/** Tirages recalculés pour chaque exercice. */
const DRAW_COUNT = 60;

const SQRT3 = Math.sqrt(3);

/**
 * Retire les parenthèses autour d'une fraction seule : « -(15/2) » devient « -15/2 ».
 *
 * @param {string} text Énoncé.
 * @return {string} Texte plus simple à lire.
 */
function simplify(text) {
    return text.replace(/\(([\d/]+)\)/g, '$1');
}

/**
 * Calcule un produit scalaire.
 *
 * @param {number[]} first Coordonnées.
 * @param {number[]} second Coordonnées.
 * @return {number} Produit scalaire.
 */
function dot(first, second) {
    return first[0] * second[0] + first[1] * second[1];
}

/**
 * Calcule les coordonnées d'un vecteur.
 *
 * @param {number[]} start Départ.
 * @param {number[]} end Arrivée.
 * @return {number[]} Coordonnées.
 */
function subtract(start, end) {
    return [end[0] - start[0], end[1] - start[1]];
}

/**
 * Calcule le produit « vec(AB) • vec(CD) » écrit dans un énoncé, avec des points placés ici.
 *
 * @param {string} text Énoncé.
 * @param {Object<string, number[]>} points Coordonnées de chaque point.
 * @return {number} Valeur.
 */
function measure(text, points) {
    const [, first, second] = text.match(/vec\((\w\w)\) • vec\((\w\w)\)\$(?: =|[.\s]*$| à)/) || [];
    assert.ok(first, text);
    const read = (name) => subtract(points[name[0]], points[name[1]]);
    return dot(read(first), read(second));
}

/**
 * Place un triangle dont on connaît les trois côtés.
 *
 * @param {number[]} sides AB, AC et BC.
 * @return {Object<string, number[]>} Points A, B et C, et milieu M de [BC].
 */
function placeTriangle([sideAB, sideAC, sideBC]) {
    const left = (sideAB ** 2 + sideAC ** 2 - sideBC ** 2) / (2 * sideAB);
    const top = Math.sqrt(sideAC ** 2 - left ** 2);
    return { A: [0, 0], B: [sideAB, 0], C: [left, top], M: [(sideAB + left) / 2, top / 2] };
}

/**
 * Tire de nombreuses fois un exercice, et compare sa réponse à un calcul indépendant.
 *
 * @param {string} id Exercice.
 * @param {function(Object): number|number[]} compute Calcul, à partir de `text`, des nombres qui
 *     suivent un signe égal (`values`), des couples de coordonnées (`pairs`) et de l'angle en
 *     radians (`angle`).
 * @return {void}
 */
function verify(id, compute) {
    const exercise = EXERCISES.find((item) => item.id === id);
    for (let seed = 0; seed < DRAW_COUNT; seed++) {
        const drawn = drawExercise(exercise, seed);
        const [{ figure = '', options, ...question }] = drawn.questions;
        const text = simplify(question.text);
        const readAll = (pattern) =>
            [...text.matchAll(pattern)].map((match) =>
                match.slice(1).map((part) => evaluateText(part)),
            );
        const found = compute({
            text,
            figure,
            values: readAll(/= \(?(-?[\d/]+(?:√\d+)?)(?![\w ]*•)/g).flat(),
            pairs: readAll(/\((-?[\d/]+) ; (-?[\d/]+)\)/g),
            angle: (Number((text.match(/(\d+)°/) || [])[1]) * Math.PI) / 180,
        });
        const expected = options[0].split(' ; ').map((part) => evaluateText(part));
        const message = `${id} : ${text} → ${options[0]}, et non ${found}`;
        for (const [index, value] of [found].flat().entries()) {
            assert.ok(Math.abs(value - expected[index]) < 1e-6, message);
        }
        assert.equal([found].flat().length, expected.length, message);
    }
}

test('avec un angle', () => {
    verify('ps-ang-01', ({ values, angle }) => values[0] * values[1] * Math.cos(angle));
    verify('ps-ang-02', ({ text, values: [first, second] }) =>
        text.includes('même sens') ? first * second : -first * second,
    );
    verify('ps-ang-04', ({ values, angle }) => values[0] * values[1] * Math.cos(angle));
    verify('ps-ang-07', ({ values, angle }) => values[0] / values[1] / Math.cos(angle));
    verify('ps-ang-08', ({ text, angle }) => {
        const [distance, force] = [/sur (\d+) m/, /de (\d+) newtons/].map((pattern) =>
            Number(text.match(pattern)[1]),
        );
        return force * distance * Math.cos(angle);
    });
});

test('figures régulières, reconstruites point par point', () => {
    const readSide = (text) => Number(text.match(/(?:côté|mesurent) (\d+)/)[1]);
    verify('ps-ang-05', ({ text }) => {
        const side = readSide(text);
        return measure(text, { A: [0, 0], B: [side, 0], C: [side / 2, (side * SQRT3) / 2] });
    });
    const placeSquare = (side) => ({
        A: [0, 0],
        B: [side, 0],
        C: [side, side],
        D: [0, side],
    });
    verify('ps-ang-06', ({ text }) => measure(text, placeSquare(readSide(text))));
    verify('ps-pro-09', ({ text }) => {
        const side = readSide(text);
        return measure(text, { ...placeSquare(side), I: [side / 2, side] });
    });
    verify('ps-met-04', ({ text }) => {
        const side = readSide(text);
        const middles = { I: [side, side / 2], J: [side / 2, side] };
        return measure(text, { ...placeSquare(side), ...middles });
    });
    verify('ps-ang-09', ({ text }) => {
        const side = readSide(text);
        const corners = [...'ABCDEF'].map((name, index) => [
            name,
            [side * Math.cos((index * Math.PI) / 3), side * Math.sin((index * Math.PI) / 3)],
        ]);
        return measure(text, { O: [0, 0], ...Object.fromEntries(corners) });
    });
});

test('rectangles et triangles rectangles', () => {
    const placeRectangle = ([width, height]) => ({
        A: [0, 0],
        B: [width, 0],
        C: [width, height],
        D: [0, height],
    });
    for (const id of ['ps-pro-03', 'ps-pro-04', 'ps-met-05']) {
        verify(id, ({ text, values }) => measure(text, placeRectangle(values)));
    }
    verify('ps-agl-09', ({ values }) => {
        const { A, B, C, D } = placeRectangle(values);
        const [first, second] = [subtract(A, C), subtract(B, D)];
        return dot(first, second) / Math.hypot(...first) / Math.hypot(...second);
    });
    verify('ps-met-06', ({ text, values: [width, height] }) =>
        measure(text, { A: [0, 0], B: [width, 0], C: [0, height], M: [width / 2, height / 2] }),
    );
    verify('ps-met-07', ({ values: [width, height] }) => {
        const ratio = width ** 2 / (width ** 2 + height ** 2); // projeté de B sur (AC)
        return Math.hypot(ratio * width, ratio * height);
    });
    verify('ps-met-08', ({ values: [width, height, gap] }) => (width * gap) / height);
});

test('avec un projeté', () => {
    verify('ps-pro-01', ({ values: [side, foot] }) => side * foot);
    verify('ps-pro-02', ({ values: [side, foot] }) => -side * foot);
    verify('ps-pro-05', ({ values: [side, product] }) => product / side);
    verify('ps-pro-06', ({ text, values: [side, base] }) => {
        const height = Math.sqrt(side ** 2 - base ** 2 / 4);
        return measure(text, { B: [0, 0], C: [base, 0], A: [base / 2, height] });
    });
    verify('ps-pro-07', ({ text, figure }) => {
        const [bottom, top, height] = [/s (\d+)/, /n (\d+)/, /w (\d+)$/].map((pattern) =>
            Number(figure.match(pattern)[1]),
        );
        return measure(text, { A: [0, 0], B: [bottom, 0], C: [top, height] });
    });
    verify('ps-pro-08', ({ text, values: [side, first, second] }) =>
        measure(text, { A: [0, 0], B: [side, 0], C: [first, 3], D: [second, -2] }),
    );
    verify('ps-mab-09', ({ values: [side, product] }) => product / side);
});

test('avec des coordonnées', () => {
    const readTriangle = ([first, second, third]) => ({ A: first, B: second, C: third });
    verify('ps-coo-01', ({ pairs }) => dot(...pairs));
    verify('ps-coo-02', ({ pairs: [pair] }) => Math.hypot(...pair));
    verify('ps-coo-03', ({ pairs }) => Math.hypot(...subtract(...pairs)) ** 2);
    verify('ps-coo-04', ({ text, pairs }) => measure(text, readTriangle(pairs)));
    verify('ps-coo-09', ({ pairs: [first, second] }) =>
        Math.hypot(first[0] + second[0], first[1] + second[1]),
    );
    verify(
        'ps-agl-04',
        ({ pairs: [first, second] }) =>
            dot(first, second) / Math.hypot(...first) / Math.hypot(...second),
    );
    const readAngle = (first, second) =>
        (Math.acos(dot(first, second) / Math.hypot(...first) / Math.hypot(...second)) * 180) /
        Math.PI;
    verify('ps-agl-05', ({ pairs }) => readAngle(...pairs));
    verify('ps-agl-06', ({ pairs: [start, second, third] }) =>
        readAngle(subtract(start, second), subtract(start, third)),
    );
    verify('ps-agl-07', ({ pairs }) => Math.round(readAngle(...pairs)));
});

test('triangles dont on connaît les côtés', () => {
    for (const id of ['ps-nor-03', 'ps-nor-09']) {
        verify(id, ({ text, values }) => measure(text, placeTriangle(values)));
    }
    verify('ps-met-09', ({ values }) => Math.hypot(...placeTriangle(values).M) ** 2);
    /**
     * Calcule le cosinus de l'angle en A, à partir des trois côtés.
     *
     * @param {{values: number[]}} question Énoncé lu.
     * @return {number} Cosinus.
     */
    const readCosine = ({ values }) => {
        const { C } = placeTriangle(values);
        return C[0] / Math.hypot(...C);
    };
    verify('ps-lon-04', readCosine);
    verify('ps-lon-05', (question) => (Math.acos(readCosine(question)) * 180) / Math.PI);
    const placeSides = (first, second, angle) =>
        Math.hypot(first - second * Math.cos(angle), second * Math.sin(angle));
    for (const id of ['ps-lon-01', 'ps-lon-02']) {
        verify(id, ({ values: [first, second], angle }) => placeSides(first, second, angle) ** 2);
    }
    verify('ps-lon-06', ({ values: [first, second], angle }) => placeSides(first, second, angle));
    verify(
        'ps-lon-08',
        ({ values: [first, second], angle }) =>
            Math.hypot(first + second * Math.cos(angle), second * Math.sin(angle)) ** 2,
    );
    verify('ps-lon-09', ({ text, angle }) => {
        const [first, second] = [...text.matchAll(/(\d+) km\/h/g)].map(([, speed]) =>
            Number(speed),
        );
        return placeSides(first, second, angle) * Number(text.match(/après (\d+) h/)[1]);
    });
    verify('ps-lon-07', ({ values: [sideAC, sideBC], angle }) => {
        const top = sideAC * Math.sin(angle);
        const gap = Math.sqrt(sideBC ** 2 - top ** 2);
        return [sideAC * Math.cos(angle) - gap, sideAC * Math.cos(angle) + gap];
    });
});

test('avec des normes : deux vecteurs reconstruits', () => {
    /**
     * Construit deux vecteurs de normes données, dont on connaît le produit scalaire.
     *
     * @param {number} first Première norme.
     * @param {number} second Seconde norme.
     * @param {number} product Produit scalaire.
     * @return {number[][]} Vecteurs.
     */
    const build = (first, second, product) => {
        const left = product / first;
        return [
            [first, 0],
            [left, Math.sqrt(second ** 2 - left ** 2)],
        ];
    };
    const combine = ([first, second], left, right) =>
        Math.hypot(left * first[0] + right * second[0], left * first[1] + right * second[1]);
    verify('ps-nor-01', ({ values }) => combine(build(...values), 1, 1) ** 2);
    verify('ps-nor-02', ({ values }) => combine(build(...values), 1, -1) ** 2);
    verify('ps-nor-05', ({ values: [first, second], angle }) =>
        combine(build(first, second, first * second * Math.cos(angle)), 1, 1),
    );
    verify('ps-nor-08', ({ text, values }) => {
        const [, left, right] = text.match(/norm\((\d)vec\(u\) - (\d)vec/).map(Number);
        return combine(build(...values), left, -right) ** 2;
    });
    const findProduct = (first, second, sum) => (sum ** 2 - first ** 2 - second ** 2) / 2;
    verify('ps-nor-04', ({ values }) => findProduct(...values));
    verify('ps-nor-06', ({ values }) => findProduct(...values));
    verify(
        'ps-nor-07',
        ({ values: [first, second, sum] }) =>
            combine(build(first, second, findProduct(first, second, sum)), 1, -1) ** 2,
    );
    verify('ps-agl-01', ({ values: [first, second, product] }) => product / first / second);
    verify('ps-agl-02', ({ values: [first, second, product] }) =>
        Math.round((Math.acos(product / first / second) * 180) / Math.PI),
    );
    verify('ps-reg-07', ({ text, values }) => {
        const [first, second] = build(...values);
        const [, right = '1', left] = text.match(/\+ (\d)?vec\(v\)\) • \((\d)vec/);
        const sum = [first[0] + right * second[0], first[1] + right * second[1]];
        return dot(sum, [left * first[0] - second[0], left * first[1] - second[1]]);
    });
});

test('inconnues : chaque valeur trouvée annule bien l’équation', () => {
    /**
     * Remplace l'inconnue par chaque réponse, et vérifie que le calcul donne zéro.
     *
     * @param {string} id Exercice.
     * @param {function(number[][], string): number} compute Calcul, à partir des coordonnées.
     * @return {void}
     */
    const check = (id, compute) => {
        const exercise = EXERCISES.find((item) => item.id === id);
        for (let seed = 0; seed < DRAW_COUNT; seed++) {
            const [{ text, options }] = drawExercise(exercise, seed).questions;
            for (const option of options[0].split(' ; ')) {
                const readPairs = [...simplify(text).matchAll(/\(([^()$;]+) ; ([^()$;]+)\)/g)].map(
                    (match) =>
                        match.slice(1).map((part) => {
                            const value = evaluateText(option);
                            return evaluateText(part, { x: value, y: value });
                        }),
                );
                assert.ok(Math.abs(compute(readPairs, text)) < 1e-9, `${id} : ${text} → ${option}`);
            }
        }
    };
    const readTarget = (text) => Number(text.match(/= (-?\d+)\$\s?\?/)[1]);
    for (const id of ['ps-coo-05', 'ps-coo-08']) {
        check(id, (pairs, text) => dot(...pairs) - readTarget(text));
    }
    check('ps-coo-07', ([pair], text) => Math.hypot(...pair) - readTarget(text));
    for (const id of ['ps-ort-04', 'ps-ort-07', 'ps-ort-08']) {
        check(id, (pairs) => dot(...pairs));
    }
    check('ps-ort-06', ([start, second, third]) =>
        dot(subtract(start, second), subtract(start, third)),
    );
    check('ps-ort-09', ([first, second, third, fourth]) =>
        dot(subtract(first, second), subtract(third, fourth)),
    );
    check('ps-mab-08', ([first, second, point]) =>
        dot(subtract(point, first), subtract(point, second)),
    );
});

test('ensembles de points : vérifiés avec un point du cercle trouvé', () => {
    /**
     * Calcule le produit scalaire de MA et MB, avec M à une distance donnée du milieu de [AB].
     *
     * @param {number} width Longueur AB.
     * @param {number} distance Distance de M au milieu.
     * @return {number} Produit scalaire.
     */
    const place = (width, distance) => {
        const point = [distance * 0.6, distance * 0.8];
        return dot(subtract(point, [-width / 2, 0]), subtract(point, [width / 2, 0]));
    };
    verify('ps-mab-01', ({ values: [width, distance] }) => place(width, distance));
    verify('ps-mab-03', ({ values }) => Math.hypot(...values));
    verify('ps-mab-07', ({ values: [width] }) => place(width, 0));
    const exercise = EXERCISES.find(({ id }) => id === 'ps-mab-04');
    for (let seed = 0; seed < DRAW_COUNT; seed++) {
        const [{ text, options }] = drawExercise(exercise, seed).questions;
        const [width, product] = [...text.matchAll(/= (-?\d+)/g)].map(([, value]) => Number(value));
        assert.ok(Math.abs(place(width, Number(options[0])) - product) < 1e-9, text);
    }
});

test('lecture : la réponse vient bien de la figure dessinée', () => {
    const readArrows = (figure) =>
        [...figure.matchAll(/(?:arrow|force): (\S+) (\S+)/g)].map((match) =>
            subtract(...match.slice(1).map((point) => point.split(',').map(Number))),
        );
    for (const id of ['ps-lec-02', 'ps-lec-04', 'ps-lec-09']) {
        verify(id, ({ figure }) => dot(...readArrows(figure)));
    }
    verify('ps-lec-05', ({ figure }) => Math.hypot(...readArrows(figure)[0]));
    verify('ps-lec-07', ({ figure }) => {
        const [start, second, third] = figure
            .match(/line: (\S+) (\S+) (\S+)/)
            .slice(1)
            .map((point) => point.split(',').map(Number));
        return dot(subtract(start, second), subtract(start, third));
    });
});
