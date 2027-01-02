/**
 * @file Grille de maîtrise de la langue : l’élève relit sa copie et se place sur quatre critères.
 * @author Michaël Douchin
 * @date 2027-01-01
 * @license GPL-3.0-or-later
 */

import { renderButton } from '../../components/markup.js';
import { Component, defineComponent } from '../../core/component.js';
import { joinHtml } from '../../core/text.js';

/** Paliers de la grille officielle, du plus faible au plus fort. Leur rang donne les points. */
const LEVEL_NAMES = ['Très insuffisant', 'Insuffisant', 'Satisfaisant', 'Très satisfaisant'];

/**
 * Critères et paliers, d'après l'annexe de la note de service du 11 septembre 2026 (Bulletin
 * officiel spécial n° 4 du 17 septembre 2026), un peu raccourcie.
 */
const CRITERIA = [
    {
        name: 'Orthographe',
        levels: [
            'Erreurs très fréquentes, même sur des règles simples : accord du verbe, accord dans le groupe nominal.',
            'Erreurs fréquentes ou répétées : accords, conjugaison, homophones.',
            'Erreurs ponctuelles, qui ne se répètent pas de façon systématique.',
            'Orthographe maîtrisée : erreurs rares et isolées.',
        ],
    },
    {
        name: 'Construction des phrases',
        levels: [
            'Nombreuses phrases mal construites ou incompréhensibles.',
            'Construction fragile : maladresses récurrentes, phrases parfois mal structurées.',
            'Phrases globalement bien construites, malgré quelques maladresses.',
            'Phrases correctement construites, syntaxe maîtrisée.',
        ],
    },
    {
        name: 'Vocabulaire',
        levels: [
            'Le vocabulaire des mathématiques est mal employé, ou très pauvre.',
            'Il est pauvre, et parfois mal employé.',
            'Il est globalement correct.',
            'Il est riche et correctement utilisé.',
        ],
    },
    {
        name: 'Organisation',
        levels: [
            'Le raisonnement n’est pas organisé.',
            'Il est organisé de manière peu pertinente.',
            'Il est organisé de manière globalement cohérente.',
            'Il est cohérent, et on suit le fil du début à la fin.',
        ],
    },
];

/** Total possible : le meilleur palier à chaque critère. */
const MAXIMUM = CRITERIA.length * (LEVEL_NAMES.length - 1);

/** Grille de langue. Props : `onGrade`, qui reçoit [points obtenus, points possibles]. */
class LanguageGrid extends Component {
    state = { ranks: CRITERIA.map(() => null) };

    /**
     * Affiche les critères, puis le bouton quand ils sont tous évalués.
     *
     * @return {string} HTML.
     */
    render() {
        const { ranks } = this.state;
        const isComplete = ranks.every((rank) => rank !== null);
        return `
            ${joinHtml(CRITERIA, (criterion, index) => this.renderCriterion(criterion, index))}
            ${isComplete ? renderButton('Ajouter à ma note', 'grade') : '<p class="small mut">Choisissez un palier pour chaque critère.</p>'}`;
    }

    /**
     * Affiche un critère : ses quatre paliers, et la description de celui qui est choisi.
     *
     * @param {{name: string, levels: string[]}} criterion Critère.
     * @param {number} index Rang du critère.
     * @return {string} HTML.
     */
    renderCriterion({ name, levels }, index) {
        const rank = this.state.ranks[index];
        const options = joinHtml(
            LEVEL_NAMES,
            (level, value) =>
                `<option value="${value}" ${value === rank ? 'selected' : ''}>${level}</option>`,
        );
        return `
            <label class="criterion">
                <b>${name}</b>
                <select data-on-change="chooseLevel" data-index="${index}">
                    ${rank === null ? '<option value="" selected>À évaluer</option>' : ''}${options}
                </select>
                <span class="small mut">${rank === null ? '' : levels[rank]}</span>
            </label>`;
    }

    /**
     * Retient un palier.
     *
     * @param {HTMLSelectElement} select Liste d'un critère.
     * @return {void}
     */
    chooseLevel(select) {
        const index = Number(select.dataset.index);
        const ranks = [...this.state.ranks];
        ranks[index] = Number(select.value);
        this.setState({ ranks });
        this.find(`[data-index="${index}"]`).focus();
    }

    /**
     * Transmet les points.
     *
     * @return {void}
     */
    grade() {
        const points = this.state.ranks.reduce((total, rank) => total + rank, 0);
        this.props.onGrade([points, MAXIMUM]);
    }
}

defineComponent('m-language-grid', LanguageGrid);
