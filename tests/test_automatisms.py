"""Automatismes : onglet, séance du jour, réponse tapée, méthode et bilan.

@author Michaël Douchin
@date 2026-12-31
@license GPL-3.0-or-later
"""

from browser import get_page_width, open_tab, press, read_card


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_session(browser, check)
    test_typing(browser, check)
    test_theme(browser, check)


def test_session(browser, check):
    """Fait la séance du jour, avec une erreur, jusqu'au bilan.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tab(page, "automatisms")
    width = get_page_width(page)
    press(page, "Commencer")
    wrong = page.evaluate(
        "helpers.find('m-choice-list').props.options.findIndex(({ isCorrect }) => !isCorrect)"
    )
    page.locator(".opt").nth(wrong).click()
    has_method = "La méthode" in read_card(page)
    page.evaluate("matthieu.showNextQuestion()")
    while page.evaluate("helpers.get('series').phase === 'question'"):
        page.evaluate("matthieu.answerQuestion({ isCorrect: true })")
        page.evaluate("matthieu.showNextQuestion()")
    result = read_card(page)
    is_counted = "5 / 6" in result and "s\npar question" in result and "À retenir" in result
    press(page, "Tous les thèmes")
    is_done = "Séance du jour faite" in read_card(page) and "5 sur 6" in read_card(page)
    check(
        "séance du jour : méthode après une erreur, bilan, puis faite",
        has_method and is_counted and is_done and width <= 320,
        [has_method, is_counted, is_done, width],
    )


def test_typing(browser, check):
    """Choisit de taper ses réponses, sans changer le réglage des autres exercices.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("matthieu.store.set('isTypingMode', false)")
    open_tab(page, "automatisms")
    page.click(".modes [data-value=type]")
    page.evaluate("matthieu.startAutomatisms({ skill: 'au-tau' })")
    page.evaluate("matthieu.showExercise(matthieu.getExercise('au-tau-01#3'))")
    page.fill(".inp", "-40")
    page.keyboard.press("Enter")
    is_correct = page.evaluate("helpers.get('series').answer.isCorrect")
    is_apart = page.evaluate("helpers.get('isTypingMode') === false")
    check("automatisme tapé : une ligne, Entrée valide", is_correct and is_apart)


def test_theme(browser, check):
    """Ouvre chaque thème, puis s'entraîne sur un savoir-faire.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tab(page, "automatisms")
    count = page.locator(".theme").count()
    widths = []
    for index in range(count):
        page.locator(".theme").nth(index).click()
        widths.append(get_page_width(page))
        press(page, "Tous les thèmes")
    page.click("[data-theme=statistiques]")
    page.click("[data-skill=au-box]")
    is_started = page.evaluate("helpers.get('series').exercise.skill === 'au-box'")
    has_figure = page.locator("svg.chart").count() == 1
    check(
        "thèmes entiers à 320 px, et séance sur un savoir-faire",
        count == 10 and max(widths) <= 320 and is_started and has_figure,
        [count, widths, is_started, has_figure],
    )
