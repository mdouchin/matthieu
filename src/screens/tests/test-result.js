/**
 * @file Résultat d’un test ou d’un devoir, choisi par `route.options.index`.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../../core/component.js';
import { store } from '../../core/state.js';
import { isExam } from '../../learning/test-results.js';

/** Résultat d'un test ou d'un devoir, choisi par `route.options.index`. */
class TestResultScreen extends Component {
    /**
     * Affiche le résultat dans le composant qui convient.
     *
     * @return {string} HTML.
     */
    render() {
        const test = store.get('tests')[store.get('route').options.index];
        return isExam(test)
            ? '<m-exam-result></m-exam-result>'
            : '<m-level-test-result></m-level-test-result>';
    }

    /**
     * Transmet le test au composant.
     *
     * @return {void}
     */
    afterRender() {
        const test = store.get('tests')[store.get('route').options.index];
        this.firstElementChild.setProps({ test });
    }
}

defineComponent('m-test-result-screen', TestResultScreen);
