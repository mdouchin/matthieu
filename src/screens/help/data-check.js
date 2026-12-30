/**
 * @file Contrôle du contenu, ouvert en ajoutant #test à la fin de l’adresse.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderButton, renderHeading } from '../../components/markup.js';
import { EXERCISES } from '../../content/exercises.js';
import { Component, defineComponent } from '../../core/component.js';
import { joinHtml } from '../../core/text.js';
import { checkContent } from '../../learning/content-check.js';
import { startFreeSeries } from '../../learning/free-series.js';

/** Contrôle du contenu, ouvert en ajoutant #test à la fin de l'adresse. */
class DataCheckScreen extends Component {
    /**
     * Affiche les problèmes trouvés.
     *
     * @return {string} HTML.
     */
    render() {
        const problems = checkContent();
        const summary = problems.length
            ? `${problems.length} problème(s)`
            : `Aucun problème : ${EXERCISES.length} exercices vérifiés`;
        return `
            ${renderHeading('Contrôle des données', summary)}
            ${joinHtml(problems, (problem) => `<p>${problem}</p>`)}
            ${renderButton('Commencer', 'start')}`;
    }

    /**
     * Démarre une série libre.
     *
     * @return {void}
     */
    start() {
        startFreeSeries();
    }
}

defineComponent('m-data-check-screen', DataCheckScreen);
