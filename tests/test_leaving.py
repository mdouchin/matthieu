"""Quitter un travail : le garder, l'abandonner, le reprendre après fermeture.

@author Michaël Douchin
@date 2026-12-31
@license GPL-3.0-or-later
"""

from browser import (
    answer_dialog,
    get_page_width,
    open_tab,
    open_tests,
    press,
    read_card,
    start_series,
)

QUESTION = "helpers.get('series').exercise.ref"
IS_HOME = "matthieu.isCurrentScreen('home')"


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_series(browser, check)
    test_problem(browser, check)
    test_exam(browser, check)
    test_replace(browser, check)


def test_series(browser, check):
    """Garde une série, ferme l'application, la reprend, puis l'abandonne.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    start_series(page, skill=["sd-can"])
    page.evaluate("helpers.answer(true)")
    question = page.evaluate(QUESTION)
    page.click(".home-link")
    is_asked = page.locator(".ask").count() == 1
    width = get_page_width(page)
    page.keyboard.press("Escape")
    is_still_there = (
        is_asked and page.locator(".ask").count() == 0 and page.evaluate(QUESTION) == question
    )
    page.click(".home-link")
    page.keyboard.press("Enter")
    is_kept = page.evaluate(IS_HOME) and "Reprendre ma série" in read_card(page)
    page.reload()
    width = max(width, get_page_width(page))
    press(page, "Reprendre ma série")
    is_resumed = page.evaluate(QUESTION) == question
    check(
        "série gardée par la maison, reprise après fermeture à la même question",
        is_still_there and is_kept and is_resumed and width <= 320,
        [is_still_there, is_kept, is_resumed, width],
    )
    page.evaluate("matthieu.answerQuestion({ isCorrect: false })")
    page.click(".home-link")
    page.keyboard.press("Enter")  # répond à la question, sans toucher « Continuer » dessous
    is_home = page.evaluate(IS_HOME) and page.locator(".ask").count() == 0
    check("Entrée répond à la question posée, pas à l'exercice", is_home)
    page.evaluate("helpers.showExercise('sd-log-02')")
    page.click(".home-link")
    page.keyboard.press("1")
    is_unanswered = page.evaluate("helpers.get('series').phase === 'question'")
    check("un chiffre ne répond pas à l'exercice, derrière la question posée", is_unanswered)
    answer_dialog(page, "Continuer")
    page.click(".nav [data-tab=progress]")
    answer_dialog(page, "Abandonner")
    is_away = page.evaluate("matthieu.isCurrentScreen('progress')")
    page.reload()
    is_gone = "Reprendre" not in read_card(page)
    check("série abandonnée par un onglet : elle disparaît", is_away and is_gone)


def test_problem(browser, check):
    """Quitte un problème après deux questions, ferme l'application et le reprend.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("""
        (() => {
            const problem = matthieu.EXERCISES.find(({ type }) => type === 'problem');
            matthieu.startPractice([problem], 'essai');
        })()
    """)
    for _ in range(2):
        page.click("[data-action=giveUp]")
        page.click("[data-action=goForward]")
    open_tab(page, "home")
    page.reload()
    press(page, "Reprendre ma série")
    done = page.locator(".done").count()
    check(
        "problème repris à la même question, les précédentes corrigées",
        done == 2 and "Question 3" in read_card(page),
        done,
    )


def test_exam(browser, check):
    """Garde un devoir, puis l'abandonne de deux façons.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    for is_inside in (True, False):
        open_tests(page)
        page.click("[data-action=introduceExam]")
        press(page, "Commencer le devoir")
        press(page, "Commencer")
        page.locator(".card input[value='0']").first.check()
        press(page, "Quitter le devoir")
        if is_inside:
            answer_dialog(page, "Abandonner")
            has_warning = "seront perdues" in page.inner_text(".ask")
            answer_dialog(page, "Abandonner")
        else:
            answer_dialog(page)
            has_row = "Reprendre le devoir" in read_card(page)
            page.click(".drop")
            has_width = page.evaluate("""
                (() => {
                    const [card, row, drop] = ['.card', '.ongoing .hrow', '.drop']
                        .map((name) => document.querySelector(name).getBoundingClientRect());
                    return drop.right < card.right && row.width > 100;
                })()
            """)
            page.click(".drop")
        is_gone = page.evaluate(
            "helpers.get('exam') === null && helpers.get('tests').length === 0"
        ) and page.evaluate(IS_HOME)
        is_expected = has_warning if is_inside else has_row and has_width
        place = "l'écran du devoir" if is_inside else "l'accueil"
        check(
            f"devoir abandonné depuis {place}, en deux appuis, sans note", is_gone and is_expected
        )


def test_replace(browser, check):
    """Commence une série quand une autre attend.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    start_series(page, skill=["sd-can"])
    page.evaluate("helpers.answer(true)")
    question = page.evaluate(QUESTION)
    open_tab(page, "choose")
    page.click("[data-action=start]")
    is_asked = "déjà commencé" in page.inner_text(".ask")
    answer_dialog(page, "Reprendre")
    is_resumed = page.evaluate(QUESTION) == question
    open_tab(page, "choose")
    page.click("[data-action=start]")
    answer_dialog(page, "Commencer l")
    is_new = page.evaluate("helpers.get('series').position === 0")
    check("une autre série demande avant de remplacer", is_asked and is_resumed and is_new)
