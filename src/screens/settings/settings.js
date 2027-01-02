/**
 * @file Réglages : thème, façon de répondre, progression et aide.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { GUIDE_URL } from '../../content/app-info.js';
import { renderButton, renderExternalLink } from '../../components/markup.js';
import { renderSegments } from '../../components/segments.js';
import { Component, defineComponent } from '../../core/component.js';
import { hasTouchScreen } from '../../core/device.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { joinHtml } from '../../core/text.js';

/**
 * @typedef {Object} Setting Réglage à choix.
 * @property {string} slice Tranche de l'état, enregistrée dans le navigateur.
 * @property {string} name Nom affiché.
 * @property {Object<string, *>} values Valeur enregistrée pour chaque choix.
 * @property {Object<string, string>} labels Texte de chaque choix.
 * @property {boolean} [isTouchOnly] Vrai s'il n'a de sens que sur un écran tactile.
 */

/** Thème de l'appareil, ou un thème choisi. */
const THEME_SETTING = {
    slice: 'colorTheme',
    name: 'Thème',
    values: { device: '', light: 'light', dark: 'dark' },
    labels: { device: 'Auto', light: 'Clair', dark: 'Sombre' },
};

/** Façon de répondre. Taper fait travailler davantage ; choisir est plus rapide. */
const ANSWER_SETTINGS = [
    {
        slice: 'isTypingMode',
        name: 'Dans les exercices',
        values: { type: true, choose: false },
        labels: { type: 'Taper', choose: 'Choisir' },
    },
    {
        slice: 'isTypingAutomatisms',
        name: 'Dans les automatismes',
        values: { type: true, choose: false },
        labels: { type: 'Taper', choose: 'Choisir' },
    },
    {
        slice: 'usesPhoneKeyboard',
        name: 'Clavier',
        values: { maths: false, phone: true },
        labels: { maths: 'De maths', phone: 'Du téléphone' },
        isTouchOnly: true,
    },
];

/**
 * Affiche un réglage.
 *
 * @param {Setting} setting Réglage.
 * @return {string} HTML.
 */
function renderSetting({ slice, name, values, labels }) {
    const current = store.get(slice);
    return renderSegments({
        name,
        action: 'choose',
        choices: Object.keys(values).map((key) => ({
            value: `${slice}:${key}`,
            html: labels[key],
        })),
        selected: `${slice}:${Object.keys(values).find((key) => values[key] === current)}`,
    });
}

/** Écran des réglages, ouvert par la roue du bandeau. */
class SettingsScreen extends Component {
    static slices = [THEME_SETTING, ...ANSWER_SETTINGS].map(({ slice }) => slice);

    /**
     * Affiche les réglages, puis ce qui concerne la progression et l'aide.
     *
     * @return {string} HTML.
     */
    render() {
        const settings = ANSWER_SETTINGS.filter(
            ({ isTouchOnly }) => !isTouchOnly || hasTouchScreen(),
        );
        return `
            <div class="pick">${renderSetting(THEME_SETTING)}</div>
            <h2>Vos réponses</h2>
            <div class="pick">${joinHtml(settings, renderSetting)}</div>
            ${renderButton('Comment écrire une réponse', 'showDemo', 'alt')}
            <h2>Votre progression</h2>
            ${renderButton('Sauvegarder ou restaurer', 'showBackup', 'alt')}
            <m-erase-button></m-erase-button>
            <h2>Aide</h2>
            ${GUIDE_URL ? `<p>${renderExternalLink(GUIDE_URL, 'Guide de l’application')}</p>` : ''}
            ${renderButton('Revoir les premiers pas', 'showWelcome', 'alt')}
            ${renderButton('À propos', 'showAbout', 'alt')}`;
    }

    /**
     * Enregistre un choix, et garde le bouton touché sélectionné.
     *
     * @param {HTMLElement} button Choix touché.
     * @return {void}
     */
    choose(button) {
        const { value } = button.dataset;
        const [slice, key] = value.split(':');
        const { values } = [THEME_SETTING, ...ANSWER_SETTINGS].find((item) => item.slice === slice);
        store.set(slice, values[key]);
        this.find(`[data-value="${value}"]`).focus({ preventScroll: true });
    }

    /**
     * Ouvre l'exemple animé d'une réponse.
     *
     * @return {void}
     */
    showDemo() {
        store.set('isDemoOpen', true);
    }

    /**
     * Ouvre l'écran de sauvegarde.
     *
     * @return {void}
     */
    showBackup() {
        navigate('backup');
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
     * Ouvre l'écran « À propos ».
     *
     * @return {void}
     */
    showAbout() {
        navigate('about');
    }
}

defineComponent('m-settings-screen', SettingsScreen);
