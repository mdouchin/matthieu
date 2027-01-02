/**
 * @file Valeurs communes à toute l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/** Niveaux de difficulté, du plus simple au plus difficile. Ces noms sont enregistrés. */
export const LEVELS = ['bases', 'methodes', 'defis'];

/** Nom affiché de chaque niveau. */
export const LEVEL_NAMES = { bases: 'Bases', methodes: 'Méthodes', defis: 'Défis' };

/** Étoiles de chaque niveau. */
export const LEVEL_STARS = { bases: '★', methodes: '★★', defis: '★★★' };

/** Étoiles et nom, là où l'on choisit un niveau. */
export const LEVEL_LABELS = { bases: '★ Bases', methodes: '★★ Méthodes', defis: '★★★ Défis' };

/** Ce que l'on sait faire à chaque niveau. */
export const LEVEL_DESCRIPTIONS = {
    bases: 'Reconnaître les objets du cours et appliquer une formule directement.',
    methodes: 'Choisir la bonne méthode et la mener jusqu’au bout, sans guide.',
    defis: 'Combiner plusieurs notions, chercher, raisonner et démontrer.',
};

/** Durées, en millisecondes. */
export const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

/** Attente avant la prochaine révision, en minutes, selon la boîte (méthode de Leitner). */
export const REVIEW_DELAYS = [0.5, 10, 1440, 4320, 10080, 30240, 86400];

/** Boîte à partir de laquelle un exercice est acquis. */
export const LEARNED_BOX = 3;

/** Une réponse compte pour le niveau si l'exercice n'a pas été vu depuis ce délai. */
export const COLD_DELAY = 12 * HOUR;

/** Réponses « à froid » nécessaires pour juger un niveau. */
export const MIN_ANSWERS_FOR_LEVEL = 15;

/** Seuil de réussite d'un niveau ou d'un test. */
export const PASS_RATE = 0.7;

/** Note sur 20 à partir de laquelle un devoir est réussi. */
export const EXAM_PASS_MARK = 10;

/** Nature des séries d'exercices. */
export const SERIES_KINDS = {
    FREE: 'free',
    TEST: 'test',
    DAILY: 'daily',
    PRACTICE: 'practice',
    PATH: 'path',
    AUTOMATISM: 'automatism',
};

/** Parties du devoir. Ces noms sont enregistrés avec les résultats : ne pas les changer. */
export const EXAM_PART_IDS = ['flash', 'problemes'];

/** Parties de l'épreuve blanche, notées par l'application. Ces noms sont enregistrés aussi. */
export const MOCK_PART_IDS = ['automatismes', 'exercices'];

/** Maîtrise de la langue, dans l'épreuve blanche : l'élève l'évalue lui-même. */
export const LANGUAGE_PART_ID = 'langue';

/** Niveau d'un test qui couvre tous les niveaux. */
export const ALL_LEVELS = 'all';
