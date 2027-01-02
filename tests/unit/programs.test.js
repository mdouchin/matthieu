/**
 * @file Programmes des énoncés et des fiches : exécutés par Python, puis comparés aux réponses.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';

import { drawExercise, EXERCISES } from '../../src/content/exercises.js';
import { SHEETS } from '../../src/content/sheets.js';
import { throwDarts } from '../../src/math/darts.js';
import { evaluateText } from '../../src/math/evaluate.js';
import { renderProgram } from '../../src/math/program.js';

/** Tirages exécutés pour chaque exercice. */
const DRAW_COUNT = 25;

/** Caractères qui tiennent dans la largeur d'un écran de 320 px. */
const LINE_LENGTH = 27;

/** Programme Python qui exécute une liste de programmes, et rend ce qu'ils affichent. */
const RUNNER = `
import contextlib, io, json, random, sys
outputs = []
for source in json.load(sys.stdin):
    random.seed(1)
    output = io.StringIO()
    try:
        with contextlib.redirect_stdout(output):
            exec(source, {})
        outputs.append(output.getvalue().strip())
    except Exception as error:
        outputs.append(type(error).__name__)
print(json.dumps(outputs))
`;

/**
 * Exécute des programmes tels que l'élève les voit.
 *
 * @param {string[]} figures Descriptions « code: … ».
 * @return {string[]} Ce que chacun affiche, ou le nom de son erreur.
 */
function run(figures) {
    const sources = figures.map(
        (figure) =>
            renderProgram(figure)
                .replace(/^<pre[^>]*>|<\/pre>$/g, '')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/&quot;/g, '"')
                .replace(/&amp;/g, '&')
                .replace(/\u00a0/g, ' '), // espace insécable, ajoutée devant « % »
    );
    const input = JSON.stringify(sources);
    return JSON.parse(execFileSync('python3', ['-c', RUNNER], { input, encoding: 'utf8' }));
}

/**
 * Tire plusieurs fois les questions des exercices voulus.
 *
 * @param {RegExp} pattern Identifiants voulus.
 * @return {{id: string, text: string, figure: string, expect: string, options: string[]}[]} Questions.
 */
function drawAll(pattern) {
    const exercises = EXERCISES.filter(({ id, questions }) => pattern.test(id) && questions);
    assert.ok(exercises.length > 0, String(pattern));
    return exercises.flatMap((exercise) =>
        Array.from({ length: DRAW_COUNT }, (empty, seed) => drawExercise(exercise, seed))
            .flatMap(({ questions }) => questions)
            .map((question) => ({ ...question, id: exercise.id })),
    );
}

test('exercices : Python affiche bien la réponse attendue', () => {
    const questions = drawAll(/-(?:alg|lis|ech|pyt)-/).filter(
        ({ id, figure = '', expect }) =>
            id !== 'su-pyt-14' && // on y compte les nombres affichés
            expect === 'number' &&
            figure.includes('print(') &&
            !/…|random/.test(figure) &&
            !/while ecart/.test(figure), // début du programme donné dans l'énoncé
    );
    const outputs = run(questions.map(({ figure }) => figure));
    const ids = new Set(questions.map(({ id }) => id));
    for (const id of [
        'su-pyt-10',
        'su-pyt-18',
        'su-lis-04',
        'su-lis-08',
        'de-alg-05',
        'de-alg-08',
        'pb-alg-10',
        'al-alg-06',
        'al-ech-01',
    ]) {
        assert.ok(ids.has(id), id);
    }
    for (const [index, { id, figure, options }] of questions.entries()) {
        const last = Number(outputs[index].split('\n').pop());
        const message = `${id} : ${figure} → ${outputs[index]}, et non ${options[0]}`;
        assert.ok(Math.abs(last - evaluateText(options[0])) < 1e-9, message);
    }
});

test('listes à choisir : Python donne la bonne, et aucune autre', () => {
    const questions = drawAll(/^su-lis-03/);
    const outputs = run(questions.map(({ text }) => `code: print(${text.match(/`(.+)`/)[1]})`));
    for (const [index, { options }] of questions.entries()) {
        const matches = options.filter((option) => option === `\`${outputs[index]}\``);
        assert.deepEqual(matches, [options[0]], outputs[index]);
    }
});

test('listes : valeurs comptées par Python', () => {
    const questions = drawAll(/^su-lis-(?:05|09|10)/);
    const programs = questions.map(({ id, text }) => {
        const codes = [...text.matchAll(/`([^`]+)`/g)].map(([, code]) => code);
        const list = codes.pop();
        const count = id === 'su-lis-10' ? `len(set(${list}))` : `len(${list})`;
        return `code: ${[...codes, `print(${count})`].join(' | ')}`;
    });
    assert.deepEqual(
        run(programs),
        questions.map(({ options }) => options[0]),
    );
});

test('programmes : aucune ligne coupée sur un petit téléphone', () => {
    const figures = [
        ...drawAll(/-(?:alg|lis|ech|pyt)-/).map(({ figure = '' }) => figure),
        ...SHEETS.flatMap(({ blocks }) => blocks.map(({ text = '' }) => text)),
    ].filter((text) => text.startsWith('code:'));
    const lines = figures.flatMap((text) => text.replace('code: ', '').split(' | '));
    const long = lines.filter((line) => line.replace(/→ /g, '    ').length > LINE_LENGTH);
    assert.deepEqual([...new Set(long)], []);
});

test('ligne qui manque : avec la réponse, le programme fait ce que l’on demande', () => {
    const fill = ({ figure, options }, rank) =>
        figure.replace('→ …', `→ ${options[rank].replace(/`/g, '')}`);
    const [sequence] = drawAll(/^su-lis-07/);
    const [, slope, first] = sequence.text.match(/= (\d+)n \+ (\d+)/).map(Number);
    const terms = [0, 1, 2, 3, 4].map((rank) => slope * rank + first);
    const outputs = run([0, 1, 2, 3].map((rank) => fill(sequence, rank)));
    assert.deepEqual(JSON.parse(outputs[0]), terms);
    assert.ok(outputs.slice(1).every((output) => output !== outputs[0]));
    assert.equal(outputs[2], 'IndexError');
    const [slopes] = drawAll(/^de-alg-06/);
    const program = fill(slopes, 0).replace('code: ', 'code: def f(x): | → return x**2 | ');
    const point = Number(slopes.figure.match(/a = (\d)/)[1]);
    const gap = JSON.parse(run([program])[0]).pop() - 2 * point;
    assert.ok(gap > 0 && gap < 0.1);
});

test('fiches : chaque programme affiche ce que dit le texte', () => {
    const programs = SHEETS.flatMap(({ id, blocks }) =>
        blocks.flatMap(({ type, text }, index) =>
            type === 'figure' && text.startsWith('code:') && text.includes('print(')
                ? [{ id, text, next: blocks[index + 1]?.text || '' }]
                : [],
        ),
    );
    const outputs = run(programs.map(({ text }) => text));
    let count = 0;
    for (const [index, { id, text, next }] of programs.entries()) {
        assert.doesNotMatch(outputs[index], /Error$/, `${id} : ${text}`);
        const [, announced] = next.match(/affiche `(\[.+?\])`/) || [];
        if (announced) {
            assert.equal(outputs[index], announced, id);
            count += 1;
        }
    }
    assert.ok(count >= 4);
});

test('Monte-Carlo : les programmes approchent π et 1/3, le texte décrit les dessins', () => {
    const { blocks } = SHEETS.find(({ id }) => id === 'monte-carlo');
    const figures = blocks.filter(({ type }) => type === 'figure').map(({ text }) => text);
    const [circle, parabola] = run(figures.filter((text) => text.startsWith('code:'))).map(Number);
    assert.ok(Math.abs(circle - Math.PI) < 0.08, circle);
    assert.ok(Math.abs(parabola - 1 / 3) < 0.03, parabola);
    const words = blocks.map(({ text = '' }) => text).join(' ');
    for (const text of figures.filter((figure) => figure.startsWith('darts:'))) {
        const { hits, points } = throwDarts(text);
        assert.ok(words.includes(`Ici, ${hits.length} points sur ${points.length}`), text);
    }
});

test('Monte-Carlo : réponses recalculées', () => {
    const read = (text) => (text.replace(/(\d) (?=\d{3})/g, '$1').match(/\d+/g) || []).map(Number);
    const formulas = {
        'pb-alg-01': ([total, , hits]) => (4 * hits) / total,
        'pb-alg-02': ([width, height, zone]) => zone / (width * height),
        'pb-alg-07': ([percent, total]) => (percent / 100) * total,
        'pb-alg-08': ([, side, total, hits]) => (side ** 2 * hits) / total,
    };
    for (const { id, text, options } of drawAll(/^pb-alg-0[1278]/)) {
        const found = formulas[id](read(text));
        assert.ok(Math.abs(found - evaluateText(options[0])) < 1e-9, `${id} : ${text}`);
    }
});

test('bases de Python : réponses écrites dans l’énoncé, et nombres affichés', () => {
    const inline = drawAll(/^su-pyt-0[25]/);
    assert.deepEqual(
        run(inline.map(({ text }) => `code: ${text.match(/`(.+?)`/)[1]}`)),
        inline.map(({ options }) => options[0]),
    );
    const counted = drawAll(/^su-pyt-14/);
    assert.deepEqual(
        run(counted.map(({ figure }) => figure)).map((output) => output.split('\n').length),
        counted.map(({ options }) => Number(options[0])),
    );
    const loops = drawAll(/^su-pyt-11/);
    assert.deepEqual(
        run(loops.map(({ text }) => `code: print(len(${text.match(/range\(.+?\)/)[0]}))`)),
        loops.map(({ options }) => options[0]),
    );
    const clocks = drawAll(/^su-pyt-09/);
    assert.deepEqual(
        run(clocks.map(({ figure }) => figure)),
        clocks.map(({ options }) => options[0].replace(/`/g, '')),
    );
});

test('bases de Python : une seule des lignes proposées convient', () => {
    const expected = {
        'su-pyt-06': ([first, second]) => String(2 * (first + second)),
        'su-pyt-16': ([factor]) =>
            Array.from({ length: 10 }, (empty, rank) => factor * (rank + 1)).join('\n'),
        'su-pyt-19': ([first, second]) => `${second} ${first}`,
    };
    for (const { id, text, figure, options } of drawAll(/^su-pyt-(?:06|16|19)/)) {
        const source = id === 'su-pyt-16' ? text : figure;
        const wanted = expected[id](source.match(/\d+/g).map(Number));
        const outputs = run(options.map((option) => figure.replace('…', option.replace(/`/g, ''))));
        assert.deepEqual(
            outputs.map((output) => output === wanted),
            [true, false, false, false],
            `${id} : ${figure}`,
        );
    }
});
