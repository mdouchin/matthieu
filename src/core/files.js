/**
 * @file Enregistrement et lecture d’un fichier de texte, sur l’appareil.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { hasTouchScreen, isEmbedded } from './device.js';

/** Temps laissé au navigateur pour lire le fichier, avant de libérer la mémoire. */
const RELEASE_DELAY = 10000;

/**
 * Ce qu'est devenu le fichier : partagé par le menu du téléphone, envoyé aux téléchargements,
 * abandonné par l'utilisateur, ou bloqué par le site qui affiche l'application.
 */
export const FILE_RESULTS = {
    SHARED: 'shared',
    DOWNLOADED: 'downloaded',
    CANCELLED: 'cancelled',
    BLOCKED: 'blocked',
};

/**
 * Télécharge un fichier.
 *
 * @param {File} file Fichier.
 * @return {void}
 */
function download(file) {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), RELEASE_DELAY);
}

/**
 * Enregistre un texte dans un fichier. Sur un téléphone, on passe par le menu de partage : il permet
 * de choisir où le garder, et une application installée sur un iPhone n'a pas de téléchargements.
 *
 * @param {string} name Nom du fichier.
 * @param {string} text Contenu.
 * @return {Promise<string>} Résultat (voir FILE_RESULTS). Un navigateur ne dit pas si le
 *     téléchargement a réussi.
 */
export async function saveTextFile(name, text) {
    if (isEmbedded()) {
        return FILE_RESULTS.BLOCKED; // dans la page d'un autre site, rien ne se passerait, sans erreur
    }
    const file = new File([text], name, { type: 'text/plain' });
    if (hasTouchScreen() && navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file] });
            return FILE_RESULTS.SHARED;
        } catch (error) {
            if (error.name === 'AbortError') {
                return FILE_RESULTS.CANCELLED;
            }
            // partage refusé : on télécharge
        }
    }
    download(file);
    return FILE_RESULTS.DOWNLOADED;
}
