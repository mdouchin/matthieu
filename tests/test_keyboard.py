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
    page.evaluate("helpers.showExercise('sd-pro-9#1')")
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


def test_choice(browser, check):
    """Passe au clavier du téléphone et revient ; un ordinateur garde ses touches.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(has_touch=True)
    page.evaluate("helpers.showExercise('sd-can-03#1')")
    page.tap(".inp")
    tap_keys(page, "x")
    tap_action(page, "openPhoneKeyboard")
    is_phone = page.get_attribute(".inp", "inputmode") is None and page.is_visible(".keys")
    page.reload()
    is_kept = page.evaluate("helpers.get('usesPhoneKeyboard')") is True
    page.evaluate("helpers.showExercise('sd-can-03#1')")
    press(page, "Clavier de l’application")
    page.wait_for_selector(".kb")
    is_back = "Valider" in page.inner_text(".kb")
    page = browser.open()
    page.evaluate("helpers.showExercise('sd-can-03#1')")
    is_desktop_same = page.is_visible(".keys") and page.locator(".kb").count() == 0
    has_no_link = "Clavier de l’application" not in read_card(page)
    check(
        "clavier du téléphone au choix, retenu, et rien ne change sur ordinateur",
        is_phone and is_kept and is_back and is_desktop_same and has_no_link,
        [is_phone, is_kept, is_back, is_desktop_same, has_no_link],
    )
