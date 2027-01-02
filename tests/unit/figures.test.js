/**
 * @file Dessins des fiches : présents, et justes.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { SHEETS } from '../../src/content/sheets.js';
import { readArcs } from '../../src/math/arcs.js';
import { readChain } from '../../src/math/chain.js';
import { readCurves } from '../../src/math/curve.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { renderFigure } from '../../src/math/figure.js';

/** Fiches qui sont seulement des techniques de calcul : un dessin n'y montrerait rien. */
const WITHOUT_FIGURE = [
    'produit-nul',
    'somme',
    'factoriser',
    'operations',
    'quotient-derivee',
    'exp-transformer',
    'exp-demontrer',
];

/** Toutes les figures des fiches, celles des groupes comprises. */
const FIGURES = SHEETS.flatMap(({ id, blocks }) =>
    blocks
        .filter(({ type }) => type === 'figure')
        .flatMap(({ text }) => text.replace('group:', '').split(' // '))
        .map((text) => ({ id, text: text.trim().split(' => ')[0] })),
);

/**
 * Liste les figures d'une sorte.
 *
 * @param {string} kind Début de la description.
 * @return {{id: string, text: string}[]} Figures, avec leur fiche.
 */
function listFigures(kind) {
    const figures = FIGURES.filter(({ text }) => text.startsWith(`${kind}:`));
    assert.ok(figures.length > 0, kind);
    return figures;
}

test('chaque fiche montre quelque chose, sauf les techniques de calcul', () => {
    const missing = SHEETS.filter(
        ({ blocks }) => !blocks.some(({ type }) => type === 'figure'),
    ).map(({ id }) => id);
    assert.deepEqual(missing.sort(), [...WITHOUT_FIGURE].sort());
});

test('les points marqués sont sur une courbe, ou au pied de l’axe de symétrie', () => {
    for (const { id, text } of listFigures('curve')) {
        const { curves, dashed, points, names, axis, path } = readCurves(text);
        assert.ok(names.length <= points.length, `${id} : un nom sans point`);
        for (const [left, top] of points) {
            const images = [...curves, ...dashed].map((curve) => evaluateText(curve, { x: left }));
            const isOnCurve = images.some((image) => Math.abs(image - top) < 0.05);
            const isOnPath = path.some((point) => point.join() === `${left},${top}`);
            const isFoot = left === axis && top === 0;
            assert.ok(
                isOnCurve || isOnPath || isFoot,
                `${id} : (${left} ; ${top}) dans « ${text} »`,
            );
        }
    }
});

test('les droites en pointillés touchent ou coupent la courbe aux points marqués', () => {
    for (const { id, text } of listFigures('curve')) {
        const { dashed, points } = readCurves(text);
        for (const line of dashed) {
            const isUsed = points.some(
                ([left, top]) => Math.abs(evaluateText(line, { x: left }) - top) < 1e-9,
            );
            assert.ok(isUsed, `${id} : ${line}`);
        }
    }
});

test('la ligne brisée d’Euler multiplie l’ordonnée par 1 + h à chaque pas', () => {
    const { text } = listFigures('curve').find(({ id }) => id === 'exp-algorithmes');
    const { path } = readCurves(text);
    assert.equal(path.length, 5);
    for (const [index, [left, top]] of path.entries()) {
        assert.deepEqual([left, top], [index / 2, 1.5 ** index]);
    }
});

test('chaînes de nombres : chaque flèche dit vrai', () => {
    let count = 0;
    for (const { id, text } of listFigures('chain')) {
        const { terms, operation } = readChain(text);
        for (const [index, term] of terms.slice(1).entries()) {
            if (/^\d+$/.test(term)) {
                const found = evaluateText(`${terms[index]} ${operation}`);
                assert.equal(found, Number(term), `${id} : ${text}`);
                count += 1;
            }
        }
    }
    assert.ok(count >= 6);
});

test('radian : l’arc d’un radian est aussi long que le rayon, et π fait le demi-tour', () => {
    const [unit, half, double] = listFigures('arcs').map(({ text }) => readArcs(text));
    const listArcs = (elements) =>
        elements
            .filter(({ kind }) => kind === 'arc')
            .map(({ values: [radius, start, end] }) => radius * (end - start));
    const [ray] = unit.filter(({ kind }) => kind === 'ray');
    assert.deepEqual(listArcs(unit), [ray.values[0]]);
    const [first, second, third, rest] = listArcs(half);
    assert.deepEqual([first, second, third], [1, 1, 1]);
    assert.ok(Math.abs(3 + rest - Math.PI) < 1e-9);
    const [small, large] = listArcs(double);
    assert.equal(large, 2 * small);
});

test('dessins inconnus : refusés avec un message', () => {
    assert.throws(() => renderFigure('arcs: carré 1'), /élément inconnu/);
    assert.throws(() => renderFigure('sets: tout'), /partie inconnue/);
    assert.throws(() => renderFigure('curve: x | couleur: rouge'), /option inconnue/);
});

test('nuage : seuls les termes au-dessus du seuil sont colorés', () => {
    const html = renderFigure('cloud: 1 ; 3 ; 4 ; 5 | y: 0..6 | level: 4');
    assert.equal(html.match(/over-level/g).length, 1);
});
