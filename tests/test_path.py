"""Parcours : étapes d'une leçon, mini-test, reprise de ce qui manque, bilan de départ.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import get_page_width, open_tab, press, read_card


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_lesson(browser, check)
    test_skip(browser, check)
    test_gap(browser, check)
    test_formula(browser, check)
    test_check(browser, check)


def answer_all(page, is_correct):
    """Répond à toute la série, par l'interface si la réponse est juste.

    @param page: Page.
    @param is_correct: Vrai pour répondre juste.
    @return: Rien.
    """
    while page.evaluate("(isCorrect) => helpers.answer(isCorrect)", is_correct):
        pass


def test_lesson(browser, check):
    """Lit une leçon, puis valide ses formules et passe à la suite.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tab(page, "path")
    page.click("[data-step=read]")
    press(page, "Étape suivante : Formules")
    answer_all(page, True)
    has_passed = "étape acquise" in read_card(page)
    press(page, "Voir le parcours")
    marks = page.locator("[sheet=formes] .pmark.st-done").count()
    is_next = page.inner_text(".pstep.now b >> nth=0") == "Appliquer"
    check("parcours : lire, formules, puis appliquer", has_passed and marks == 2 and is_next)
    check("parcours entier à 320 px", get_page_width(page) <= 320)
    page.reload()
    open_tab(page, "path")
    check("parcours retenu", page.locator("[sheet=formes] .pmark.st-done").count() == 2)


def test_skip(browser, check):
    """Saute des étapes en réussissant le mini-test.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_tab(page, "path")
    page.click("[data-step=solve]")
    is_stopped = "il reste" in read_card(page)
    press(page, "Passer le mini-test")
    page.evaluate("helpers.answer(false)")
    answer_all(page, True)
    is_refused = "À reprendre" in read_card(page)
    open_tab(page, "path")
    page.click("[data-step=solve]")
    press(page, "Passer le mini-test")
    answer_all(page, True)
    is_accepted = "Mini-test réussi" in read_card(page)
    press(page, "Étape suivante : Problèmes")
    is_solving = page.evaluate("helpers.get('series').path.stepKey") == "solve"
    check(
        "mini-test : arrêté, refusé après une erreur, accepté sans faute",
        is_stopped and is_refused and is_accepted and is_solving,
        [is_stopped, is_refused, is_accepted, is_solving],
    )


def test_gap(browser, check):
    """Se trompe partout : l'application renvoie vers les formules.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("matthieu.startStep('delta', 'apply')")
    answer_all(page, False)
    is_found = "À reprendre : Formules" in read_card(page)
    press(page, "Reprendre")
    is_opened = page.evaluate("helpers.get('series').exercise.type") == "formula"
    check("erreurs : l'étape qui manque est nommée et s'ouvre", is_found and is_opened)


def test_formula(browser, check):
    """Tape une formule : parenthèses oubliées, puis réponse juste avec Entrée.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("helpers.showExercise('fo-sd-07#3')")
    page.fill(".inp", "-b/2a")
    page.keyboard.press("Enter")
    is_advised = "parenthèses" in read_card(page)
    is_open = page.evaluate("helpers.get('series').phase") == "question"
    page.fill(".inp", "-b/(2a)")
    page.keyboard.press("Enter")
    is_correct = page.evaluate("helpers.get('series').answer.isCorrect")
    check(
        "formule tapée : conseil sans pénalité, puis juste",
        is_advised and is_open and is_correct,
        [is_advised, is_open, is_correct],
    )


def test_check(browser, check):
    """Fait le bilan de départ d'un chapitre.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    press(page, "Suis-je prêt")
    page.evaluate("helpers.answer(false)")
    answer_all(page, True)
    has_result = "5 sur 6" in read_card(page)
    open_tab(page, "path")
    is_listed = "Développer un produit" in page.inner_text("m-path-check")
    check("bilan de départ : résultat et notion à revoir", has_result and is_listed)
