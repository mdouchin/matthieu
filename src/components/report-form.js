/**
 * @file Signalement d’une erreur.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { APP_INFO } from '../content/app-info.js';
import { Component, defineComponent } from '../core/component.js';
import { copyText } from '../core/clipboard.js';
import { renderButton } from './markup.js';

/**
 * Signalement d'une erreur. Le message est préparé, puis envoyé ou copié par l'utilisateur :
 * rien ne part tout seul.
 *
 * Props : `subject` (titre du message) et `details` (informations jointes).
 */
class ReportForm extends Component {
    state = { isOpen: false };

    /**
     * Affiche un lien discret, puis le formulaire.
     *
     * @return {string} HTML.
     */
    render() {
        if (!this.state.isOpen) {
            return `
                <div class="report">
                    <button class="known" data-action="open">Signaler une erreur</button>
                </div>`;
        }
        const advice = APP_INFO.repository
            ? 'GitHub demande un compte gratuit. Sinon, copiez le message et envoyez-le à la personne qui vous a donné l’appli.'
            : 'Copiez le message et envoyez-le à la personne qui vous a donné l’appli.';
        const sendLink = APP_INFO.repository
            ? `<a class="next" target="_blank" rel="noopener" href="${this.getIssueUrl('')}">Envoyer sur GitHub</a>`
            : '';
        return `
            <div class="report">
                <label>Qu’est-ce qui ne va pas ?
                    <textarea data-on-input="updateLink"
                        placeholder="Par exemple : ma réponse devrait être acceptée"></textarea>
                </label>
                <div class="two">
                    ${renderButton('Copier le message', 'copy', 'alt')}
                    ${sendLink}
                </div>
                <p class="small mut" role="status">${advice}</p>
            </div>`;
    }

    /**
     * Ouvre le formulaire.
     *
     * @return {void}
     */
    open() {
        this.setState({ isOpen: true });
        this.find('textarea').focus();
    }

    /**
     * Rédige le message complet.
     *
     * @param {string} comment Remarque de l'utilisateur.
     * @return {string} Message.
     */
    composeMessage(comment) {
        const { details } = this.props;
        return [
            comment.trim() || '(décrivez le problème ici)',
            '',
            '---',
            details,
            `${APP_INFO.name} ${APP_INFO.version}`,
        ].join('\n');
    }

    /**
     * Donne l'adresse GitHub qui préremplit le signalement.
     *
     * @param {string} comment Remarque de l'utilisateur.
     * @return {string} Adresse.
     */
    getIssueUrl(comment) {
        const title = encodeURIComponent(`Erreur : ${this.props.subject}`);
        const body = encodeURIComponent(this.composeMessage(comment));
        return `${APP_INFO.repository}/issues/new?title=${title}&amp;body=${body}`;
    }

    /**
     * Met l'adresse GitHub à jour pendant la saisie.
     *
     * @param {HTMLTextAreaElement} field Champ de saisie.
     * @return {void}
     */
    updateLink(field) {
        const link = this.find('a.next');
        if (link) {
            link.href = this.getIssueUrl(field.value).replace('&amp;', '&');
        }
    }

    /**
     * Copie le message.
     *
     * @return {Promise<void>}
     */
    async copy() {
        const message = this.composeMessage(this.find('textarea').value);
        const isCopied = await copyText(`${APP_INFO.name} – ${this.props.subject}\n${message}`);
        this.find('[role="status"]').textContent = isCopied
            ? 'Message copié.'
            : 'La copie n’a pas fonctionné sur ce navigateur.';
    }
}

defineComponent('m-report-form', ReportForm);
