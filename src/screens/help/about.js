/**
 * @file Écran « À propos ».
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { APP_INFO } from '../../content/app-info.js';
import { EXERCISES } from '../../content/exercises.js';
import { SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { formatLongDate } from '../../core/dates.js';
import { navigate } from '../../core/router.js';

/**
 * Affiche un lien vers un autre site.
 *
 * @param {string} url Adresse.
 * @param {string} label Texte.
 * @return {string} HTML.
 */
function renderExternalLink(url, label) {
    return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
}

/** Écran « À propos » : version, auteur, licences et crédits. */
class AboutScreen extends Component {
    /**
     * Affiche toutes les parties de l'écran.
     *
     * @return {string} HTML.
     */
    render() {
        const { name, tagline, version, date } = APP_INFO;
        const exerciseCount = EXERCISES.length.toLocaleString('fr-FR');
        return `
            ${renderHeading('À propos')}
            <h2 class="named"><m-logo></m-logo>${name}</h2>
            <p>
                <b>Version ${version}</b>, ${formatLongDate(`${date}T12:00`)}<br>
                ${tagline}. ${exerciseCount} exercices et ${SHEETS.length} fiches de cours.
            </p>
            ${this.renderLicence()}
            ${this.renderPrivacy()}
            ${this.renderCredits()}
            ${renderButton('Revoir les premiers pas', 'showWelcome', 'alt')}
            ${renderButton('Retour aux progrès', 'goBack', 'alt')}`;
    }

    /**
     * Affiche l'auteur et les licences.
     *
     * @return {string} HTML.
     */
    renderLicence() {
        const { name, author, repository } = APP_INFO;
        const codeLicence = renderExternalLink(
            'https://www.gnu.org/licenses/gpl-3.0.html',
            'GPL, version 3 ou ultérieure',
        );
        const contentLicence = renderExternalLink(
            'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
            'CC BY-SA 4.0',
        );
        const sourceLink = renderExternalLink(repository, 'Code source');
        const issueLink = renderExternalLink(`${repository}/issues`, 'Signaler une erreur');
        return `
            <h2>Auteur</h2>
            <p>Conçu par <b>${author}</b>. Le code et l’essentiel du contenu ont été écrits avec Claude, l’assistant d’intelligence artificielle d’Anthropic.</p>
            <h2>Licence</h2>
            <p>Vous pouvez utiliser, copier, modifier et partager ${name}, à condition de citer l’auteur et de garder la même licence.</p>
            <ul class="rules">
                <li>Code : ${codeLicence}</li>
                <li>Contenu (exercices, problèmes, fiches) : ${contentLicence}</li>
            </ul>
            <p class="small mut">Fourni tel quel, sans aucune garantie.</p>
            ${repository ? `<p>${sourceLink} · ${issueLink}</p>` : ''}`;
    }

    /**
     * Affiche ce que deviennent les données, et les limites de l'application.
     *
     * @return {string} HTML.
     */
    renderPrivacy() {
        const { name } = APP_INFO;
        return `
            <h2>Vos données</h2>
            <p>Votre progression reste dans ce navigateur. ${name} n’envoie rien, et n’utilise ni compte, ni publicité, ni mesure d’audience. Un signalement d’erreur ne part que si vous l’envoyez vous-même.</p>
            <h2>Limites</h2>
            <p>Le contenu suit le programme officiel de spécialité de première générale, mais il n’a pas été relu par un professeur de mathématiques : il peut contenir des erreurs. Les niveaux et les notes sont indicatifs. L’application corrige des réponses, pas une rédaction : gardez une feuille à côté de vous. ${name} n’est lié ni au ministère de l’Éducation nationale, ni à aucun organisme d’examen.</p>`;
    }

    /**
     * Affiche l'application d'origine et la police.
     *
     * @return {string} HTML.
     */
    renderCredits() {
        const nunito = renderExternalLink('https://github.com/googlefonts/nunito', 'Nunito');
        const parent = renderExternalLink('https://github.com/mdouchin/germaine', 'Germaine');
        return `
            <h2>Crédits</h2>
            <ul class="rules">
                <li>Application construite à partir de ${parent}, pour apprendre l’allemand, du même auteur</li>
                <li>Police : ${nunito}, © The Nunito Project Authors, licence OFL</li>
            </ul>`;
    }

    /**
     * Rouvre les premiers pas.
     *
     * @return {void}
     */
    showWelcome() {
        navigate('welcome', { step: 0 });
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

defineComponent('m-about-screen', AboutScreen);
