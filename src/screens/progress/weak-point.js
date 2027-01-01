/**
 * @file Point faible, sur l'écran « Progrès ».
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { startInstead, WORK_KINDS } from '../../learning/running-work.js';
import { renderRow } from '../../components/row.js';
import { getGroupTitle } from '../../content/skills.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { startPractice } from '../../learning/free-series.js';
import { findWeakPoint } from '../../learning/weak-point.js';

/** Compétence à renforcer, à toucher : <m-weak-point></m-weak-point>. */
class WeakPoint extends Component {
    /**
     * Cherche le point faible une seule fois par visite.
     *
     * @return {void}
     */
    onMount() {
        this.weakPoint = findWeakPoint();
    }

    /**
     * Affiche le conseil.
     *
     * @return {string} HTML, vide sans point faible.
     */
    render() {
        if (!this.weakPoint) {
            return '';
        }
        const { group, sheet } = this.weakPoint;
        const advice = sheet ? `Fiche : ${sheet.title}` : 'Refaire les exercices ratés';
        return renderRow('workOn', `À renforcer : ${group.name}`, advice, group.family);
    }

    /**
     * Ouvre la fiche conseillée, ou repose les exercices ratés.
     *
     * @return {void}
     */
    workOn() {
        const { group, sheet, mistakes } = this.weakPoint;
        if (sheet) {
            navigate('sheet', { id: sheet.id });
        } else {
            startInstead(WORK_KINDS.SERIES, () => startPractice(mistakes, getGroupTitle(group)));
        }
    }
}

defineComponent('m-weak-point', WeakPoint);
