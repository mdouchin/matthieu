/**
 * @file Bibliothèque : tout le contenu de data/, contrôlé ensemble.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { LEVELS } from '../src/core/constants.js';
import {
    readAutomatisms,
    readAutomatismSkills,
    readChecks,
    readFormulas,
    readProblems,
    readProofs,
    readQuestions,
} from './exercises.js';
import { readSheets } from './sheets.js';

/**
 * @typedef {Object} Library Tout le contenu.
 * @property {Object[]} exercises Questions, démonstrations et problèmes.
 * @property {Object[]} formulas Formules à connaître par cœur.
 * @property {Object[]} checks Questions des bilans de départ.
 * @property {Object[]} automatisms Questions d'automatismes.
 * @property {Object[]} automatismSkills Savoir-faire de ces questions.
 * @property {Object[]} sheets Fiches de cours.
 */

/**
 * Contrôle les identifiants et les niveaux.
 *
 * @param {Object[]} entries Exercices ou fiches : identifiant, niveau et endroit.
 * @return {string[]} Problèmes trouvés.
 */
function checkEntries(entries) {
    const problems = [];
    const places = new Map();
    for (const { id, level, place = `fiche ${id}` } of entries) {
        if (!id) {
            problems.push(`${place} : l’identifiant (id) manque`);
        } else if (places.has(id)) {
            problems.push(`${place} : l’identifiant ${id} sert déjà (${places.get(id)})`);
        }
        if (!LEVELS.includes(level)) {
            problems.push(`${place} : le niveau « ${level} » n’existe pas (${LEVELS.join(', ')})`);
        }
        places.set(id, place);
    }
    return problems;
}

/**
 * Lit la bibliothèque et note tout ce qui ne va pas dans la forme des fichiers. Les énoncés
 * eux-mêmes sont contrôlés par src/learning/content-check.js.
 *
 * @return {{library: Library, problems: string[]}} Bibliothèque et problèmes trouvés.
 */
export function inspectLibrary() {
    const problems = [];
    const entries = [
        ...readQuestions(problems),
        ...readProofs(problems),
        ...readProblems(problems),
    ];
    const sheets = readSheets(problems);
    const formulas = readFormulas(problems);
    const checks = readChecks(problems);
    const automatisms = readAutomatisms(problems);
    const automatismSkills = readAutomatismSkills(problems);
    problems.push(
        ...checkEntries([...entries, ...formulas, ...checks, ...automatisms]),
        ...checkEntries(sheets),
    );
    // le chapitre est le nom du dossier ; l'endroit ne sert qu'aux messages
    const addChapter = ({ place, ...entry }) => ({ ...entry, chapter: place.split('/')[2] });
    const lists = { exercises: entries, formulas, checks, automatisms, automatismSkills };
    const library = Object.fromEntries(
        Object.entries(lists).map(([name, list]) => [name, list.map(addChapter)]),
    );
    return { library: { ...library, sheets }, problems };
}

/**
 * Lit la bibliothèque, et s'arrête au moindre problème.
 *
 * @return {Library} La bibliothèque.
 */
export function readLibrary() {
    const { library, problems } = inspectLibrary();
    if (problems.length) {
        throw new Error(`contenu à corriger :\n- ${problems.join('\n- ')}`);
    }
    return library;
}
