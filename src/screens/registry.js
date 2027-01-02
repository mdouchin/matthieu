/**
 * @file Liste des écrans, avec leur titre et leur famille.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { getFamily, NEUTRAL_FAMILY } from '../content/families.js';
import { SERIES_KINDS } from '../core/constants.js';
import { store } from '../core/state.js';

/**
 * Écrans : composant, titre, onglet actif et famille.
 * `isWork` est vrai pendant un exercice ou un devoir : le bandeau n'y montre pas les réglages.
 * `family` est la famille d'exercices qui donne sa couleur à l'écran ; sans elle, il est neutre.
 */
export const SCREENS = {
    home: { tag: 'm-home-screen', title: 'Mes chapitres', tab: 'home' },
    reviewResult: { tag: 'm-review-result-screen', title: 'Révisions', tab: 'home' },
    welcome: { tag: 'm-welcome-screen', title: 'Premiers pas', tab: 'home' },
    training: { tag: 'm-training-screen', title: '', tab: 'home', isWork: true },
    choose: {
        tag: 'm-choose-screen',
        title: 'S’entraîner',
        tab: 'choose',
    },
    dataCheck: { tag: 'm-data-check-screen', title: 'Contrôle', tab: 'choose' },
    path: { tag: 'm-path-screen', title: 'Mon parcours', tab: 'home' },
    summary: { tag: 'm-summary-screen', title: 'À retenir', tab: 'home', family: 'cours' },
    sheets: { tag: 'm-sheets-screen', title: 'Le cours', tab: 'home', family: 'cours' },
    basics: { tag: 'm-basics-screen', title: 'Le cours', tab: 'home', family: 'cours' },
    sheet: { tag: 'm-sheet-screen', title: 'Le cours', tab: 'home', family: 'cours' },
    tests: { tag: 'm-tests-screen', title: 'S’entraîner', tab: 'choose' },
    testResult: { tag: 'm-test-result-screen', title: 'S’évaluer', tab: 'choose' },
    examIntro: { tag: 'm-exam-intro-screen', title: 'S’évaluer', tab: 'choose' },
    mockExamIntro: {
        tag: 'm-mock-exam-intro-screen',
        title: 'S’évaluer',
        tab: 'choose',
    },
    exam: {
        tag: 'm-exam-screen',
        title: 'S’évaluer',
        tab: 'choose',
        isWork: true,
    },
    automatisms: {
        tag: 'm-automatisms-screen',
        title: 'Automatismes',
        tab: 'automatisms',
        family: 'automatismes',
    },
    automatismTheme: {
        tag: 'm-automatism-theme-screen',
        title: 'Automatismes',
        tab: 'automatisms',
        family: 'automatismes',
    },
    progress: { tag: 'm-progress-screen', title: 'Vos progrès', tab: 'progress' },
    settings: { tag: 'm-settings-screen', title: 'Réglages', tab: '' },
    backup: { tag: 'm-backup-screen', title: 'Réglages', tab: '' },
    about: { tag: 'm-about-screen', title: 'Réglages', tab: '' },
};

/**
 * Choisit la famille qui donne sa couleur à la page : celle de l'exercice, sinon celle de l'écran.
 * Les écrans généraux sont neutres.
 *
 * @return {string} Nom de la famille.
 */
export function getPageFamily() {
    const { screen } = store.get('route');
    const { exercise, kind } = store.get('series');
    if (screen === 'training' && kind === SERIES_KINDS.AUTOMATISM) {
        return 'automatismes';
    }
    if (screen === 'training' && exercise) {
        return exercise.type === 'formula' ? 'cours' : getFamily(exercise.skill);
    }
    return (SCREENS[screen] && SCREENS[screen].family) || NEUTRAL_FAMILY;
}
