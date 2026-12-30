/**
 * @file Contrôle du contenu en ligne de commande : npm run check:content.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { register } from 'node:module';
import { inspectLibrary } from './library.js';

/**
 * Affiche les problèmes trouvés et fait échouer la commande.
 *
 * @param {string[]} problems Problèmes.
 * @return {void}
 */
function reportProblems(problems) {
    console.error(`${problems.length} à corriger :\n- ${problems.join('\n- ')}`);
    process.exitCode = 1;
}

/**
 * Contrôle les énoncés : chacun est tiré de nombreuses fois, et chaque réponse est corrigée.
 *
 * @return {Promise<string[]>} Problèmes trouvés.
 */
async function checkStatements() {
    register('../tests/unit/content-hook.js', import.meta.url);
    const { checkContent } = await import('../src/learning/content-check.js');
    return checkContent();
}

const { library, problems } = inspectLibrary();
const allProblems = problems.length ? problems : await checkStatements();
if (allProblems.length) {
    reportProblems(allProblems);
} else {
    console.log(
        `Tout est en ordre : ${library.exercises.length} exercices, ${library.sheets.length} fiches.`,
    );
}
