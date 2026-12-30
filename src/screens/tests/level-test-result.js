/**
 * @file Résultat d’un test de niveau : note, réussite par compétence et corrections.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { renderPreview } from '../../components/formula-field.js';
import { renderHeading } from '../../components/markup.js';
import { getExercise } from '../../content/exercises.js';
import { NEUTRAL_FAMILY } from '../../content/families.js';
import { renderOption } from '../../content/questions.js';
import { SKILL_GROUPS } from '../../content/skills.js';
import { defineComponent } from '../../core/component.js';
import { ALL_LEVELS, LEVEL_NAMES, PASS_RATE } from '../../core/constants.js';
import { formatLongDate } from '../../core/dates.js';
import { escapeHtml, joinHtml } from '../../core/text.js';
import { renderExerciseSummary } from '../../exercises/registry.js';
import { startFilteredSeries } from '../../learning/free-series.js';
import {
    computeTestRates,
    countHits,
    getMark,
    getTestName,
    getVerdict,
} from '../../learning/test-results.js';
import { ResultComponent } from './result-component.js';

/** Résultat d'un test de niveau : note, réussite par compétence et corrections. */
class LevelTestResult extends ResultComponent {
    /**
     * Affiche le résultat.
     *
     * @param {Object} test Test terminé.
     * @return {string} HTML.
     */
    renderResult(test) {
        return `
            ${renderHeading(`${getTestName(test.level)} · ${formatLongDate(test.date)}`)}
            ${this.renderDetails(test)}
            ${this.renderActions(this.findWeakGroups().length > 0)}`;
    }

    /**
     * Annonce le niveau estimé par un test général.
     *
     * @param {Object} test Test terminé.
     * @return {string} Phrase.
     */
    describeLevel(test) {
        return test.estimate
            ? `Niveau estimé : ${LEVEL_NAMES[test.estimate]}`
            : 'Bases à consolider';
    }

    /**
     * Affiche la note, les jauges et les corrections.
     *
     * @param {Object} test Test terminé.
     * @return {string} HTML.
     */
    renderDetails(test) {
        const isGeneral = test.level === ALL_LEVELS;
        const { byGroup, byLevel } = computeTestRates(test);
        const hits = countHits(test);
        const plural = hits > 1 ? 's' : '';
        const rule = isGeneral
            ? 'Un niveau est retenu à partir de 70 % de réussite, si les précédents le sont aussi.'
            : 'Un test est réussi à partir de 70 % de bonnes réponses.';
        const levelMeters = this.renderMeters(byLevel, (level) => ({
            name: LEVEL_NAMES[level],
            family: NEUTRAL_FAMILY,
        }));
        const groupMeters = this.renderMeters(byGroup, (index) => SKILL_GROUPS[index]);
        return `
            <m-score-ring mark="${getMark(test)}"></m-score-ring>
            <p class="mid">
                <b>${isGeneral ? this.describeLevel(test) : getVerdict(test)}</b> ·
                ${hits} réponse${plural} juste${plural} sur ${test.results.length}
            </p>
            <p class="mut small">${rule}</p>
            ${isGeneral ? `<h2>Par niveau</h2>${levelMeters}` : ''}
            <h2>Par compétence</h2>
            ${groupMeters}
            ${this.renderCorrections(test)}`;
    }

    /**
     * Affiche une jauge par niveau ou par groupe.
     *
     * @param {Object<string, number[]>} rates Bonnes réponses et total.
     * @param {function(string): {name: string, family: string}} describe Nom et famille d'une clé.
     * @return {string} HTML.
     */
    renderMeters(rates, describe) {
        return joinHtml(
            Object.entries(rates),
            ([key, [correct, total]]) => `
                <div class="meter f-${describe(key).family}">
                    <m-meter label="${describe(key).name}" value="${correct}" max="${total}"></m-meter>
                </div>`,
        );
    }

    /**
     * Affiche les questions ratées, avec la réponse donnée.
     *
     * @param {Object} test Test terminé.
     * @return {string} HTML.
     */
    renderCorrections(test) {
        const corrections = [];
        test.exerciseIds.forEach((id, index) => {
            const exercise = getExercise(id);
            if (!exercise || test.results[index] === '1') {
                return;
            }
            const answer = test.answers[index];
            const answerHtml = answer
                ? `<div class="mut small">Votre réponse : ${this.renderGivenAnswer(exercise, answer)}</div>`
                : '';
            corrections.push(
                `<div class="cor">${renderExerciseSummary(exercise)}${answerHtml}</div>`,
            );
        });
        if (!corrections.length) {
            return '<p>Aucune erreur.</p>';
        }
        return `<h2>Corrections (${corrections.length})</h2>${corrections.join('')}`;
    }

    /**
     * Affiche la réponse donnée : une proposition, ou un texte tapé.
     *
     * @param {import('../../content/exercises.js').Exercise} exercise Exercice.
     * @param {string} answer Réponse.
     * @return {string} HTML.
     */
    renderGivenAnswer({ questions: [question] }, answer) {
        if (question.options.includes(answer)) {
            return renderOption(question, answer);
        }
        return renderPreview(answer) || escapeHtml(answer);
    }

    /**
     * Trouve les groupes de compétences sous le seuil de réussite.
     *
     * @return {string[]} Rangs des groupes.
     */
    findWeakGroups() {
        const { byGroup } = computeTestRates(this.props.test);
        return Object.keys(byGroup).filter((index) => {
            const [correct, total] = byGroup[index];
            return correct / total < PASS_RATE;
        });
    }

    /**
     * Démarre une série sur les compétences les plus faibles.
     *
     * @return {void}
     */
    practiseWeaknesses() {
        const { level } = this.props.test;
        startFilteredSeries({
            level: level === ALL_LEVELS ? [] : [level],
            skill: this.findWeakGroups().flatMap((index) =>
                Object.keys(SKILL_GROUPS[index].skills),
            ),
        });
    }
}

defineComponent('m-level-test-result', LevelTestResult);
