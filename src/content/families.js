/**
 * @file Familles d’exercices : la couleur et l’icône ont le même sens dans toute l’application.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { SKILL_GROUPS } from './skills.js';

/**
 * Tracé de l'icône de chaque famille, dans un carré de 24. Le nom de la famille est aussi celui
 * de sa couleur : la classe « f-lire », par exemple, est décrite dans styles/base.css.
 */
const FAMILY_ICONS = {
    calculer:
        'M5 3.500h14v17H5zM8.500 7.500h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01',
    lire: 'M4 4v16h16M7 6c2 13 8 13 11 0',
    raisonner: 'M4 6h9M4 12h9M4 18h9M16.500 5.500l1.500 1.500l3-3M16.500 17.500l1.500 1.500l3-3',
    chercher:
        'M9 17.500h6M10 21h4M12 3a6.500 6.500 0 0 0-4 11.600c.7.6 1 1.400 1 2.400h6c0-1 .3-1.800 1-2.400A6.500 6.500 0 0 0 12 3z',
    cours: 'M12 6.500c-3-2-6-2-9-1v13c3-1 6-1 9 1c3-2 6-2 9-1v-13c-3-1-6-1-9 1zM12 6.500v13',
    automatismes: 'M13 3L5 13.500h6L10 21l9-11.500h-6.500z',
    neutre: 'M4.5 11a7.5 7.5 0 0 1 13-4l2 2M19.5 4v5h-5M19.5 13a7.5 7.5 0 0 1-13 4l-2-2M4.5 20v-5h5',
};

/** Famille des écrans et des tuiles qui ne concernent aucune famille en particulier. */
export const NEUTRAL_FAMILY = 'neutre';

/**
 * Trouve la famille d'une compétence.
 *
 * @param {string} skill Compétence.
 * @return {string} Nom de la famille.
 */
export function getFamily(skill) {
    const group = SKILL_GROUPS.find(({ skills }) => skill in skills);
    return group ? group.family : NEUTRAL_FAMILY;
}

/**
 * Affiche l'icône d'une famille. Elle double la couleur, utile si l'on distingue mal celles-ci.
 *
 * @param {string} family Nom de la famille.
 * @return {string} SVG.
 */
export function renderFamilyIcon(family) {
    return `
        <svg class="fi" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
            stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="${FAMILY_ICONS[family]}"/>
        </svg>`;
}
