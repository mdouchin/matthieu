"""Réglages : la roue du bandeau, et l'effet de chaque choix.

@author Michaël Douchin
@date 2027-01-01
@license GPL-3.0-or-later
"""

from browser import answer_dialog, open_settings, press


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_answers(browser, check)
    test_header(browser, check)
    test_fullscreen(browser, check)
    test_way_back(browser, check)


def test_answers(browser, check):
    """Change la façon de répondre et le clavier, puis vérifie un exercice.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    open_settings(page)
    page.click("[data-value='usesPhoneKeyboard:phone']")
    page.click("[data-value='isTypingAutomatisms:type']")
    is_focused = page.evaluate("document.activeElement.dataset.value") is not None
    page.evaluate("helpers.showExercise('sd-equ-04')")
    uses_phone = page.get_attribute(".inp", "inputmode") is None
    page.evaluate("matthieu.navigate('settings')")
    page.click("[data-value='isTypingMode:choose']")
    page.reload()
    page.evaluate("helpers.showExercise('sd-equ-04')")
    is_choosing = page.locator(".inp").count() == 0 and page.locator(".opt").count() > 1
    is_typing_drills = page.evaluate("matthieu.store.get('isTypingAutomatisms')") is True
    check(
        "réglages : réponses et clavier, retenus et suivis",
        is_focused and uses_phone and is_choosing and is_typing_drills,
        [is_focused, uses_phone, is_choosing, is_typing_drills],
    )
    computer = browser.open()
    open_settings(computer)
    is_hidden = computer.locator("[data-value^=usesPhoneKeyboard]").count() == 0
    check("réglages : pas de choix de clavier sur un ordinateur", is_hidden)


def test_header(browser, check):
    """Vérifie que la roue laisse la place au thème pendant un exercice ou un devoir.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    wheel, moon = page.locator("[data-action=toggleSettings]"), page.locator("m-theme-button")
    states = [(wheel.count(), moon.count())]
    page.evaluate("helpers.showExercise('sd-log-02')")
    states.append((wheel.count(), moon.count()))
    page.evaluate("matthieu.startExam('suites')")
    press(page, "Commencer")
    states.append((wheel.count(), moon.count()))
    page.click(".home-link")
    answer_dialog(page)
    states.append((wheel.count(), moon.count()))
    check(
        "bandeau : la roue partout, le thème pendant le travail",
        states == [(1, 0), (0, 1), (0, 1), (1, 0)],
        states,
    )


def test_fullscreen(browser, check):
    """Vérifie que le plein écran se règle en haut, et que le thème ouvre les réglages.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    button = page.locator(".bar m-fullscreen-button button")
    counts = [button.count()]
    open_settings(page)
    counts.append(button.count())
    first = page.locator("m-settings-screen button").first.get_attribute("data-value")
    button.click()
    page.wait_for_timeout(300)
    is_full = page.evaluate("Boolean(document.fullscreenElement)")
    counts.append(page.locator("[aria-label='Quitter le plein écran']").count())
    check(
        "plein écran : en haut de tous les écrans ; thème en tête des réglages",
        counts == [1, 1, 1] and is_full and first == "colorTheme:device",
        [counts, is_full, first],
    )


def test_way_back(browser, check):
    """Ouvre les réglages, change le thème, puis revient avec la roue.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    wheel = "[data-action=toggleSettings]"
    page.evaluate("matthieu.navigate('sheet', { id: 'canonique' })")
    title = page.inner_text("m-sheet-screen h2 >> nth=0")
    page.evaluate("scrollTo(0, 300)")
    page.evaluate(f"document.querySelector('{wheel}').click()")
    page.click("[data-value='colorTheme:dark']")
    page.click(wheel)
    page.wait_for_timeout(200)
    is_back = page.inner_text("m-sheet-screen h2 >> nth=0") == title
    height = page.evaluate("scrollY")
    page.evaluate("matthieu.navigate('progress')")
    page.click(wheel)
    press(page, "Sauvegarder ou restaurer")
    page.click(wheel)
    screen = page.evaluate("matthieu.store.get('route').screen")
    page.evaluate("matthieu.navigate('settings')")
    page.reload()
    page.evaluate("matthieu.navigate('settings')")
    page.click(wheel)
    fallback = page.evaluate("matthieu.store.get('route').screen")
    check(
        "roue : ramène à l'écran précédent, à la même hauteur ; à l'accueil sans précédent",
        is_back and abs(height - 300) < 5 and (screen, fallback) == ("progress", "home"),
        [is_back, height, screen, fallback],
    )
