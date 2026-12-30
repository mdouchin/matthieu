/**
 * @file Fonctions utilisées par les tests, dans la page.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

/* Petites fonctions utilisées par les tests, dans la page. */

window.helpers = {
    /**
     * Lit une tranche de l'état central.
     *
     * @param {string} slice Nom de la tranche.
     * @return {*} Valeur.
     */
    get: (slice) => window.matthieu.store.get(slice),

    /**
     * Passe les premiers pas.
     *
     * @return {void}
     */
    skipWelcome() {
        const { store, navigate, isCurrentScreen } = window.matthieu;
        store.set('hasSeenWelcome', 1);
        if (isCurrentScreen('welcome')) {
            navigate('home');
        }
    },

    /**
     * Cherche un élément dans l'écran affiché.
     *
     * @param {string} selector Sélecteur CSS.
     * @return {Element|null} Élément.
     */
    find: (selector) => document.querySelector(`.card ${selector}`),

    /**
     * Touche un bouton de l'écran, s'il est là.
     *
     * @param {string} action Nom de l'action du bouton.
     * @return {boolean} Vrai si le bouton existe.
     */
    press(action) {
        const button = window.helpers.find(`[data-action="${action}"]`);
        if (button) {
            button.click();
        }
        return button !== null;
    },

    /**
     * Remplit un tableau de variations, case par case.
     *
     * @param {HTMLElement} field Composant <m-variation-table>.
     * @param {string} text Tableau, par exemple « table: 0 ; 2 | 1 ↗ 5 ».
     * @return {void}
     */
    fillTable(field, text) {
        const parts = text.replace('table:', '').split('|');
        const [bounds] = parts;
        const variations = parts[parts.length - 1];
        const arrows = variations.match(/[↗↘]/g);
        const signs = parts.length > 2 ? parts[1].match(/[-+]/g) : [];
        const missing = () =>
            arrows.length + 1 - field.querySelectorAll('[data-row="bounds"]').length;
        while (missing()) {
            const step = Math.sign(missing());
            field.querySelector(`[data-action="changeSize"][data-step="${step}"]`).click();
        }
        const write = (row, values) =>
            values.forEach((value, index) => {
                const cell = field.querySelector(`[data-row="${row}"][data-index="${index}"]`);
                cell.value = value.trim();
                cell.dispatchEvent(new Event('input', { bubbles: true }));
            });
        write('bounds', bounds.split(';'));
        write('values', variations.split(/[↗↘]/));
        const mark = (action, marks, second) =>
            marks.forEach((value, index) => {
                const turn = () =>
                    field.querySelector(`[data-action="${action}"][data-index="${index}"]`);
                turn().click(); // croissante, ou +
                if (value === second) {
                    turn().click();
                }
            });
        mark('turnArrow', arrows, '↘');
        mark('turnSign', signs, '-');
    },

    /**
     * Répond juste à la question affichée, en tapant ou en choisissant.
     *
     * @param {Object} question Question.
     * @return {void}
     */
    answerQuestion(question) {
        const { find, press, fillTable } = window.helpers;
        if (find('m-variation-table .cell')) {
            fillTable(find('m-variation-table'), question.options[0]);
            press('submit');
            return;
        }
        const field = find('m-formula-field .inp:not([readonly])');
        if (field) {
            [field.value] = question.options;
            press('submit');
            return;
        }
        const html = window.matthieu.renderOption(question, question.options[0]);
        const model = document.createElement('div');
        model.innerHTML = html;
        const options = [...document.querySelectorAll('.card .opt:not(:disabled)')];
        options.find((option) => option.innerHTML === model.innerHTML).click();
    },

    /**
     * Répond juste à l'exercice affiché, par l'interface, jusqu'à la correction.
     *
     * @param {Object} exercise Exercice aux nombres tirés.
     * @return {void}
     */
    solve(exercise) {
        const { find, press, answerQuestion } = window.helpers;
        if (exercise.type === 'proof') {
            for (const rank of exercise.orders[0]) {
                find(`[data-slot="remaining"] [data-rank="${rank}"]`).click();
            }
            press('submit');
            return;
        }
        for (const question of exercise.questions) {
            answerQuestion(question);
            press('goForward');
        }
    },

    /**
     * Répond à l'exercice affiché, puis continue.
     *
     * @param {boolean} isCorrect Vrai pour répondre juste.
     * @return {boolean} Faux s'il n'y a plus de question.
     */
    answer(isCorrect) {
        const { helpers, matthieu } = window;
        const { exercise } = helpers.get('series');
        if (!exercise) {
            return false;
        }
        if (exercise.type === 'lesson') {
            return helpers.press('finish');
        }
        if (isCorrect) {
            helpers.solve(exercise);
        } else {
            matthieu.answerQuestion({ isCorrect: false });
        }
        helpers.press('showNext');
        return true;
    },

    /**
     * Affiche un exercice précis, avec une progression vide.
     *
     * @param {string} reference Repère de l'exercice, avec ou sans graine.
     * @return {void}
     */
    showExercise(reference) {
        const { store, startPractice, showExercise, getExercise } = window.matthieu;
        const exercise = getExercise(reference);
        store.state.progress = {}; // sans enregistrer, pour aller vite
        startPractice([exercise], 'essai');
        showExercise(exercise);
    },

    /**
     * Affiche un exercice, le résout et contrôle ce qui est écrit à l'écran.
     *
     * @param {string} reference Repère de l'exercice.
     * @return {string} Problème trouvé, ou une chaîne vide.
     */
    tryExercise(reference) {
        const { store, renderExerciseSummary } = window.matthieu;
        const { helpers } = window;
        try {
            helpers.showExercise(reference);
            helpers.solve(store.get('series').exercise);
        } catch (error) {
            return `${reference} ${error}`;
        }
        const { phase, answer, exercise } = store.get('series');
        const texts = document.querySelector('.card').innerText + renderExerciseSummary(exercise);
        if (phase !== 'corrected' || /undefined|NaN|\[object|\$|\{if/.test(texts)) {
            return `affichage ${reference}`;
        }
        if (!answer.isCorrect) {
            return `refusé ${reference}`;
        }
        const { scrollWidth } = document.documentElement;
        return scrollWidth > innerWidth ? `trop large ${reference} (${scrollWidth})` : '';
    },

    /**
     * Affiche et corrige tous les exercices, en tapant puis en choisissant la réponse.
     *
     * @param {number} drawCount Nombre de tirages par exercice.
     * @return {string[]} Problèmes trouvés.
     */
    tryExercises(drawCount) {
        const { EXERCISES, FORMULAS, CHECKS, store } = window.matthieu;
        const problems = [];
        for (const { id } of [...FORMULAS, ...CHECKS, ...EXERCISES]) {
            const count = id.startsWith('fo-') ? 3 : drawCount; // les trois formes
            for (let seed = 1; seed <= count; seed++) {
                store.state.isTypingMode = seed % 2 === 1;
                problems.push(window.helpers.tryExercise(`${id}#${seed}`));
            }
        }
        store.state.isTypingMode = true;
        return problems.filter(Boolean);
    },
};
