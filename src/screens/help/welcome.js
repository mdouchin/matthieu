/**
 * @file Premiers pas dans l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { APP_INFO } from '../../content/app-info.js';
import { Component, defineComponent } from '../../core/component.js';
import { canInstallApp, IS_IOS } from '../../core/device.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';

const STEP_COUNT = 4;

/**
 * Dit s'il faut montrer les premiers pas.
 *
 * @return {boolean} Vrai si l'application n'a encore jamais servi.
 */
export function isNewcomer() {
    const hasWorked =
        Object.keys(store.get('progress')).length > 0 ||
        Object.keys(store.get('journal')).length > 0 ||
        store.get('tests').length > 0;
    return !store.get('hasSeenWelcome') && !hasWorked;
}

/** Premiers pas : quatre étapes au premier lancement, à revoir depuis les réglages. */
class WelcomeScreen extends Component {
    /**
     * Retient l'étape demandée.
     *
     * @return {void}
     */
    onMount() {
        this.step = store.get('route').options.step || 0;
    }

    /**
     * Affiche l'étape en cours et ses boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const steps = [
            'renderHelloStep',
            'renderLearningStep',
            'renderWritingStep',
            'renderMapStep',
        ];
        const dots = joinHtml(steps, (name, index) =>
            index === this.step ? '<i class="on"></i>' : '<i></i>',
        );
        return `
            <div class="dots" role="img" aria-label="Étape ${this.step + 1} sur ${STEP_COUNT}">${dots}</div>
            ${this[steps[this.step]]()}
            ${this.renderButtons()}
            ${this.renderLinks()}`;
    }

    /**
     * Installe le champ d'essai.
     *
     * @return {void}
     */
    afterRender() {
        const field = this.find('m-formula-field');
        if (field) {
            field.setProps({ kind: 'factored' });
        }
    }

    /**
     * Dit si l'étape affichée est la dernière.
     *
     * @return {boolean} Vrai pour la dernière étape.
     */
    isLastStep() {
        return this.step === STEP_COUNT - 1;
    }

    /**
     * Présente l'application.
     *
     * @return {string} HTML.
     */
    renderHelloStep() {
        return `
            <div class="hello"><m-logo></m-logo><h2>Bonjour, je suis ${APP_INFO.name} !</h2></div>
            <p>Je vous aide à réussir les maths de première, chapitre par chapitre.</p>
            <p>Choisissez celui que vous travaillez en classe, et changez-en quand vous voulez.</p>
            ${canInstallApp() ? this.renderInstallTip() : ''}`;
    }

    /**
     * Explique comment ajouter l'application à l'écran d'accueil.
     *
     * @return {string} HTML.
     */
    renderInstallTip() {
        const advice = IS_IOS
            ? 'Dans Safari, touchez Partager, puis « Sur l’écran d’accueil ». Faites-le avant de commencer, et ouvrez-moi ensuite avec cette icône : votre progression y sera à part.'
            : 'Dans le menu du navigateur, touchez « Installer » ou « Ajouter à l’écran d’accueil ».';
        return `
            <div class="note">
                <b>Astuce : mettez-moi sur votre écran d’accueil.</b>
                <p>${advice}</p>
            </div>`;
    }

    /**
     * Explique les étapes d'une leçon et les révisions.
     *
     * @return {string} HTML.
     */
    renderLearningStep() {
        return `
            <h2>Une leçon, quatre étapes</h2>
            <ol class="order"><li><b>Lire</b> la leçon</li><li>Apprendre les <b>formules</b> par cœur</li><li><b>S’exercer</b>, de ★ à ★★★</li><li>Résoudre des <b>problèmes</b></li></ol>
            <p>Vous savez déjà ? Trois questions sans faute permettent de passer une étape.</p>
            <p>Pour ne pas oublier, ce que vous apprenez revient les jours suivants, sur la ligne « À revoir aujourd’hui ».</p>`;
    }

    /**
     * Propose d'essayer l'écriture des formules.
     *
     * @return {string} HTML.
     */
    renderWritingStep() {
        return `
            <h2>Écrire des maths</h2>
            <p>Tapez vos réponses au clavier : je les affiche au propre en dessous. Essayez avec <b>(1+√5)/2</b> ou <b>2(x-1)²</b>.</p>
            <m-formula-field></m-formula-field>
            <p>Dans un exercice, écrivez votre calcul ligne à ligne, avec des phrases si vous voulez. <m-demo-link></m-demo-link></p>
            <p class="small mut">Je reconnais les écritures égales : 1/2, 2/4 ou 0,5. Et si vous préférez, vous pouvez choisir parmi des réponses.</p>`;
    }

    /**
     * Présente les écrans.
     *
     * @return {string} HTML.
     */
    renderMapStep() {
        return `
            <h2>Où trouver quoi</h2>
            <dl class="where">
                <dt>Chapitres</dt><dd>vos révisions du jour, et le parcours de chaque chapitre, leçon par leçon</dd>
                <dt>S’entraîner</dt><dd>des exercices à votre choix, et de quoi vous évaluer</dd>
                <dt>Automatismes</dt><dd>quelques questions de tête chaque jour, comme au début de l’épreuve du bac</dd>
                <dt>Progrès</dt><dd>vos résultats, et ce qu’il faut renforcer</dd>
                <dt>Réglages</dt><dd>la roue, en haut à droite : thème, clavier, sauvegarde</dd>
            </dl>
            <p class="small mut">Votre progression reste sur cet appareil, sans compte à créer.</p>`;
    }

    /**
     * Affiche les boutons de l'étape.
     *
     * @return {string} HTML.
     */
    renderButtons() {
        if (!this.isLastStep()) {
            return renderButton('Suivant', 'goForward');
        }
        return renderButton('C’est parti !', 'finish');
    }

    /**
     * Affiche les liens discrets sous les boutons.
     *
     * @return {string} HTML.
     */
    renderLinks() {
        const firstLink = this.step
            ? '<button class="known" data-action="goBack">‹ Retour</button>'
            : '<button class="known" data-action="restoreBackup">J’ai déjà une sauvegarde à restaurer</button>';
        const skipLink = this.isLastStep()
            ? ''
            : '<button class="known" data-action="finish">Passer</button>';
        return `<div class="links">${firstLink}${skipLink}</div>`;
    }

    /**
     * Passe à l'étape suivante.
     *
     * @return {void}
     */
    goForward() {
        navigate('welcome', { step: this.step + 1 });
    }

    /**
     * Revient à l'étape précédente.
     *
     * @return {void}
     */
    goBack() {
        navigate('welcome', { step: this.step - 1 });
    }

    /**
     * Termine les premiers pas et ouvre l'accueil.
     *
     * @return {void}
     */
    finish() {
        store.set('hasSeenWelcome', 1);
        navigate('home');
    }

    /**
     * Termine les premiers pas et ouvre la restauration.
     *
     * @return {void}
     */
    restoreBackup() {
        store.set('hasSeenWelcome', 1);
        navigate('backup');
    }
}

defineComponent('m-welcome-screen', WelcomeScreen);
