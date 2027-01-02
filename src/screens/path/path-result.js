/**
 * @file Bilan d'une série du parcours : ce qui est validé, ou ce qui manque et où le reprendre.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { renderLessonDots } from '../../components/lesson-dots.js';
import { renderButton, renderHeading } from '../../components/markup.js';
import { getChapter } from '../../content/chapters.js';
import { getSheet, SHEETS } from '../../content/sheets.js';
import { Component, defineComponent } from '../../core/component.js';
import { LEVEL_STARS, LEVELS } from '../../core/constants.js';
import { navigate } from '../../core/router.js';
import { store } from '../../core/state.js';
import { pluralize } from '../../core/text.js';
import { renderMistakes } from '../../exercises/registry.js';
import { diagnose, PATH_MODES } from '../../learning/path-diagnosis.js';
import { isFaultless, startStep } from '../../learning/path-series.js';
import {
    countLevelSuccesses,
    countSuccesses,
    findNextLesson,
    listPendingSteps,
} from '../../learning/path.js';
import { getLessonStep, LESSON_STEPS, STEP_TEXTS } from '../../learning/lesson-steps.js';

/** Ce qui manque, selon la raison trouvée (voir diagnose). */
const REASONS = {
    skip: 'C’est ce qui vous manque pour la suite. Commencez par là : le reste sera plus facile.',
    formulas:
        'Une partie de vos erreurs vient des formules : vous ne les avez pas encore toutes en tête.',
    read: 'Les exercices ★ bloquent encore, plus que la formule. Relisez l’exemple de la leçon, ligne par ligne, puis recommencez.',
    train: 'Un problème demande de choisir la méthode tout seul. Entraînez-vous d’abord à la choisir.',
    method: 'Les étapes d’avant sont terminées : c’est le choix de la méthode qui manque. Relisez les corrections, puis refaites une série.',
};

/** Bilan d'une étape, d'un mini-test ou d'un bilan de départ. */
class PathResult extends Component {
    /**
     * Cherche ce qui manque une seule fois : ouvrir une fiche change l'avancement.
     *
     * @return {void}
     */
    onMount() {
        this.path = store.get('series').path;
        const isCheck = this.path.mode === PATH_MODES.CHECK;
        this.gap = isCheck ? null : diagnose(this.path);
    }

    /**
     * Place le clavier sur le premier bouton.
     *
     * @return {void}
     */
    afterRender() {
        this.find('.next').focus();
    }

    /**
     * Affiche le bilan.
     *
     * @return {string} HTML.
     */
    render() {
        const { mode, sheetId } = this.path;
        const mistakes = renderMistakes(store.get('series').mistakes);
        if (mode === PATH_MODES.CHECK) {
            return this.renderCheck() + mistakes;
        }
        return `
            ${renderHeading(getSheet(sheetId).title)}
            ${this.gap ? this.renderGap() : this.renderSuccess()}
            <p class="mid">${renderLessonDots(sheetId)}</p>
            ${mistakes}
            ${renderButton('Voir le parcours', 'showPath', 'alt')}`;
    }

    /**
     * Donne le bilan de départ.
     *
     * @return {string} HTML.
     */
    renderCheck() {
        const { chapter, firstTries } = this.path;
        const text = isFaultless(this.path)
            ? 'Tout est su : vous pouvez commencer le chapitre.'
            : 'Les corrections ci-dessous reprennent ce qui manque. Le parcours garde la liste.';
        const count = Object.values(firstTries).filter(Boolean).length;
        return `
            ${renderHeading(`Suis-je prêt ? · ${getChapter(chapter).name}`)}
            <h2 class="top">${count} sur ${Object.keys(firstTries).length}</h2>
            <p>${text}</p>
            ${renderButton('Commencer le chapitre', 'startChapter')}`;
    }

    /**
     * Félicite et propose la suite.
     *
     * @return {string} HTML.
     */
    renderSuccess() {
        const { mode, stepKey } = this.path;
        const { name } = STEP_TEXTS[stepKey];
        const isSkip = mode === PATH_MODES.SKIP;
        const title = isSkip ? 'Vous le savez déjà' : `«\u00a0${name}\u00a0» : étape terminée`;
        const next = isSkip ? { key: stepKey } : this.findNextStep();
        const label = next ? `Étape suivante : ${STEP_TEXTS[next.key].name}` : '';
        return `
            <div class="cheer"><m-logo></m-logo><p>${title}</p></div>
            ${next ? renderButton(label, 'goOn') : '<p class="mid">Leçon terminée. Bravo !</p>'}`;
    }

    /**
     * Dit ce qui manque et propose d'y aller.
     *
     * @return {string} HTML.
     */
    renderGap() {
        const { key, reason } = this.gap;
        const { stepKey } = this.path;
        const { name } = STEP_TEXTS[key];
        const verb =
            { [LESSON_STEPS.READ]: 'Relire la leçon' }[key] || `Reprendre «\u00a0${name}\u00a0»`;
        const isElsewhere = key !== stepKey && reason !== 'skip';
        return `
            <h2 class="top">${reason === 'again' ? 'Vous y êtes presque' : `À reprendre : ${name}`}</h2>
            <p>${REASONS[reason] || this.describeRemaining()}</p>
            ${renderButton(reason === 'again' ? 'Continuer cette étape' : verb, 'fillGap')}
            ${isElsewhere ? renderButton(`Refaire «\u00a0${STEP_TEXTS[stepKey].name}\u00a0»`, 'retry', 'alt') : ''}`;
    }

    /**
     * Compte ce qu'il reste à réussir dans l'étape.
     *
     * @return {string} Phrase.
     */
    describeRemaining() {
        const { sheetId, stepKey } = this.path;
        const step = getLessonStep(sheetId, stepKey);
        if (step.quotas) {
            return `Encore ${this.listMissingStars(step)} à réussir pour valider l’étape.`;
        }
        const count = step.goal - countSuccesses(sheetId, step);
        const what = stepKey === LESSON_STEPS.FORMULAS ? 'à écrire sans erreur' : 'à réussir';
        return `Encore ${count} ${what} pour valider l’étape.`;
    }

    /**
     * Énumère les exercices qui manquent dans « S'exercer ».
     *
     * @param {import('../../learning/lesson-steps.js').LessonStep} step Étape.
     * @return {string} Par exemple « 1 exercice ★★ et 1 exercice ★★★ ».
     */
    listMissingStars(step) {
        const counts = countLevelSuccesses(step);
        const missing = LEVELS.map((level) => [step.quotas[level] - counts[level], level]);
        const items = missing
            .filter(([count]) => count > 0)
            .map(
                ([count, level]) =>
                    `${count}\u00a0${pluralize(count, 'exercice', 'exercices')}\u00a0${LEVEL_STARS[level]}`,
            );
        return items.join(', ').replace(/, ([^,]*)$/, ' et $1');
    }

    /**
     * Trouve l'étape à proposer ensuite.
     *
     * @return {import('../../learning/lesson-steps.js').LessonStep|undefined} Étape, si la leçon en a encore.
     */
    findNextStep() {
        return listPendingSteps(this.path.sheetId).find(({ exercises }) => exercises.length > 0);
    }

    /**
     * Passe à l'étape suivante.
     *
     * @return {void}
     */
    goOn() {
        const { mode, sheetId, stepKey } = this.path;
        startStep(sheetId, mode === PATH_MODES.SKIP ? stepKey : this.findNextStep().key);
    }

    /**
     * Va à l'étape qui manque.
     *
     * @return {void}
     */
    fillGap() {
        startStep(this.path.sheetId, this.gap.key);
    }

    /**
     * Refait la même étape.
     *
     * @return {void}
     */
    retry() {
        startStep(this.path.sheetId, this.path.stepKey);
    }

    /**
     * Ouvre la première leçon à travailler du chapitre.
     *
     * @return {void}
     */
    startChapter() {
        const { chapter } = this.path;
        const sheet = findNextLesson(chapter) || SHEETS.find((item) => item.chapter === chapter);
        const [step] = listPendingSteps(sheet.id);
        startStep(sheet.id, step ? step.key : LESSON_STEPS.READ);
    }

    /**
     * Revient au parcours.
     *
     * @return {void}
     */
    showPath() {
        const { sheetId } = this.path;
        store.set('pathChapter', getSheet(sheetId).chapter);
        navigate('path');
    }
}

defineComponent('m-path-result', PathResult);
