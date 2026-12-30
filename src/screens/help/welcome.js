/**
 * @file Premiers pas dans l’application.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderChip } from '../../components/markup.js';
import { APP_INFO } from '../../content/app-info.js';
import { ALL_CHAPTERS, READY_CHAPTERS } from '../../content/chapters.js';
import { Component, defineComponent } from '../../core/component.js';
import { canInstallApp, IS_IOS } from '../../core/device.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { capitalize, joinHtml } from '../../core/text.js';
import { changeDailySettings, getDailySettings } from '../../learning/daily-settings.js';

const STEP_COUNT = 4;

/** Chapitre travaillé en classe, ou tout le programme écrit. */
const CHAPTER_PICKS = [
    ...READY_CHAPTERS.map(({ id, name }) => ({ value: id, label: name })),
    { value: ALL_CHAPTERS, label: 'Je commence par le début' },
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
    static slices = ['dailySettings'];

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
            'renderChapterStep',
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
     * Présente l'application et demande le chapitre travaillé en classe.
     *
     * @return {string} HTML.
     */
    renderChapterStep() {
        const { chapter } = getDailySettings();
        return `
            <div class="hello"><m-logo></m-logo><h2>Bonjour, je suis ${APP_INFO.name} !</h2></div>
            <p>Je vous aide à réussir les maths de première, un peu chaque jour.</p>
            <h3>Quel chapitre travaillez-vous en classe ?</h3>
            ${this.renderPicks('chooseChapter', CHAPTER_PICKS, chapter)}
            <p class="small mut">Vous pourrez en changer à tout moment.</p>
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
            <p>Je la prépare pour vous : des révisions, puis la suite de votre parcours. Chaque leçon se fait dans l’ordre :</p>
            <ol class="order"><li><b>Lire</b> la leçon</li><li>Retrouver les <b>formules</b> de mémoire</li><li><b>Appliquer</b>, une idée à la fois</li><li><b>S’exercer</b> en choisissant la méthode</li><li>Résoudre des <b>problèmes</b></li></ol>
            <p>Vous savez déjà ? Un mini-test de trois questions permet de sauter des étapes.</p>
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
                <dt>Aujourd’hui</dt><dd>votre séance, prête à commencer</dd>
                <dt>Parcours</dt><dd>chaque leçon et ses étapes : ce qui est acquis, fragile ou à faire</dd>
                <dt>S’entraîner</dt><dd>des séries à votre choix, des tests et des devoirs blancs</dd>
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
     * Retient le chapitre choisi.
     *
     * @param {HTMLElement} button Réponse touchée.
     * @return {void}
     */
    chooseChapter(button) {
        const { value } = button.dataset;
        changeDailySettings({ chapter: value });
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
