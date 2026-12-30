/**
 * @file Conteneur d’état observable.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/**
 * Conteneur d'état observable : une seule source de vérité pour toute l'application.
 * L'état est découpé en tranches ; on s'abonne aux tranches qui nous intéressent.
 */
export class Store {
    /**
     * Crée un conteneur d'état.
     *
     * @param {Object} initialState Valeur de départ de chaque tranche.
     */
    constructor(initialState) {
        this.state = initialState;
        this.listeners = new Set();
    }

    /**
     * Lit une tranche de l'état.
     *
     * @param {string} slice Nom de la tranche.
     * @return {*} Sa valeur. Ne pas la modifier directement : passer par set() ou update().
     */
    get(slice) {
        return this.state[slice];
    }

    /**
     * Remplace une tranche de l'état.
     *
     * @param {string} slice Nom de la tranche.
     * @param {*} value Nouvelle valeur.
     * @return {void}
     */
    set(slice, value) {
        this.state[slice] = value;
        this.notify(slice);
    }

    /**
     * Change quelques champs d'une tranche.
     *
     * @param {string} slice Nom de la tranche, qui doit contenir un objet.
     * @param {Object} changes Champs à changer.
     * @return {void}
     */
    patch(slice, changes) {
        this.set(slice, { ...this.state[slice], ...changes });
    }

    /**
     * Modifie une tranche sur place, utile pour les grandes tables comme la progression.
     *
     * @param {string} slice Nom de la tranche.
     * @param {function(*): void} mutate Fonction qui modifie la valeur reçue.
     * @return {void}
     */
    update(slice, mutate) {
        mutate(this.state[slice]);
        this.notify(slice);
    }

    /**
     * S'abonne à des changements.
     *
     * @param {string[]} slices Tranches à surveiller.
     * @param {function(string): void} callback Appelée avec le nom de la tranche changée.
     * @return {function(): void} Fonction qui met fin à l'abonnement.
     */
    subscribe(slices, callback) {
        const listener = { slices, callback };
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    /**
     * Prévient les abonnés d'une tranche.
     *
     * @param {string} slice Tranche changée.
     * @return {void}
     */
    notify(slice) {
        for (const { slices, callback } of [...this.listeners]) {
            if (slices.includes(slice)) {
                callback(slice);
            }
        }
    }
}
