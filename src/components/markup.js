/**
 * @file Petits morceaux de HTML communs.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/*
 * Petits morceaux de HTML sans comportement, communs à plusieurs composants.
 * Dès qu'un morceau réagit ou se met à jour, il devient un composant web.
 */

/**
 * Affiche le titre d'un écran ou d'un exercice.
 *
 * @param {string} label Nom court, en couleur.
 * @param {string} [question] Question ou titre principal.
 * @return {string} HTML.
 */
export function renderHeading(label, question = '') {
    const questionHtml = question ? `<p class="q">${question}</p>` : '';
    return `<div class="kind">${label}</div>${questionHtml}`;
}

/**
 * Affiche un bouton principal, sous une carte.
 *
 * @param {string} label Texte du bouton.
 * @param {string} action Méthode du composant à appeler.
 * @param {string} [variant] 'alt' pour un bouton secondaire, 'no' pour une réponse négative.
 * @return {string} HTML.
 */
export function renderButton(label, action, variant = '') {
    return `<button class="next ${variant}" data-action="${action}">${label}</button>`;
}

/**
 * Affiche un lien vers un autre site.
 *
 * @param {string} url Adresse.
 * @param {string} label Texte.
 * @return {string} HTML.
 */
export function renderExternalLink(url, label) {
    return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
}

/**
 * Affiche un lien discret, qui disparaît une fois la réponse donnée.
 *
 * @param {string} label Texte du lien.
 * @param {string} action Méthode du composant à appeler.
 * @return {string} HTML.
 */
export function renderDiscreetLink(label, action) {
    return `<button class="known" data-action="${action}" data-before-answer>${label}</button>`;
}

/**
 * Affiche le lien pour revenir au clavier de l'application. Il n'est visible que sur un écran
 * tactile, avec le clavier du téléphone.
 *
 * @return {string} HTML.
 */
export function renderKeyboardLink() {
    return `<div class="phone-only">${renderDiscreetLink('Clavier de maths', 'useAppKeyboard')}</div>`;
}

/**
 * Affiche une puce à activer.
 *
 * @param {Object} chip Puce.
 * @param {string} chip.label Texte.
 * @param {string} chip.action Méthode du composant à appeler.
 * @param {string} chip.value Valeur transmise dans data-value.
 * @param {boolean} chip.isPressed Vrai si la puce est active.
 * @param {string} [chip.className] Classe supplémentaire.
 * @param {string} [chip.attributes] Autres attributs.
 * @return {string} HTML.
 */
export function renderChip({ label, action, value, isPressed, className = '', attributes = '' }) {
    return `<button class="fc ${className}" data-action="${action}" data-value="${value}"
        aria-pressed="${isPressed}" ${attributes}>${label}</button>`;
}
