"""Affichage : largeur, thème, clavier et écran « À propos ».

@author Michaël Douchin
@date 2026-12-28
@license GPL-3.0-or-later
"""

from browser import get_page_width, open_settings, open_tab, press, read_card, start_series

SCREENS = ["home", "path", "choose", "sheets", "tests", "progress", "settings", "backup", "about"]


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_about(browser, check)
    test_keyboard(browser, check)
    test_widths(browser, check)
    test_navigation(browser, check)
    test_theme(browser, check)
    test_floating_button(browser, check)


def test_about(browser, check):
    """Vérifie les mentions de l'écran « À propos ».

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_settings(page)
    press(page, "À propos")
    text = read_card(page)
    version = page.evaluate("matthieu.APP_INFO.version")
    mentions = [
        "Matthieu",
        version,
        "Michaël Douchin",
        "GPL",
        "CC BY-SA",
        "Nunito",
        "programme officiel",
    ]
    check("à propos : version, auteur, licences", all(x in text for x in mentions), text[:200])


def test_keyboard(browser, check):
    """Répond au clavier, sans la souris.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    start_series(page, skill=["sd-log"])
    page.keyboard.press("2")
    is_answered = page.evaluate("helpers.get('series').phase") == "corrected"
    page.keyboard.press("Enter")
    is_next = page.evaluate("""
        helpers.get('series').phase === 'question' && helpers.get('series').position === 1
    """)
    check("clavier : un chiffre pour répondre, Entrée pour continuer", is_answered and is_next)


def test_widths(browser, check):
    """Vérifie que rien ne dépasse, du petit téléphone à l'ordinateur.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    for width in (320, 900):
        page = browser.open(width=width)
        widths = []
        for screen in SCREENS:
            page.evaluate("(screen) => matthieu.navigate(screen)", screen)
            widths.append(get_page_width(page))
        start_series(page)
        widths.append(get_page_width(page))
        check(f"rien ne déborde à {width} px", max(widths) <= width, widths)


def test_navigation(browser, check):
    """Vérifie la place du menu et l'onglet actif selon la série.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    is_low = "document.querySelector('.nav').getBoundingClientRect().top > 300"
    is_on_phone = browser.open(width=360).evaluate(is_low)
    is_on_computer = browser.open(width=900).evaluate(is_low)
    check("menu en bas sur téléphone, en haut sinon", is_on_phone and not is_on_computer)
    page = browser.open(width=360)
    open_tab(page, "choose")
    tabs = []
    for name in ("Problèmes", "Démonstrations", "Graphiques"):
        press(page, name)
        tabs.append(page.get_attribute(".nav [aria-current]", "data-tab"))
        open_tab(page, "choose")
    open_tab(page, "home")
    is_home = page.evaluate("matthieu.isCurrentScreen('home')")
    check(
        "activités sous « S'entraîner », accueil à part", set(tabs) == {"choose"} and is_home, tabs
    )


def test_theme(browser, check):
    """Change de thème, puis vérifie que le choix est retenu.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    is_dark = "document.documentElement.classList.contains('dark')"
    page = browser.open(width=320)
    states = [page.evaluate(is_dark)]
    page.evaluate("helpers.showExercise('sd-log-02')")
    page.click("m-theme-button button")
    states.append(page.evaluate(is_dark))
    page.reload()
    states.append(page.evaluate(is_dark))
    open_settings(page)
    for name in ("Clair", "Sombre", "Auto"):
        press(page, name)
        states.append(page.evaluate(is_dark))
    expected = [False, True, True, False, True, False]
    check("thème : bouton pendant un exercice, puis réglages", states == expected, states)
    start_series(page, skill=["sd-log"])
    check("bandeau à 320 px", get_page_width(page) <= 320, get_page_width(page))


def test_floating_button(browser, check):
    """Vérifie que le bouton pour continuer ne bouge pas et ne cache rien.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=360)
    measure = """
        (() => {
            const button = document.querySelector('.float');
            const { top, width } = button.getBoundingClientRect();
            const under = button.nextElementSibling;
            const content = button.previousElementSibling.getBoundingClientRect();
            const links = [...under.querySelectorAll('button')];
            const isFree = content.bottom <= top && links.every(
                (link) => link.getBoundingClientRect().bottom <= top);
            return [Math.round(top), width >= content.width - 1, isFree];
        })()
    """
    places = {}
    for exercise_id in ("sd-equ-01", "sd-log-02", "sd-cou-01", "sd-exp-02", "sd-dem-1"):
        page.evaluate(
            """(id) => {
                helpers.showExercise(id);
                matthieu.answerQuestion({ isCorrect: false, details: '<div>Explication</div>' });
            }""",
            exercise_id,
        )
        page.wait_for_timeout(600)
        places[exercise_id] = page.evaluate(measure)
    is_fixed = len({tuple(place) for place in places.values()}) == 1
    is_free = all(place[1] and place[2] for place in places.values())
    check("bouton pour continuer : même endroit, rien de caché", is_fixed and is_free, places)
