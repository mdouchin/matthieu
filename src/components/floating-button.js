/**
 * @file Bouton pour continuer, toujours au même endroit de l’écran.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

/** Espace libre autour du bouton, en pixels. */
const GAP = 14;

/** Hauteur gardée en haut de l'écran : le menu y est, sauf sur téléphone. */
const TOP_MARGIN = { phone: 8, computer: 64 };

/**
 * Affiche le bouton, puis ce qui doit rester en dessous. Appeler ensuite placeFloatingButton().
 *
 * @param {string} label Texte du bouton.
 * @param {string} action Méthode du composant à appeler.
 * @param {string} [below] Liens à placer sous le bouton, en HTML.
 * @return {string} HTML.
 */
export function renderFloatingButton(label, action, below = '') {
    return `
        <button class="next float" data-action="${action}">${label}</button>
        <div class="under">${below}</div>`;
}

/**
 * Fait défiler la page pour que le contenu finisse au-dessus du bouton, et pousse les liens
 * en dessous : le bouton, fixe, ne cache rien. Un contenu trop long reste visible par le haut.
 *
 * @param {import('../core/component.js').Component} component Composant qui contient le bouton.
 * @param {Element} content Contenu à garder visible.
 * @return {void}
 */
function makeRoom(component, content) {
    const under = component.find('.under');
    const button = component.find('.float').getBoundingClientRect();
    if (!button.height) {
        return; // bouton caché
    }
    under.style.marginTop = '0';
    const contentEnd = under.getBoundingClientRect().top;
    const hiddenHeight = contentEnd + GAP - button.top;
    const topMargin = matchMedia('(max-width: 640px)').matches
        ? TOP_MARGIN.phone
        : TOP_MARGIN.computer;
    const availableHeight = content.getBoundingClientRect().top - topMargin;
    const distance = Math.max(0, Math.min(hiddenHeight, availableHeight));
    const linksTop = button.bottom + GAP - (contentEnd - distance);
    under.style.marginTop = `${Math.max(GAP, linksTop)}px`;
    if (distance) {
        scrollBy({ top: distance, behavior: 'smooth' });
    }
}

/**
 * Met le bouton au clavier et lui fait de la place, maintenant et si l'écran change de taille,
 * par exemple quand le clavier du téléphone se ferme.
 *
 * @param {import('../core/component.js').Component} component Composant qui contient le bouton.
 * @param {Element} content Contenu à garder visible.
 * @return {void}
 */
export function placeFloatingButton(component, content) {
    const button = component.find('.float');
    button.focus({ preventScroll: true });
    /**
     * Refait la place, tant que ce bouton est affiché.
     *
     * @return {void}
     */
    const update = () => {
        if (!button.isConnected) {
            removeEventListener('resize', update);
        } else if (document.activeElement.tagName !== 'TEXTAREA') {
            makeRoom(component, content);
        }
    };
    addEventListener('resize', update);
    // le bouton ne doit pas couvrir le champ où l'on décrit une erreur
    const under = component.find('.under');
    under.addEventListener('focusin', ({ target }) => {
        button.hidden = target.tagName === 'TEXTAREA';
    });
    under.addEventListener('focusout', () => {
        button.hidden = false;
    });
    requestAnimationFrame(update);
}
