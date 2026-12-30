"""Séance du jour et premiers pas.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import find_button, get_page_width, open_tab, press, read_card

CURRENT_STEP = """
    (() => {
        const { steps, position } = helpers.get('daily');
        return JSON.stringify(steps[position]) + position;
    })()
"""


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_session(browser, check)
    test_welcome(browser, check)
    test_welcome_variants(browser, check)


def test_session(browser, check):
    """Joue une séance entière.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    is_home = page.evaluate("matthieu.isCurrentScreen('home')")
    check("l'accueil propose la séance", is_home and "trois formes" in read_card(page))
    sheet = page.evaluate("helpers.get('daily').sheetId")
    page.reload()
    is_stable = page.evaluate("helpers.get('daily').sheetId") == sheet
    check("séance annoncée stable au rechargement", is_stable)
    press(page, "Programme")
    plan = read_card(page)
    is_planned = all(x in plan for x in ("fiche de cours", "exercices", "problème guidé"))
    check("programme : cours, exercices, problème", is_planned, plan)
    press(page, "Commencer")
    is_lesson = page.is_visible("m-exercise-lesson .idea")
    press(page, "C’est lu")
    is_read = page.evaluate("helpers.get('readSheets').formes") == 1
    check("cours présenté avant les exercices, puis retenu comme lu", is_lesson and is_read)
    for index in range(4):
        page.evaluate("(isCorrect) => helpers.answer(isCorrect)", index % 2 == 0)
    step = page.evaluate(CURRENT_STEP)
    question = page.inner_text(".card .q")
    open_tab(page, "tests")
    open_tab(page, "home")
    press(page, "Reprendre")
    is_same_after_tab = page.evaluate(CURRENT_STEP) == step
    page.reload()
    press(page, "Reprendre")
    is_same_after_reload = page.evaluate(CURRENT_STEP) == step
    has_same_numbers = page.inner_text(".card .q") == question
    check(
        "séance reprise au même endroit, avec les mêmes nombres",
        is_same_after_tab and is_same_after_reload and has_same_numbers,
    )
    while page.evaluate("helpers.answer(true)"):
        pass
    is_finished = page.evaluate("""
        (() => {
            const { isDone, position, steps, answered } = helpers.get('daily');
            return matthieu.isCurrentScreen('dailyResult') && isDone &&
                position === steps.length && answered >= 10;
        })()
    """)
    check("séance menée à son terme", is_finished and "À retenir" in read_card(page))
    page.reload()
    check("séance terminée retenue", "bravo" in read_card(page))


def test_welcome(browser, check):
    """Suit les premiers pas jusqu'à l'accueil.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(is_first_visit=True)
    is_greeted = "je suis Matthieu" in read_card(page)
    page.click("[data-value=methodes]")
    press(page, "Suivant")
    page.click("[data-value=courte]")
    press(page, "Suivant")
    page.fill(".inp", "(1+√5)/2")
    is_previewed = page.locator(".preview .frac .root").count() == 1
    press(page, "Suivant")
    press(page, "C’est parti")
    is_applied = page.evaluate("""
        helpers.get('daily').level === 'methodes' &&
        helpers.get('dailySettings').size === 'courte' && helpers.find('.hday') !== null
    """)
    check("premiers pas : niveau, durée et saisie", is_greeted and is_previewed and is_applied)
    page.reload()
    check("premiers pas montrés une seule fois", page.is_visible(".hday"))


def test_welcome_variants(browser, check):
    """Vérifie le test de niveau, les utilisateurs existants et les petits écrans.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(is_first_visit=True)
    page.click("[data-value='?']")
    for _ in range(3):
        press(page, "Suivant")
    find_button(page, "Faire le test").click()
    is_testing = page.evaluate("""
        helpers.get('series').kind === 'test' && helpers.get('runningTest').level === 'all'
    """)
    check("premiers pas : test de niveau si l'on ne sait pas", is_testing)
    page = browser.open({"matthieu.journal": '{"2026-01-01":[5,4]}'}, is_first_visit=True)
    check("premiers pas absents si l'on a déjà travaillé", page.is_visible(".hday"))
    page = browser.open(width=320, is_first_visit=True)
    widths = []
    for step in range(4):
        page.evaluate("(step) => matthieu.navigate('welcome', { step })", step)
        widths.append(get_page_width(page))
    check("premiers pas entiers à 320 px", max(widths) <= 320, widths)
