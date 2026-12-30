/**
 * @file Nom, version et auteur de l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { APP } from 'matthieu:content';

/** Nom, version, date, auteur, accroche et dépôt de l'application (fichier app.json). */
export const APP_INFO = {
    name: APP.nom,
    tagline: APP.accroche,
    version: APP.version,
    date: APP.date,
    author: APP.auteur,
    repository: APP.depot,
};
