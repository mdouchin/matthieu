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
    state = { text: '', backup: null, message: '', isPasting: false };

    /**
     * Affiche les deux façons de donner une sauvegarde, puis ce qu'elle contient.
     *
     * @return {string} HTML.
     */
    render() {
        const { text, backup, message, isPasting } = this.state;
        return `
            <input type="file" hidden data-on-change="readFile" aria-label="Fichier de sauvegarde">
            ${renderButton('Choisir un fichier', 'chooseFile', 'alt')}
            <details ${isPasting ? 'open' : ''}>
                <summary>Coller un texte à la place</summary>
                <textarea data-on-input="forgetCheck" aria-label="Sauvegarde à restaurer">${escapeHtml(isPasting ? text : '')}</textarea>
                ${renderButton('Vérifier ce texte', 'checkText', 'alt')}
            </details>
            <p class="small" role="status" data-message>${message}</p>
            ${backup ? renderButton('Remplacer ma progression', 'restore') : ''}`;
    }

    /**
     * Ouvre le choix d'un fichier.
     *
     * @return {void}
     */
    chooseFile() {
        this.find('[type=file]').click();
    }

    /**
     * Lit le fichier choisi, et dit ce qu'il contient.
     *
     * @param {HTMLInputElement} input Champ.
     * @return {Promise<void>}
     */
    async readFile(input) {
        const [file] = input.files;
        if (file) {
            this.check(await file.text(), false);
        }
    }

    /**
     * Contrôle le texte collé.
     *
     * @return {void}
     */
    checkText() {
        this.check(this.find('textarea').value, true);
    }

    /**
     * Contrôle une sauvegarde. Rien n'est remplacé avant un second accord.
     *
     * @param {string} text Sauvegarde.
     * @param {boolean} isPasting Vrai si le texte est collé, faux s'il vient d'un fichier.
     * @return {void}
     */
    check(text, isPasting) {
        const backup = parseBackup(text.trim());
        this.setState({ text, backup, isPasting, message: this.describeBackup(backup) });
    }

    /**
     * Annule le contrôle quand le texte change, sans redessiner le champ.
     *
     * @return {void}
     */
    forgetCheck() {
        this.keepState({ backup: null });
        this.find('[data-message]').textContent = '';
        this.find('[data-action="restore"]')?.remove();
    }

    /**
     * Remplace la progression.
     *
     * @return {void}
     */
    restore() {
        replaceProgress(this.state.backup);
        navigate('progress');
    }

    /**
     * Résume une sauvegarde.
     *
     * @param {Object|null} backup Sauvegarde relue, ou null si elle n'est pas valide.
     * @return {string} Message.
     */
    describeBackup(backup) {
        if (!backup) {
            return 'Ce n’est pas une sauvegarde valide. Vérifiez qu’elle est complète.';
        }
        const exerciseCount = Object.keys(backup.progress).length;
        const testCount = backup.tests.length;
        const exercises = `${exerciseCount} exercice${exerciseCount > 1 ? 's' : ''}`;
        const tests = `${testCount} test${testCount > 1 ? 's' : ''}`;
        return `Sauvegarde valide : ${exercises}, ${tests}. Elle remplacera votre progression actuelle.`;
    }
}

defineComponent('m-restore-form', RestoreForm);
