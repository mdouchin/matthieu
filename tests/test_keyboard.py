"""Vérifie le clavier de l'application, sur un téléphone.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import get_page_width, press, read_card


def run(browser, check):
    """Lance les vérifications.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_formula(browser, check)
    test_table(browser, check)
    test_choice(browser, check)
    test_text(browser, check)
    test_line(browser, check)
    test_two_solutions(browser, check)
    test_sequence(browser, check)
    test_trigonometry(browser, check)


def tap_keys(page, *keys):
    """Touche des signes du clavier de l'application.

    @param page: Page.
    @param keys: Signes.
    @return: Rien.
    """
    for key in keys:
        page.tap(f'.kb [data-key="{key}"]')


def tap_action(page, action):
    """Touche une commande du clavier de l'application.

    @param page: Page.
    @param action: Nom de l'action.
    @return: Rien.
    """
    page.tap(f".kb [data-action={action}]")


def test_formula(browser, check):
    """Résout une équation sans le clavier du téléphone.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('sd-equ-04#1')")  # solutions -6 et -1
    page.wait_for_selector(".kb")
    is_alone = page.get_attribute(".inp", "inputmode") == "none" and not page.is_visible(".nav")
    has_no_double = page.locator(".keys:visible, .card .next:visible").count() == 0
    tap_keys(page, "x1", "=", "−", "6", "6")
    tap_action(page, "erase")
    tap_action(page, "goNext")
    tap_keys(page, "x2", "−", "1")
    tap_action(page, "moveLeft")
    tap_action(page, "moveLeft")
    tap_keys(page, "=")
    is_written = page.input_value(".inp") == "x2=−1"
    is_seen = page.evaluate("""
        helpers.find('.preview').getBoundingClientRect().bottom <=
            document.querySelector('.kb').getBoundingClientRect().top
    """)
    width = get_page_width(page)
    tap_action(page, "submit")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    is_closed = page.locator(".kb").count() == 0 and page.is_visible(".nav")
    check(
        "clavier de l'application : seul à l'écran, écrit, efface, valide et se ferme",
        is_alone
        and has_no_double
        and is_written
        and is_seen
        and is_correct
        and is_closed
        and width <= 320,
        [is_alone, has_no_double, is_written, is_seen, is_correct, is_closed, width],
    )


def test_table(browser, check):
    """Remplit un tableau de variations, case après case.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(has_touch=True)
    page.evaluate("helpers.showExercise('sd-var-10#1')")
    is_readable = page.locator(".kb").count() == 0  # l'énoncé se lit d'abord en entier
    page.tap(".cell >> nth=0")
    tap_keys(page, "0")
    tap_action(page, "goNext")
    tap_keys(page, "3")
    page.tap("[data-action=turnArrow] >> nth=0")
    page.wait_for_timeout(300)
    is_open = page.locator(".kb").count() == 1
    values = page.evaluate("[...document.querySelectorAll('.cell')].map(({ value }) => value)")
    check(
        "clavier de l'application : tableau de variations, case suivante et flèches",
        is_readable and is_open and values[:3] == ["0", "3", ""],
        [is_readable, is_open, values],
    )


def test_trigonometry(browser, check):
    """Écrit un cosinus et des angles avec les touches du chapitre.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('tr-ass-02#2')")  # cos(π + x)
    page.tap(".inp")
    tap_keys(page, "−", "cos(", "x", ")")
    tap_action(page, "submit")
    is_simplified = page.evaluate("helpers.get('series').score") == 1
    page.evaluate("helpers.showExercise('tr-equ-01#1')")  # solutions -2π/3 et 2π/3
    page.tap(".inp")
    tap_keys(page, "x", "=", "−", "2", "π", "/", "3", "ou", "x", "=", "2", "π", "/", "3")
    width = get_page_width(page)
    tap_action(page, "submit")
    is_solved = page.evaluate("helpers.get('series').score") == 1
    page.evaluate("helpers.showExercise('tr-cou-04#1')")
    page.tap(".cell >> nth=1")
    tap_keys(page, "π", "/", "2")
    is_in_table = page.input_value(".cell >> nth=1") == "π/2"
    check(
        "clavier de l'application : π et cos(, dans une réponse et dans un tableau",
        is_simplified and is_solved and is_in_table and width <= 320,
        [is_simplified, is_solved, is_in_table, width],
    )


def test_choice(browser, check):
    """Passe au clavier du téléphone et revient ; un ordinateur garde ses touches.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(has_touch=True)
    page.evaluate("helpers.showExercise(`${matthieu.FORMULAS[0].id}#3`)")  # à écrire en entier
    page.tap(".inp")
    tap_action(page, "openPhoneKeyboard")
    is_phone = page.get_attribute(".inp", "inputmode") is None and page.is_visible(".keys")
    page.reload()
    is_kept = page.evaluate("helpers.get('usesPhoneKeyboard')") is True
    page.evaluate("helpers.showExercise('sd-can-03#1')")
    press(page, "Clavier de maths")
    page.wait_for_selector(".kb")
    is_back = "Valider" in page.inner_text(".kb")
    page = browser.open()
    page.evaluate("helpers.showExercise('sd-can-03#1')")
    is_desktop_same = page.is_visible(".keys") and page.locator(".kb").count() == 0
    has_no_link = "Clavier de maths" not in read_card(page)
    check(
        "clavier du téléphone au choix, retenu, et rien ne change sur ordinateur",
        is_phone and is_kept and is_back and is_desktop_same and has_no_link,
        [is_phone, is_kept, is_back, is_desktop_same, has_no_link],
    )


def test_line(browser, check):
    """Cherche b dans y = ax + b, une ligne après l'autre, avec les touches de l'exercice.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('bi-de-02#3')")
    page.tap(".inp")  # énoncé long : le clavier attend ce geste
    page.wait_for_selector(".kb")
    tap_keys(page, "y", "=", "a", "x", "+", "b")
    tap_action(page, "goNext")
    tap_keys(page, "b", "=", "9", "9")
    tap_action(page, "submit")
    is_warned = "Cette ligne donne b" in read_card(page)
    is_open = page.evaluate("helpers.get('series').phase") == "question"
    page.fill(".inp", page.evaluate("helpers.get('series').exercise.questions[0].options[0]"))
    tap_action(page, "submit")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    check(
        "clavier : y = ax + b, puis b validé trop tôt sans pénalité",
        is_warned and is_open and is_correct,
        [is_warned, is_open, is_correct],
    )


def test_two_solutions(browser, check):
    """Valide une seule solution, est prévenu, puis ajoute la seconde avec « ou ».

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('sd-equ-04#1')")  # solutions -6 et -1
    page.tap(".inp")
    order = page.evaluate(
        "[...document.querySelectorAll('.kb .end button')].map((x) => x.dataset.action)"
    )
    tap_keys(page, "x", "=", "−", "6")
    tap_action(page, "submit")
    is_warned = "une seule solution" in read_card(page)
    is_seen = page.evaluate("""
        document.querySelector('.advice').getBoundingClientRect().bottom <=
            document.querySelector('.kb').getBoundingClientRect().top
    """)
    tap_keys(page, "ou")
    tap_action(page, "erase")
    is_erased = page.input_value(".inp") == "x=−6"
    tap_keys(page, "ou", "x", "=", "−", "1")
    tap_action(page, "submit")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    page.evaluate("helpers.showExercise('sd-equ-04#1')")
    page.tap(".inp")
    tap_keys(page, "6")
    tap_action(page, "submit")
    tap_action(page, "submit")
    is_wrong = page.evaluate("helpers.get('series').phase") == "corrected"
    check(
        "clavier : Entrée à droite, une seule solution confirmée, la seconde avec « ou »",
        order == ["giveUp", "submit", "goNext"]
        and is_warned
        and is_seen
        and is_erased
        and is_correct
        and is_wrong,
        [order, is_warned, is_seen, is_erased, is_correct, is_wrong],
    )


def test_text(browser, check):
    """Écrit une phrase au clavier du téléphone, puis finit au clavier de maths.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('sd-equ-04#1')")  # solutions -6 et -1
    page.tap(".inp")
    tap_action(page, "writeText")
    is_phone = page.get_attribute(".inp", "inputmode") is None
    is_free = page.locator(".kb").count() == 0
    page.keyboard.type("On calcule Δ = 25")
    page.keyboard.press("Enter")
    page.wait_for_selector(".kb")
    is_back = page.get_attribute(".inp", "inputmode") == "none"
    line = page.inner_text(".work li")
    tap_action(page, "writeText")
    page.keyboard.type("Les solutions sont ")
    press(page, "Clavier de maths")
    page.wait_for_selector(".kb")
    tap_keys(page, "−", "6", "ou", "−", "1")
    width = get_page_width(page)
    tap_action(page, "submit")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    check(
        "phrases : clavier du téléphone le temps d'une ligne, réponse lue à la fin",
        is_phone and is_free and is_back and "On calcule" in line and width <= 320 and is_correct,
        [is_phone, is_free, is_back, line, width, is_correct],
    )


def test_sequence(browser, check):
    """Écrit une relation de récurrence, avec une touche par terme.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('su-mod-02#3')")  # hausse de 9 % par an
    page.tap(".inp")  # l'énoncé est long : le clavier attend que l'on touche le champ
    page.wait_for_selector(".kb")
    tap_keys(page, "u_(n+1)")
    tap_action(page, "erase")
    is_erased = page.input_value(".inp") == ""
    tap_keys(page, "u_(n+1)", "=", "1", ",", "0", "9", "u_n")
    is_previewed = "1,09" in page.inner_text(".preview")
    has_one_letter = page.locator('.kb [data-key="n"]').count() == 1
    width = get_page_width(page)
    tap_action(page, "submit")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    check(
        "suite : touches uₙ₊₁ et uₙ, effacées d'un coup, réponse juste",
        is_erased and is_previewed and has_one_letter and is_correct and width <= 320,
        [is_erased, is_previewed, has_one_letter, is_correct, width],
    )
