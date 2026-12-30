/**
 * @file État central de l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { SERIES_KINDS } from './constants.js';
import { loadPersistedState } from './persistence.js';
import { Store } from './store.js';

/**
 * État d'une série d'exercices avant son démarrage.
 *
 * @return {Object} Tranche « series ».
 */
export function createEmptySeries() {
    return {
        kind: SERIES_KINDS.FREE,
        phase: 'idle', // 'idle', 'empty', 'question', 'corrected' ou 'finished'
        answer: null, // dernière réponse : { isCorrect, text, details, verdict, hasGivenUp }
        exercise: null,
        questionNumber: 0, // change à chaque nouvelle question, même si l'exercice est le même
        position: 0,
        total: 0,
        score: 0,
        mistakes: [],
        recentKeys: [],
        startingLevel: null,
        practiceExercises: [],
        practiceLabel: '',
    };
}

/** État central : ce qui est enregistré, et ce qui ne vit que le temps de la visite. */
export const store = new Store({
    ...loadPersistedState(),
    route: { screen: '', options: {} },
    series: createEmptySeries(),
    draftFilters: null, // choix en cours sur l'écran « S'exercer », avant de commencer
    hint: '', // aide pour le clavier, sous la carte
    sheetsRoute: { screen: 'sheets', options: {} }, // dernier écran consulté sous l'onglet « Apprendre »
    welcomeLevel: null, // niveau choisi dans les premiers pas
    sheetBrowser: { level: '', query: '' },
    openPanels: {}, // volets dépliés à garder ouverts quand un écran est redessiné
    testChapter: '', // chapitre des tests de niveau ; vide pour suivre le réglage de la séance
    toast: null,
});
