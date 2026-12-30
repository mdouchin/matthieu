/**
 * @file Court message en bas de l’écran, qui disparaît seul.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { store } from '../core/state.js';

/** Court message en bas de l'écran, qui disparaît seul : <m-toast></m-toast>. */
class ToastComponent extends Component {
    static slices = ['toast'];

    /**
     * Affiche le message.
     *
     * @return {string} HTML.
     */
    render() {
        const toast = store.get('toast');
        return toast ? `<p class="toast" role="status">${toast.text}</p>` : '';
    }

    /**
     * Prévoit la disparition du message.
     *
     * @return {void}
     */
    afterRender() {
        clearTimeout(this.timer);
        const toast = store.get('toast');
        if (toast) {
            this.timer = setTimeout(() => store.set('toast', null), toast.duration);
        }
    }
}

defineComponent('m-toast', ToastComponent);
