/**
 * @file Problèmes : figures lisibles, formules bien coupées, devoir du plus simple au plus dur.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawExercise, EXERCISES, getExercise } from '../../src/content/exercises.js';
import { LEVELS } from '../../src/core/constants.js';
import { store } from '../../src/core/state.js';
import { startExam } from '../../src/learning/exam.js';
import { renderFigure } from '../../src/math/figure.js';

/** Tirages contrôlés pour chaque figure. */
const DRAW_COUNT = 30;

/** Place d'une étiquette : hauteur, et largeur de la moitié d'une lettre. */
const LABEL_HEIGHT = 13;
const HALF_LETTER = 4.5;

const PROBLEMS = EXERCISES.filter(({ type }) => type === 'problem');

/**
 * Lit les étiquettes d'un plan.
 *
 * @param {string} figure Description du plan.
 * @return {{left: number, top: number, text: string}[]} Étiquettes.
 */
function readLabels(figure) {
    const matches = renderFigure(figure).matchAll(
        /<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)/g,
    );
    return [...matches].map(([, left, top, text]) => ({
        left: Number(left),
        top: Number(top),
        text,
    }));
}

/**
 * Dit si deux étiquettes se touchent.
 *
 * @param {{left: number, top: number, text: string}} first Étiquette.
 * @param {{left: number, top: number, text: string}} second Étiquette.
 * @return {boolean} Vrai si elles se touchent.
 */
function areTouching(first, second) {
    const width = (first.text.length + second.text.length) * HALF_LETTER;
    return (
        Math.abs(first.top - second.top) < LABEL_HEIGHT &&
        Math.abs(first.left - second.left) <= width
    );
}

test('plans : aucune étiquette n’est coupée, ni n’en touche une autre', () => {
    for (const problem of PROBLEMS.filter(({ figure = '' }) => figure.startsWith('plan:'))) {
        for (let seed = 0; seed < DRAW_COUNT; seed++) {
            const { figure } = drawExercise(problem, seed);
            const labels = readLabels(figure);
            const [, height] = renderFigure(figure).match(/viewBox="0 0 \d+ (\d+)"/);
            assert.ok(
                labels.every(({ top }) => top > LABEL_HEIGHT && top < height),
                `${problem.id}#${seed} : étiquette coupée`,
            );
            labels.forEach((label, rank) => {
                const isClear = labels.slice(0, rank).every((other) => !areTouching(label, other));
                assert.ok(isClear, `${problem.id}#${seed} : ${label.text}`);
            });
        }
    }
});

test('quotient de longueurs : (MN)/(AC), et non MN/AC, où la barre ne couvre que A', () => {
    for (const problem of PROBLEMS) {
        assert.doesNotMatch(JSON.stringify(problem), /\/[A-Z]{2}/, problem.id);
    }
});

test('devoir blanc : le problème le plus simple vient en premier', () => {
    for (let trial = 0; trial < DRAW_COUNT; trial++) {
        startExam('second-degre');
        const ranks = store
            .get('exam')
            .exerciseIds.problemes.map((id) => LEVELS.indexOf(getExercise(id).level));
        assert.ok(ranks[0] <= ranks[1]);
    }
});
