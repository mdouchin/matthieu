/**
 * @file Champ où coller une sauvegarde.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { escapeHtml } from '../../core/text.js';
import { parseBackup, replaceProgress } from '../../learning/backup.js';

/** Champ où coller une sauvegarde. Elle est contrôlée avant de remplacer la progression. */
class RestoreForm extends Component {
    state = { text: '', backup: null, message: '' };

    /**
     * Affiche le champ, le résultat du contrôle et le bouton.
     *
     * @return {string} HTML.
     */
    render() {
        const { text, backup, message } = this.state;
        return `
            <textarea data-on-input="forgetCheck" aria-label="Sauvegarde à restaurer">${escapeHtml(text)}</textarea>
            <p class="small" aria-live="polite" data-message>${message}</p>
            ${renderButton(backup ? 'Remplacer ma progression' : 'Restaurer', 'restore')}`;
    }

    /**
     * Annule le contrôle quand le texte change, sans redessiner le champ.
     *
     * @return {void}
     */
    forgetCheck() {
        this.state.backup = null;
        this.find('[data-message]').textContent = '';
        this.find('[data-action="restore"]').textContent = 'Restaurer';
    }

    /**
     * Contrôle la sauvegarde, puis la restaure au second appui.
     *
     * @return {void}
     */
    restore() {
        if (this.state.backup) {
            replaceProgress(this.state.backup);
            navigate('progress');
            return;
        }
        const text = this.find('textarea').value;
        const backup = parseBackup(text);
        this.setState({ text, backup, message: this.describeBackup(backup) });
    }

    /**
     * Résume une sauvegarde.
     *
     * @param {Object|null} backup Sauvegarde relue, ou null si elle n'est pas valide.
     * @return {string} Message.
     */
    describeBackup(backup) {
        if (!backup) {
            return 'Ce texte n’est pas une sauvegarde valide. Vérifiez qu’il est complet.';
        }
        const exerciseCount = Object.keys(backup.progress).length;
        const testCount = backup.tests.length;
        const exercises = `${exerciseCount} exercice${exerciseCount > 1 ? 's' : ''}`;
        const tests = `${testCount} test${testCount > 1 ? 's' : ''}`;
        return `Sauvegarde valide : ${exercises}, ${tests}. Elle remplacera votre progression actuelle.`;
    }
}

defineComponent('m-restore-form', RestoreForm);
