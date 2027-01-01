/**
 * @file Bouton « Une fiche au hasard », toujours visible en bas de l’écran : au niveau choisi, d’abord les fiches jamais lues.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { SHEETS } from '../content/sheets.js';
import { Component, defineComponent } from '../core/component.js';
import { LEVEL_LABELS } from '../core/constants.js';
import { pickRandom } from '../core/random.js';
import { navigate } from '../core/router.js';
import { store } from '../core/state.js';

/**
 * Bouton « Une fiche au hasard », toujours visible en bas de l'écran : au niveau choisi,
 * d'abord les fiches jamais lues. <m-random-sheet></m-random-sheet>
 */
class RandomSheet extends Component {
    static slices = ['sheetBrowser'];

    /**
     * Affiche le bouton, avec le niveau choisi.
     *
     * @return {string} HTML.
     */
    render() {
        const { level } = store.get('sheetBrowser');
        return `
            <div class="go">
                <button class="lucky" data-action="open">
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" fill="none"
                            stroke="currentColor" stroke-width="2.4"/>
                        <g fill="currentColor">
                            <circle cx="8.3" cy="8.3" r="1.7"/>
                            <circle cx="12" cy="12" r="1.7"/>
                            <circle cx="15.7" cy="15.7" r="1.7"/>
                        </g>
                    </svg>
                    <span>Une fiche au hasard${level ? ` · ${LEVEL_LABELS[level]}` : ''}</span>
                </button>
            </div>`;
    }

    /**
     * Ouvre une fiche au hasard, différente de celle affichée.
     *
     * @return {void}
     */
    open() {
        const { level } = store.get('sheetBrowser');
        const currentId = store.get('route').options.id;
        const readSheets = store.get('readSheets');
        const candidates = SHEETS.filter(
            (sheet) => sheet.id !== currentId && (!level || sheet.level === level),
        );
        const unread = candidates.filter((sheet) => !readSheets[sheet.id]);
        navigate('sheet', { id: pickRandom(unread.length ? unread : candidates).id });
    }
}

defineComponent('m-random-sheet', RandomSheet);
