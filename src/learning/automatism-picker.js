/**
 * @file Choix des questions d'une séance d'automatismes.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { EXERCISES } from '../content/exercises.js';
import { shuffle } from '../core/random.js';
import { getEntry, hasBeenSeen, isRipe } from './progress.js';

/** Part des révisions dans une séance, quand il reste des questions jamais vues. */
const REVIEW_SHARE = 0.6;

/**
 * Range les questions par utilité : des révisions, des nouveautés, puis ce qui est déjà su.
 *
 * @param {import('../content/exercises.js').Exercise[]} pool Questions possibles.
 * @param {number} count Longueur de la séance.
 * @return {import('../content/exercises.js').Exercise[]} Questions, de la plus utile à la moins utile.
 */
function sortByNeed(pool, count) {
    const byDate = (first, second) => getEntry(first).dueAt - getEntry(second).dueAt;
    const shuffled = shuffle(pool);
    const fresh = shuffled.filter((item) => !hasBeenSeen(item));
    const seen = shuffled.filter(hasBeenSeen).sort(byDate);
    const ripe = seen.filter(isRipe);
    const reviewCount = Math.ceil(count * REVIEW_SHARE);
    return [...ripe.slice(0, reviewCount), ...fresh, ...ripe.slice(reviewCount), ...seen];
}

/**
 * Choisit des questions variées : d'abord un thème différent à chaque fois, puis un savoir-faire
 * différent. Si elles manquent, les mêmes reviennent, avec d'autres nombres.
 *
 * @param {import('../content/exercises.js').Exercise[]} pool Questions possibles.
 * @param {number} count Nombre voulu.
 * @return {import('../content/exercises.js').Exercise[]} Questions, dans le désordre.
 */
export function pickAutomatisms(pool, count) {
    const sorted = sortByNeed(pool, count);
    const chosen = [];
    for (const field of ['chapter', 'skill', 'id']) {
        for (const item of sorted) {
            const isNew = chosen.every((other) => other[field] !== item[field]);
            if (chosen.length < count && isNew) {
                chosen.push(item);
            }
        }
    }
    const repeated = Array.from({ length: count }, (empty, index) => chosen[index % chosen.length]);
    return shuffle(repeated);
}

/**
 * Choisit une question facile du chapitre en cours : celui du dernier exercice vu.
 *
 * @return {import('../content/exercises.js').Exercise|null} Question déjà vue, ou null au début.
 */
export function pickChapterQuestion() {
    const seen = EXERCISES.filter(hasBeenSeen).sort(
        (first, second) => getEntry(second).seenAt - getEntry(first).seenAt,
    );
    if (!seen.length) {
        return null;
    }
    const [{ chapter }] = seen;
    const candidates = seen.filter(
        (item) => item.chapter === chapter && item.type === 'question' && item.level === 'bases',
    );
    return shuffle(candidates)[0] || null;
}
