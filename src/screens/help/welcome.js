/**
 * @file Premiers pas dans l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderChip } from '../../components/markup.js';
import { APP_INFO } from '../../content/app-info.js';
import { READY_CHAPTERS } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { ALL_LEVELS, LEVELS } from '../../core/constants.js';
import { canInstallApp, IS_IOS } from '../../core/device.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { capitalize, joinHtml } from '../../core/text.js';
import { changeDailySettings, getDailySettings } from '../../learning/daily-settings.js';
import { getTestLength } from '../../learning/test-builder.js';
import { startTest } from '../../learning/test-series.js';

const UNKNOWN_LEVEL = '?';

const STEP_COUNT = 4;

const LEVEL_CHOICES = [
    { value: '', label: 'Je découvre le chapitre' },
    { value: 'methodes', label: 'J’ai vu le cours, je m’entraîne' },
    { value: 'defis', label: 'Je suis à l’aise, je vise plus haut' },
    { value: UNKNOWN_LEVEL, label: 'Je ne sais pas' },
];

const DURATIONS = {
    courte: '10 min environ',
    normale: '20 min environ',
    longue: '35 min environ',
};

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

/** Premiers pas : quatre étapes au premier lancement, à revoir depuis « À propos ». */
class WelcomeScreen extends Component {
    static slices = ['welcomeLevel', 'dailySettings'];

    /**
     * Part du niveau déjà réglé, s'il y en a un.
     *
     * @return {void}
     */
    onMount() {
        this.step = store.get('route').options.step || 0;
        if (store.get('welcomeLevel') === null) {
            store.set('welcomeLevel', getDailySettings().level);
        }
    }

    /**
     * Affiche l'étape en cours et ses boutons.
     *
     * @return {string} HTML.
     */
    render() {
        const steps = [
            'renderLevelStep',
            'renderDurationStep',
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
     * Présente l'application et demande le niveau.
     *
     * @return {string} HTML.
     */
    renderLevelStep() {
        const levels = this.renderPicks('chooseLevel', LEVEL_CHOICES, store.get('welcomeLevel'));
        return `
            <div class="hello"><m-logo></m-logo><h2>Bonjour, je suis ${APP_INFO.name} !</h2></div>
            <p>Je vous aide à réussir les maths de première, un peu chaque jour. Chapitres écrits : ${READY_CHAPTERS.map(({ name }) => name.toLowerCase()).join(', ')}.</p>
            <h3>Où en êtes-vous ?</h3>
            ${levels}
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
     * Explique la séance et demande sa durée.
     *
     * @return {string} HTML.
     */
    renderDurationStep() {
        const choices = Object.entries(DURATIONS).map(([value, duration]) => ({
            value,
            label: `${capitalize(value)} <small>${duration}</small>`,
        }));
        return `
            <h2>Une séance par jour</h2>
            <p>Je la prépare pour vous : des révisions, une fiche de cours, des exercices et un problème. Ce que vous ratez revient vite, ce que vous savez revient plus tard. Les nombres changent à chaque fois.</p>
            <h3>Combien de temps par jour ?</h3>
            ${this.renderPicks('chooseSize', choices, getDailySettings().size)}`;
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
                <dt>Accueil</dt><dd>votre séance du jour, vos progrès et un conseil</dd>
                <dt>S’exercer</dt><dd>des problèmes, des démonstrations, des courbes, ou une série à votre choix</dd>
                <dt>Apprendre</dt><dd>les fiches de cours</dd>
                <dt>Tests</dt><dd>pour connaître votre niveau, et des devoirs blancs</dd>
                <dt>Progrès</dt><dd>vos résultats et vos sauvegardes</dd>
            </dl>
            <p class="small mut">Votre progression reste sur cet appareil, sans compte à créer.</p>`;
    }

    /**
     * Affiche des réponses au choix.
     *
     * @param {string} action Méthode à appeler.
     * @param {Array<{value: string, label: string}>} choices Réponses.
     * @param {string} current Réponse choisie.
     * @return {string} HTML.
     */
    renderPicks(action, choices, current) {
        const chips = joinHtml(choices, ({ value, label }) =>
            renderChip({ label, action, value, isPressed: value === current }),
        );
        return `<div class="picks">${chips}</div>`;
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
        if (store.get('welcomeLevel') !== UNKNOWN_LEVEL) {
            return renderButton('C’est parti !', 'finish');
        }
        const questionCount = getTestLength(ALL_LEVELS);
        return `
            ${renderButton(`Faire le test de niveau · ${questionCount} questions`, 'takeTest')}
            ${renderButton('Commencer sans test', 'finish', 'alt')}`;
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
     * Retient le niveau choisi.
     *
     * @param {HTMLElement} button Réponse touchée.
     * @return {void}
     */
    chooseLevel(button) {
        const { value } = button.dataset;
        store.set('welcomeLevel', value);
        changeDailySettings({ level: LEVELS.includes(value) ? value : '' });
        this.find(`[data-value="${value}"]`).focus();
    }

    /**
     * Retient la durée choisie.
     *
     * @param {HTMLElement} button Réponse touchée.
     * @return {void}
     */
    chooseSize(button) {
        const { value } = button.dataset;
        changeDailySettings({ size: value });
        this.find(`[data-value="${value}"]`).focus();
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
     * Termine les premiers pas par le test général.
     *
     * @return {void}
     */
    takeTest() {
        store.set('hasSeenWelcome', 1);
        startTest(ALL_LEVELS);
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
