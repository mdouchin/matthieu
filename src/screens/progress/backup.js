/**
 * @file Sauvegarde et restauration de la progression.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { copyText } from '../../core/clipboard.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { escapeHtml } from '../../core/text.js';
import { createBackup } from '../../learning/backup.js';

/** Sauvegarde et restauration de la progression. */
class BackupScreen extends Component {
    /**
     * Affiche le texte de sauvegarde et le champ de restauration.
     *
     * @return {string} HTML.
     */
    render() {
        return `
            ${renderHeading('Sauvegarde')}
            <p>Votre progression est enregistrée dans ce navigateur seulement. Pour la garder ou la transférer sur un autre appareil, copiez ce texte et conservez-le, par exemple dans une note.</p>
            <textarea data-backup readonly aria-label="Texte de sauvegarde">${escapeHtml(createBackup())}</textarea>
            ${renderButton('Copier ma sauvegarde', 'copy')}
            <h2>Restaurer</h2>
            <p class="small mut">Collez ici un texte de sauvegarde.</p>
            <m-restore-form></m-restore-form>
            ${renderButton('Retour aux progrès', 'goBack', 'alt')}`;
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
     * Revient aux progrès.
     *
     * @return {void}
     */
    goBack() {
        navigate('progress');
    }
}

defineComponent('m-backup-screen', BackupScreen);
