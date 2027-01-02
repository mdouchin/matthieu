/**
 * @file Accès aux modules pour les tests et la console.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import * as display from './math/display.js';
import * as richText from './math/rich-text.js';
import * as solution from './math/solution.js';
import * as appInfo from './content/app-info.js';
import * as chapters from './content/chapters.js';
import * as exercises from './content/exercises.js';
import * as formulas from './content/formulas.js';
import * as filters from './content/filters.js';
import * as questions from './content/questions.js';
import * as sheets from './content/sheets.js';
import * as skills from './content/skills.js';
import * as constants from './core/constants.js';
import * as dates from './core/dates.js';
import * as router from './core/router.js';
import * as state from './core/state.js';
import * as registry from './exercises/registry.js';
import * as backup from './learning/backup.js';
import * as exam from './learning/exam.js';
import * as freeSeries from './learning/free-series.js';
import * as chapterCheck from './learning/chapter-check.js';
import * as lessonSteps from './learning/lesson-steps.js';
import * as path from './learning/path.js';
import * as pathDiagnosis from './learning/path-diagnosis.js';
import * as pathSeries from './learning/path-series.js';
import * as automatismSeries from './learning/automatism-series.js';
import * as automatisms from './content/automatisms.js';
import * as runningWork from './learning/running-work.js';
import * as savedSeries from './learning/saved-series.js';
import * as progress from './learning/progress.js';
import * as reviews from './learning/reviews.js';
import * as series from './learning/series.js';
import * as suggestedLevel from './learning/suggested-level.js';
import * as testBuilder from './learning/test-builder.js';
import * as testResults from './learning/test-results.js';
import * as testSeries from './learning/test-series.js';

/**
 * Rend les fonctions de l'application accessibles aux tests et à la console du navigateur,
 * dans `window.matthieu`. L'application elle-même ne s'en sert pas.
 *
 * @return {void}
 */
export function exposeForTests() {
    window.matthieu = {
        ...appInfo,
        ...backup,
        ...chapterCheck,
        ...chapters,
        ...constants,
        ...dates,
        ...display,
        ...richText,
        ...exam,
        ...exercises,
        ...filters,
        ...formulas,
        ...freeSeries,
        ...lessonSteps,
        ...path,
        ...pathDiagnosis,
        ...pathSeries,
        ...progress,
        ...questions,
        ...registry,
        ...reviews,
        ...runningWork,
        ...automatisms,
        ...automatismSeries,
        ...savedSeries,
        ...router,
        ...series,
        ...sheets,
        ...skills,
        ...solution,
        ...state,
        ...suggestedLevel,
        ...testBuilder,
        ...testResults,
        ...testSeries,
    };
}
