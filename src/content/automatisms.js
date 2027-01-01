/**
 * @file Automatismes : thèmes, savoir-faire et questions.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { DATA } from 'matthieu:content';
import { AUTOMATISM_THEMES } from './automatism-themes.js';
import { AUTOMATISMS } from './exercises.js';

/**
 * @typedef {Object} AutomatismSkill Savoir-faire.
 * @property {string} id Identifiant, enregistré avec les séances. Ne pas le changer.
 * @property {string} name Nom affiché.
 * @property {string} method Méthode rapide.
 * @property {string} chapter Thème.
 */

/** @type {AutomatismSkill[]} */
export const AUTOMATISM_SKILLS = DATA.automatismSkills;

/**
 * Trouve un thème.
 *
 * @param {string} id Thème.
 * @return {import('./automatism-themes.js').AutomatismTheme|undefined} Le thème.
 */
export function getAutomatismTheme(id) {
    return AUTOMATISM_THEMES.find((theme) => theme.id === id);
}

/**
 * Trouve un savoir-faire.
 *
 * @param {string} id Savoir-faire.
 * @return {AutomatismSkill|undefined} Le savoir-faire.
 */
export function getAutomatismSkill(id) {
    return AUTOMATISM_SKILLS.find((skill) => skill.id === id);
}

/**
 * Liste les questions d'un thème ou d'un savoir-faire.
 *
 * @param {{theme?: string, skill?: string}} [choice] Choix ; tout, sans choix.
 * @return {import('./exercises.js').Exercise[]} Questions.
 */
export function listAutomatisms({ theme = '', skill = '' } = {}) {
    return AUTOMATISMS.filter(
        (item) => (!theme || item.chapter === theme) && (!skill || item.skill === skill),
    );
}

/**
 * Liste les questions évaluables à l'épreuve du bac, d'où vient la séance du jour.
 *
 * @return {import('./exercises.js').Exercise[]} Questions.
 */
export function listExamAutomatisms() {
    return AUTOMATISMS.filter((item) => getAutomatismTheme(item.chapter).group === 'bac');
}

/**
 * Affiche l'icône d'un thème. Son nom est toujours écrit à côté.
 *
 * @param {string} id Thème.
 * @return {string} SVG.
 */
export function renderThemeIcon(id) {
    return `
        <svg class="fi" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
            stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="${getAutomatismTheme(id).icon}"/>
        </svg>`;
}
