/**
 * @file Icône de chaque chapitre.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

/** Tracés, dans un carré de 24. */
const CHAPTER_ICONS = {
    suites: 'M4 4v16h16M8.500 16h.01M12.500 12.500h.01M16.500 8h.01',
    'second-degre': 'M5 4c3 16 11 16 14 0M3 20.500h18',
    derivation: 'M3 20C8 4 16 4 21 20M3.400 16L13 3.400',
    variations: 'M3 18L10 6M5.500 6.500L10 6l.8 4.500M14 6l7 12M16.500 17.500L21 18l.8-4.500',
    exponentielle: 'M3 17c9 0 13-3 15-14M3 20.500h18',
    trigonometrie: 'M12 3a9 9 0 1 0 .01 0M12 12l6.300-6.300M12 12h9',
    'produit-scalaire': 'M4 19L10 5M6.500 7.500L10 5l1 4M4 19h16M17 16.500l3 2.500l-3 2.500',
    'geometrie-reperee': 'M4 3v17h17M4 9h10v11M14 9h.01',
    probabilites: 'M3 12l7-6M3 12l7 6M10 6l10-3M10 6l10 4M10 18l10-4M10 18l10 3',
    'variables-aleatoires': 'M3 20.500h18M6 20v-5M10 20V9M14 20V5M18 20v-8',
    logique: 'M9 6a6 6 0 1 0 .01 0M15 6a6 6 0 1 0 .01 0',
};

/**
 * Dit si un chapitre a son icône.
 *
 * @param {string} id Chapitre.
 * @return {boolean} Faux s'il faut en dessiner une.
 */
export function hasChapterIcon(id) {
    return id in CHAPTER_ICONS;
}

/**
 * Affiche l'icône d'un chapitre. Son nom est toujours écrit à côté.
 *
 * @param {string} id Chapitre.
 * @return {string} SVG.
 */
export function renderChapterIcon(id) {
    return `
        <span class="chicon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor"
                stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="${CHAPTER_ICONS[id]}"/>
            </svg>
        </span>`;
}
