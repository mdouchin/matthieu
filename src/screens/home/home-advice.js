/**
 * @file Lignes de l'accueil : à revoir, à reprendre, à sauvegarder.
 * @author Michaël Douchin
 * @date 2026-12-29
 * @license GPL-3.0-or-later
 */

import { renderRow } from '../../components/row.js';
import { Component, defineComponent } from '../../core/component.js';
import { navigate } from '../../core/router.js';
import { pluralize } from '../../core/text.js';
import { isBackupDue } from '../../learning/backup.js';
import { getReviewSummary, startReviews } from '../../learning/reviews.js';

/** Lignes au-dessus des chapitres : à revoir, à reprendre, à sauvegarder. */
class HomeAdvice extends Component {
    /**
     * Affiche les lignes utiles, souvent une seule ou aucune.
     *
     * @return {string} HTML.
     */
    render() {
        const backup = isBackupDue()
            ? renderRow(
                  'showBackup',
                  'Faire une sauvegarde',
                  'Vos progrès ne sont que sur cet appareil',
              )
            : '';
        return `${this.renderReviews()}<m-running-work kinds="exam test series"></m-running-work>${backup}`;
    }

    /**
     * Annonce les révisions du jour, ou celles à finir.
     *
     * @return {string} HTML, vide s'il n'y a rien à revoir.
     */
    renderReviews() {
        const { count, minutes, isStarted } = getReviewSummary();
        if (!count) {
            return '';
        }
        const title = isStarted ? 'Finir les révisions' : 'À revoir aujourd’hui';
        const details = `${count} ${pluralize(count, 'question')} · ${minutes} min`;
        return renderRow('startReviews', title, details);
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
     * Démarre ou reprend les révisions.
     *
     * @return {void}
     */
    startReviews() {
        startReviews();
    }
}

defineComponent('m-home-advice', HomeAdvice);
