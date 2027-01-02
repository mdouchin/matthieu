/**
 * @file Sauvegarde et restauration de la progression.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { copyText } from '../../core/clipboard.js';
import { Component, defineComponent } from '../../core/component.js';
import { getDayKey } from '../../core/dates.js';
import { FILE_RESULTS, saveTextFile } from '../../core/files.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { escapeHtml } from '../../core/text.js';
import { createBackup } from '../../learning/backup.js';

/** Message après l'enregistrement. Un navigateur ne dit pas si un téléchargement a réussi. */
const FILE_MESSAGES = {
    [FILE_RESULTS.SHARED]: 'C’est fait. Gardez bien ce fichier.',
    [FILE_RESULTS.DOWNLOADED]:
        'Le fichier est dans vos téléchargements. S’il n’y est pas, copiez plutôt le texte ci-dessous.',
    [FILE_RESULTS.CANCELLED]: '',
    [FILE_RESULTS.BLOCKED]:
        'Ce site ne permet pas d’enregistrer un fichier. Copiez plutôt le texte ci-dessous.',
};

/** Sauvegarde et restauration de la progression. */
class BackupScreen extends Component {
    /**
     * Affiche la sauvegarde, dans un fichier ou en texte, puis la restauration.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            ${renderHeading('Sauvegarde')}
            <p>Votre progression est enregistrée dans ce navigateur seulement. Gardez-en une copie, ou passez-la sur un autre appareil.</p>
            ${renderButton('Enregistrer ma sauvegarde', 'save')}
            <p class="small" role="status" data-message></p>
            <details>
                <summary>Copier un texte à la place</summary>
                <p class="small mut">Conservez-le, par exemple dans une note.</p>
                <textarea data-backup readonly aria-label="Texte de sauvegarde">${escapeHtml(createBackup())}</textarea>
                ${renderButton('Copier ma sauvegarde', 'copy', 'alt')}
            </details>
            <h2>Restaurer</h2>
            <m-restore-form></m-restore-form>
            ${renderButton('Retour aux réglages', 'goBack', 'alt')}`;
    }

    /**
     * Enregistre la sauvegarde dans un fichier.
     *
     * @return {Promise<void>}
     */
    async save() {
        const result = await saveTextFile(`matthieu-${getDayKey()}.txt`, createBackup());
        if ([FILE_RESULTS.SHARED, FILE_RESULTS.DOWNLOADED].includes(result)) {
            store.set('lastBackupAt', Date.now());
        }
        const message = this.find('[data-message]');
        if (message) {
            message.textContent = FILE_MESSAGES[result]; // on a pu changer d'écran entre-temps
            this.find('details').open = result === FILE_RESULTS.BLOCKED;
        }
    }

    /**
     * Copie la sauvegarde.
     *
     * @param {HTMLElement} button Bouton touché.
     * @return {Promise<void>}
     */
    async copy(button) {
        const field = this.find('[data-backup]');
        const isCopied = await copyText(field.value, field);
        if (isCopied) {
            store.set('lastBackupAt', Date.now());
        }
        button.textContent = isCopied ? 'Copié' : 'Texte sélectionné : copiez-le à la main';
    }

    /**
     * Revient aux réglages.
     *
     * @return {void}
     */
    goBack() {
        navigate('settings');
    }
}

defineComponent('m-backup-screen', BackupScreen);
