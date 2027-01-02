/**
 * @file Base de tous les composants web.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { store } from './state.js';

/**
 * Base de tous les composants web de l'application.
 *
 * - `props` : valeurs reçues du parent, changées avec setProps() ;
 * - `state` : état propre au composant, changé avec setState() ;
 * - keepState() et keepProps() changent l'un ou l'autre sans redessiner, pendant une saisie ;
 * - `static slices` : tranches de l'état central à surveiller.
 *
 * Chaque changement redessine le composant avec render(). Dans le HTML produit,
 * `data-action="nom"` appelle la méthode `nom` au clic, `data-on-input` à la saisie et
 * `data-on-change` au changement d'une valeur. Il n'y a pas de shadow DOM : tous les
 * composants partagent les mêmes feuilles de style.
 */
export class Component extends HTMLElement {
    static slices = [];

    props = {};

    state = {};

    /**
     * Démarre le composant quand il entre dans la page.
     *
     * @return {void}
     */
    connectedCallback() {
        this.addEventListener('click', this.dispatchClick);
        this.addEventListener('input', this.dispatchInput);
        this.addEventListener('change', this.dispatchChange);
        this.unsubscribe = store.subscribe(this.constructor.slices, (slice) =>
            this.onStoreChange(slice),
        );
        this.onMount();
        this.refresh();
    }

    /**
     * Arrête le composant quand il quitte la page.
     *
     * @return {void}
     */
    disconnectedCallback() {
        this.removeEventListener('click', this.dispatchClick);
        this.removeEventListener('input', this.dispatchInput);
        this.removeEventListener('change', this.dispatchChange);
        this.unsubscribe();
        this.onUnmount();
    }

    /**
     * Prépare l'état avant le premier affichage. À redéfinir si besoin.
     *
     * @return {void}
     */
    onMount() {}

    /**
     * Libère les ressources (minuteur, micro…). À redéfinir si besoin.
     *
     * @return {void}
     */
    onUnmount() {}

    /**
     * Réagit à un changement de l'état central. Par défaut, redessine le composant.
     *
     * @param {string} _slice Tranche changée.
     * @return {void}
     */
    onStoreChange(_slice) {
        this.refresh();
    }

    /**
     * Produit le HTML du composant. À redéfinir.
     *
     * @return {string} HTML.
     */
    render() {
        return '';
    }

    /**
     * Complète l'affichage, par exemple en transmettant des objets aux composants enfants.
     *
     * @return {void}
     */
    afterRender() {}

    /**
     * Redessine le composant.
     *
     * @return {void}
     */
    refresh() {
        this.innerHTML = this.render();
        this.afterRender();
    }

    /**
     * Reçoit des valeurs du parent et redessine le composant.
     *
     * @param {Object} props Valeurs à changer.
     * @return {void}
     */
    setProps(props) {
        this.keepProps(props);
        if (this.isConnected) {
            this.refresh();
        }
    }

    /**
     * Change l'état propre au composant et le redessine.
     *
     * @param {Object} changes Champs à changer.
     * @return {void}
     */
    setState(changes) {
        this.keepState(changes);
        if (this.isConnected) {
            this.refresh();
        }
    }

    /**
     * Change l'état propre au composant sans le redessiner : pendant une saisie, redessiner ferait
     * perdre le curseur.
     *
     * @param {Object} changes Champs à changer.
     * @return {void}
     */
    keepState(changes) {
        this.state = { ...this.state, ...changes };
    }

    /**
     * Retient de nouvelles valeurs du parent, qui les connait déjà, sans redessiner.
     *
     * @param {Object} props Valeurs à changer.
     * @return {void}
     */
    keepProps(props) {
        this.props = { ...this.props, ...props };
    }

    /**
     * Cherche un élément dans le composant.
     *
     * @param {string} selector Sélecteur CSS.
     * @return {Element|null} Premier élément trouvé.
     */
    find(selector) {
        return this.querySelector(selector);
    }

    /**
     * Appelle la méthode nommée par un attribut, si l'élément appartient bien à ce composant.
     *
     * @param {Event} event Événement reçu.
     * @param {string} attribute Attribut qui porte le nom de la méthode.
     * @return {void}
     */
    dispatch(event, attribute) {
        const element = event.target.closest(`[${attribute}]`);
        if (element && !element.disabled && findOwner(element) === this) {
            this[element.getAttribute(attribute)](element, event);
        }
    }

    /**
     * Traite un clic.
     *
     * @param {Event} event Clic.
     * @return {void}
     */
    dispatchClick(event) {
        this.dispatch(event, 'data-action');
    }

    /**
     * Traite une saisie.
     *
     * @param {Event} event Saisie.
     * @return {void}
     */
    dispatchInput(event) {
        this.dispatch(event, 'data-on-input');
    }

    /**
     * Traite un changement de valeur.
     *
     * @param {Event} event Changement.
     * @return {void}
     */
    dispatchChange(event) {
        this.dispatch(event, 'data-on-change');
    }
}

/**
 * Trouve le composant qui a dessiné un élément.
 *
 * @param {Element} element Élément.
 * @return {Component|null} Son composant, sans compter l'élément lui-même.
 */
function findOwner(element) {
    let parent = element.parentElement;
    while (parent && !(parent instanceof Component)) {
        parent = parent.parentElement;
    }
    return parent;
}

/**
 * Déclare un composant web.
 *
 * @param {string} tagName Nom de la balise, qui commence par « m- ».
 * @param {typeof Component} componentClass Classe du composant.
 * @return {void}
 */
export function defineComponent(tagName, componentClass) {
    customElements.define(tagName, componentClass);
}
