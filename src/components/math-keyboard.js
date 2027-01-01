/**
 * @file Clavier de l’application, fixé en bas de l’écran du téléphone.
 * @author Michaël Douchin
 * @date 2026-12-30
 * @license GPL-3.0-or-later
 */

import { Component, defineComponent } from '../core/component.js';
import { usesAppKeyboard } from '../core/keyboard-choice.js';
import { store } from '../core/state.js';
import { joinHtml } from '../core/text.js';
import { ACTION_KEYS, getKeyRows, KEY_TEXTS, renderKeyLabel } from './keyboard-keys.js';

/** Temps laissé pour toucher un lien avant que la page bouge, en millisecondes. */
const CLOSING_DELAY = 200;

/** Terme d'une suite écrit par une seule touche : u_n, u_(n+1). */
const TERM_AT_END = /[a-zS]_(?:n|\([^()]*\))$/;

/** Espace gardé entre le champ et le clavier. */
const GAP = 8;

/** Composants dont le clavier remplit les champs. */
const FIELD_TAGS = 'm-formula-field, m-variation-table';

/**
 * Affiche une touche.
 *
 * @param {string} key Signe.
 * @return {string} HTML.
 */
function renderKey(key) {
    const special = ACTION_KEYS[key];
    return special
        ? `<button type="button" class="act" data-action="${special.action}" aria-label="${special.name}">${special.path ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${special.path}"/></svg>` : special.label}</button>`
        : `<button type="button" data-action="write" data-key="${key}">${renderKeyLabel(key)}</button>`;
}

/**
 * Affiche la touche qui passe à la suite : toujours en bas à droite, comme Entrée.
 *
 * @param {string} key Signe : ligne suivante ou case suivante.
 * @return {string} HTML.
 */
function renderNextKey(key) {
    const { action, name, label, path } = ACTION_KEYS[key];
    return `<button type="button" class="enter" data-action="${action}" aria-label="${name}">${label} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;
}

/**
 * Clavier de l'application : <m-math-keyboard></m-math-keyboard>.
 *
 * Il s'ouvre quand un champ marqué `data-keyboard` reçoit le curseur, et écrit dans ce champ. Le
 * composant du champ fournit submit(), giveUp(), goNext(), et getNextKey(), qui donne la touche de
 * passage à la suite, ou rien.
 */
class MathKeyboard extends Component {
    state = { kind: '', letters: '', canSubmit: false, nextKey: '' };

    /** Champ où l'on écrit. */
    input = null;

    /**
     * Suit le curseur. Toucher le clavier ne retire pas le curseur du champ.
     *
     * @return {void}
     */
    onMount() {
        this.addEventListener('mousedown', (event) => event.preventDefault());
        document.addEventListener('focusin', () => this.follow());
        document.addEventListener('focusout', () => this.followLater());
        document.addEventListener('click', () => this.followLater());
        addEventListener('resize', () => this.makeRoom());
    }

    /**
     * Affiche les touches, ou rien si aucun champ n'a le curseur.
     *
     * @return {string} HTML.
     */
    render() {
        const { kind, letters, canSubmit, nextKey } = this.state;
        if (!kind) {
            return '';
        }
        const { small, main } = getKeyRows(kind, letters ? letters.split(' ') : []);
        const renderRow = (className) => (row) =>
            `<div class="${className}">${joinHtml(row, renderKey)}</div>`;
        const buttons = canSubmit
            ? `<button type="button" class="act" data-action="giveUp">Je ne sais pas</button>
               <button type="button" class="ok" data-action="submit">Valider</button>`
            : '<button type="button" class="act" data-action="close">Fermer le clavier</button>';
        return `
            <div class="kb" role="group" aria-label="Clavier de maths">
                ${joinHtml(small, renderRow('kr small'))}
                ${joinHtml(main, renderRow('kr'))}
                <div class="kr end">${buttons}${nextKey ? renderNextKey(nextKey) : ''}</div>
            </div>`;
    }

    /**
     * Donne le composant du champ où l'on écrit.
     *
     * @return {Component|null} Composant, ou null s'il n'est plus à l'écran.
     */
    getField() {
        return this.input && this.input.isConnected ? this.input.closest(FIELD_TAGS) : null;
    }

    /**
     * Ouvre ou ferme le clavier, selon l'endroit du curseur. Il reste ouvert quand on touche une
     * flèche du tableau de variations.
     *
     * @return {void}
     */
    follow() {
        const active = document.activeElement;
        if (active.matches('[data-keyboard]') && usesAppKeyboard()) {
            this.input = active;
            this.open();
            return;
        }
        const field = active.closest(FIELD_TAGS);
        const isNear = field && field.querySelector('[data-keyboard]');
        if (!isNear || !this.state.kind) {
            this.hide();
        }
    }

    /**
     * Suit le curseur un peu plus tard, une fois la touche ou le lien traité.
     *
     * @return {void}
     */
    followLater() {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.follow(), CLOSING_DELAY);
    }

    /**
     * Ouvre le clavier qui convient au champ.
     *
     * @return {void}
     */
    open() {
        const { keyboard: kind, letters } = this.input.dataset;
        const field = this.getField();
        const canSubmit = Boolean(field.props.onSubmit);
        const wanted = { kind, letters, canSubmit, nextKey: field.getNextKey() };
        if (Object.keys(wanted).some((name) => wanted[name] !== this.state[name])) {
            this.setState(wanted);
        }
        this.makeRoom();
    }

    /**
     * Cache le clavier.
     *
     * @return {void}
     */
    hide() {
        this.input = null;
        if (this.state.kind) {
            this.setState({ kind: '' });
            document.documentElement.classList.remove('keyboard-open');
        }
    }

    /**
     * Laisse la place du clavier en bas de la page, et garde le champ visible au-dessus.
     *
     * @return {void}
     */
    makeRoom() {
        const field = this.getField();
        if (!this.state.kind || !field) {
            return;
        }
        const height = this.find('.kb').offsetHeight;
        const { classList, style } = document.documentElement;
        style.setProperty('--kbh', `${height}px`);
        classList.add('keyboard-open');
        const content = [...field.querySelectorAll('[data-visible]')].pop() || this.input;
        const hiddenHeight = content.getBoundingClientRect().bottom + GAP - (innerHeight - height);
        if (hiddenHeight > 0) {
            scrollBy({ top: hiddenHeight, behavior: 'instant' });
        }
    }

    /**
     * Rend le curseur au champ. S'il a été redessiné, le champ de la même place le remplace.
     *
     * @return {HTMLInputElement|null} Champ.
     */
    focusInput() {
        if (this.input && !this.input.isConnected) {
            const { row, index } = this.input.dataset;
            const place = row ? `[data-row="${row}"][data-index="${index}"]` : '';
            this.input = document.querySelector(`[data-keyboard]${place}`);
        }
        if (this.input && document.activeElement !== this.input) {
            this.input.focus({ preventScroll: true });
        }
        return this.input;
    }

    /**
     * Remplace une partie du texte du champ, et prévient son composant.
     *
     * @param {number} start Début.
     * @param {number} end Fin.
     * @param {string} text Nouveau texte.
     * @return {void}
     */
    replace(start, end, text) {
        this.input.setRangeText(text, start, end, 'end');
        this.input.dispatchEvent(new Event('input', { bubbles: true }));
        this.showCursor();
        this.makeRoom();
    }

    /**
     * Fait défiler le champ jusqu'au curseur quand il est à la fin d'un long calcul.
     *
     * @return {void}
     */
    showCursor() {
        const { value, selectionEnd, scrollWidth } = this.input;
        if (selectionEnd === value.length) {
            this.input.scrollLeft = scrollWidth;
        }
    }

    /**
     * Écrit un signe à l'endroit du curseur.
     *
     * @param {HTMLElement} button Touche.
     * @return {void}
     */
    write({ dataset }) {
        const input = this.focusInput();
        if (input) {
            const text = KEY_TEXTS[dataset.key] || dataset.key;
            this.replace(input.selectionStart, input.selectionEnd, text);
        }
    }

    /**
     * Efface la sélection, ou ce qu'a écrit la touche précédente : un signe, ou « ou » entier.
     *
     * @return {void}
     */
    erase() {
        const input = this.focusInput();
        if (!input) {
            return;
        }
        const { selectionStart: start, selectionEnd: end } = input;
        const before = input.value.slice(0, start);
        const [term] = before.match(TERM_AT_END) || [];
        const word = Object.values(KEY_TEXTS).find((text) => before.endsWith(text)) || term || ' ';
        this.replace(start === end ? Math.max(0, start - word.length) : start, end, '');
    }

    /**
     * Déplace le curseur.
     *
     * @param {number} step -1 vers la gauche, 1 vers la droite.
     * @return {void}
     */
    move(step) {
        const input = this.focusInput();
        if (input) {
            const position = Math.max(0, input.selectionStart + step);
            input.setSelectionRange(position, position);
            this.showCursor();
        }
    }

    /**
     * Déplace le curseur vers la gauche.
     *
     * @return {void}
     */
    moveLeft() {
        this.move(-1);
    }

    /**
     * Déplace le curseur vers la droite.
     *
     * @return {void}
     */
    moveRight() {
        this.move(1);
    }

    /**
     * Passe à la ligne ou à la case suivante.
     *
     * @return {void}
     */
    goNext() {
        this.callField('goNext');
    }

    /**
     * Valide la réponse.
     *
     * @return {void}
     */
    submit() {
        this.callField('submit');
    }

    /**
     * Abandonne la question.
     *
     * @return {void}
     */
    giveUp() {
        this.callField('giveUp');
    }

    /**
     * Appelle une méthode du champ, puis s'adapte à ce qui est affiché.
     *
     * @param {string} method Nom de la méthode.
     * @return {void}
     */
    callField(method) {
        const input = this.focusInput();
        if (input) {
            input.closest(FIELD_TAGS)[method]();
            this.follow();
        }
    }

    /**
     * Ferme le clavier.
     *
     * @return {void}
     */
    close() {
        const input = this.focusInput();
        if (input) {
            input.blur();
        }
        this.hide();
    }

    /**
     * Passe au clavier du téléphone. Le choix est retenu.
     *
     * @return {void}
     */
    openPhoneKeyboard() {
        this.leaveTo('usesPhoneKeyboard');
    }

    /**
     * Passe au clavier du téléphone pour écrire des mots. Le clavier de maths revient à la ligne
     * suivante.
     *
     * @return {void}
     */
    writeText() {
        this.leaveTo('isWritingText');
    }

    /**
     * Ouvre le clavier du téléphone dans le même champ.
     *
     * @param {string} choice Tranche de l'état qui retient ce choix.
     * @return {void}
     */
    leaveTo(choice) {
        const input = this.focusInput();
        store.set(choice, true);
        this.hide();
        if (input) {
            input.removeAttribute('inputmode');
            input.blur();
            input.focus(); // le téléphone n'ouvre son clavier qu'au retour du curseur
        }
    }
}

defineComponent('m-math-keyboard', MathKeyboard);
