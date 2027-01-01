/**
 * @file Chronomètre du devoir.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';
import { formatDuration } from '../../core/dates.js';
import { store } from '../../core/state.js';
import { EXAM_STAGES } from '../../learning/exam.js';

/** Durée restante à partir de laquelle le chronomètre alerte, en secondes. */
const LAST_MINUTE = 60;

/** Temps entre deux enregistrements, en secondes. */
const SAVE_INTERVAL = 5;

/** Chronomètre du devoir. Il s'arrête quand la page est masquée. Props : `onEnd`. */
class ExamClock extends Component {
    timer = 0;

    /**
     * Démarre le chronomètre.
     *
     * @return {void}
     */
    onMount() {
        this.handleVisibility = () => (document.hidden ? this.pause() : this.start());
        document.addEventListener('visibilitychange', this.handleVisibility);
        this.start();
    }

    /**
     * Arrête le chronomètre quand on quitte la partie.
     *
     * @return {void}
     */
    onUnmount() {
        document.removeEventListener('visibilitychange', this.handleVisibility);
        this.pause();
    }

    /**
     * Affiche le temps restant, en rouge pendant la dernière minute.
     *
     * @return {string} HTML.
     */
    render() {
        const { secondsLeft } = this.state;
        const className = secondsLeft <= LAST_MINUTE ? 'nope' : '';
        return `<b class="${className}" role="timer">${formatDuration(secondsLeft)}</b>`;
    }

    /**
     * Lance le décompte à partir du temps enregistré.
     *
     * @return {void}
     */
    start() {
        clearInterval(this.timer);
        const { secondsLeft } = store.get('exam');
        this.endsAt = Date.now() + secondsLeft * 1000;
        this.setState({ secondsLeft });
        this.timer = setInterval(() => this.tick(), 1000);
    }

    /**
     * Met le temps restant à jour.
     *
     * @return {void}
     */
    tick() {
        const secondsLeft = Math.max(0, Math.round((this.endsAt - Date.now()) / 1000));
        this.setState({ secondsLeft });
        if (secondsLeft % SAVE_INTERVAL === 0) {
            store.patch('exam', { secondsLeft });
        }
        if (!secondsLeft) {
            this.props.onEnd();
        }
    }

    /**
     * Suspend le décompte et enregistre le temps restant.
     *
     * @return {void}
     */
    pause() {
        clearInterval(this.timer);
        const exam = store.get('exam');
        if (exam && exam.stage === EXAM_STAGES.RUNNING) {
            store.patch('exam', { secondsLeft: this.state.secondsLeft });
        }
    }
}

defineComponent('m-exam-clock', ExamClock);
