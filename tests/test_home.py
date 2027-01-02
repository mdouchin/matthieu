"""Accueil, révisions du jour et premiers pas.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import answer_dialog, get_page_width, open_tab, press, read_card

# répond à une fiche entière, comme si c'était il y a cinq jours
LEARN_IN_THE_PAST = """
    (() => {
        const { EXERCISES, recordAnswer, store } = matthieu;
        EXERCISES.filter(({ skill }) => ['sd-for', 'sd-cou'].includes(skill)).forEach(
            (exercise) => recordAnswer(exercise, exercise.skill === 'sd-for'),
        );
        store.update('progress', (progress) => {
            for (const entry of Object.values(progress)) {
                entry.seenAt -= 5 * 24 * 3600 * 1000;
                entry.dueAt -= 5 * 24 * 3600 * 1000;
            }
        });
    })()
"""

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
    test_chapters(browser, check)
    test_reviews(browser, check)
    test_advice(browser, check)
    test_welcome(browser, check)
    test_demo(browser, check)
    test_skill_panels(browser, check)


def test_chapters(browser, check):
    """Ouvre un chapitre depuis l'accueil, puis revient.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    rows = page.locator(".chrow").count()
    text = read_card(page)
    is_listed = rows == page.evaluate("matthieu.READY_CHAPTERS.length") and all(
        x in text for x in ("14 leçons", "Leçon 1 · ", "Le taux de variation")
    )
    is_calm = "À revoir" not in text and page.locator(".hrow").count() == 1
    check(
        "accueil : les chapitres, sans rien à revoir au début, entier à 320 px",
        is_listed and is_calm and get_page_width(page) <= 320,
        [rows, text],
    )
    page.click("[data-chapter=derivation]")
    is_open = page.inner_text(".here-card h2") == "Dérivation"
    tab = page.get_attribute(".nav [aria-current]", "data-tab")
    press(page, "‹ Chapitres")
    is_home = page.evaluate("matthieu.isCurrentScreen('home')")
    page.evaluate("helpers.showExercise('sd-equ-01')")
    page.click(".home-link")
    answer_dialog(page)
    is_home_again = page.evaluate("matthieu.isCurrentScreen('home')")
    check(
        "un chapitre ouvre son parcours, puis retour à la liste",
        is_open and tab == "home" and is_home and is_home_again,
        [is_open, tab, is_home, is_home_again],
    )


def test_reviews(browser, check):
    """Joue une série de révisions, interrompue puis reprise.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate(LEARN_IN_THE_PAST)
    page.reload()
    is_offered = "À revoir aujourd’hui" in read_card(page)
    press(page, "À revoir")
    for index in range(3):
        page.evaluate("(isCorrect) => helpers.answer(isCorrect)", index > 0)
    step = page.evaluate(CURRENT_STEP)
    question = page.inner_text(".card .q")
    page.reload()
    press(page, "Finir les révisions")
    is_same = page.evaluate(CURRENT_STEP) == step
    has_same_numbers = page.inner_text(".card .q") == question
    check(
        "révisions reprises au même endroit, avec les mêmes nombres",
        is_offered and is_same and has_same_numbers,
        [is_offered, is_same, has_same_numbers],
    )
    while page.evaluate("helpers.answer(true)"):
        pass
    text = read_card(page)
    is_finished = page.evaluate("""
        (() => {
            const { isDone, answered } = helpers.get('daily');
            return matthieu.isCurrentScreen('reviewResult') && isDone && answered === 10;
        })()
    """)
    check("révisions menées à leur terme", is_finished and "À retenir" in text, text[:200])
    while page.locator("[data-action=startAgain]").count():
        press(page, "Continuer")
        while page.evaluate("helpers.answer(true)"):
            pass
    press(page, "Voir les chapitres")
    check("plus rien à revoir : la ligne disparaît", "revoir" not in read_card(page))


def test_advice(browser, check):
    """Vérifie la série à reprendre, et le point faible sur l'écran « Progrès ».

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=360)
    page.evaluate(LEARN_IN_THE_PAST)
    page.evaluate("matthieu.startFilteredSeries({ skill: ['sd-can'] })")
    open_tab(page, "home")
    press(page, "Reprendre ma série")
    is_resumed = page.evaluate("matthieu.isCurrentScreen('training')")
    open_tab(page, "progress")
    press(page, "À renforcer")
    is_sheet = page.evaluate("matthieu.isCurrentScreen('sheet')")
    check("série à reprendre, et fiche conseillée dans Progrès", is_resumed and is_sheet)


def test_welcome(browser, check):
    """Suit les premiers pas jusqu'à l'accueil, les passe, et vérifie les petits écrans.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(is_first_visit=True)
    is_greeted = "je suis Matthieu" in read_card(page)
    press(page, "Suivant")
    press(page, "Suivant")
    page.fill(".inp", "(1+√5)/2")
    is_previewed = page.locator(".preview .frac .root").count() == 1
    press(page, "Suivant")
    press(page, "C’est parti")
    is_home = page.is_visible(".chrow")
    check("premiers pas : présentation et saisie", is_greeted and is_previewed and is_home)
    page.reload()
    check("premiers pas montrés une seule fois", page.is_visible(".chrow"))
    page = browser.open(is_first_visit=True)
    press(page, "Passer")
    check("premiers pas que l'on peut passer", page.is_visible(".chrow"))
    page = browser.open({"matthieu.journal": '{"2026-01-01":[5,4]}'}, is_first_visit=True)
    check("premiers pas absents si l'on a déjà travaillé", page.is_visible(".chrow"))
    page = browser.open(width=320, is_first_visit=True)
    widths = []
    for step in range(4):
        page.evaluate("(step) => matthieu.navigate('welcome', { step })", step)
        widths.append(get_page_width(page))
    check("premiers pas entiers à 320 px", max(widths) <= 320, widths)


def test_demo(browser, check):
    """Ouvre l'exemple animé pendant un exercice, puis reprend sa réponse.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320, has_touch=True)
    page.evaluate("helpers.showExercise('sd-equ-04#1')")
    page.tap(".inp")
    page.tap(".kb [data-key=x]")
    page.tap("m-demo-link button")
    page.wait_for_function("document.querySelector('.demo img').naturalWidth > 0")
    page.wait_for_selector(".kb", state="detached")
    is_whole = page.evaluate("""
        (() => {
            const { top, bottom, left, right } = document
                .querySelector('.demo [data-action=close]')
                .getBoundingClientRect();
            return top > 300 && bottom <= innerHeight && left >= 0 && right <= innerWidth;
        })()
    """)
    page.tap(".demo [data-action=close]")
    is_closed = page.locator(".demo").count() == 0
    is_kept = page.input_value(".inp") == "x"
    page.evaluate("matthieu.navigate('settings')")
    press(page, "Comment écrire une réponse")
    is_open = page.is_visible(".demo img")
    page.keyboard.press("Escape")
    is_closed = is_closed and page.locator(".demo").count() == 0
    check(
        "exemple animé : ouvert pendant un exercice, sans perdre la réponse",
        is_whole and is_closed and is_kept and is_open,
        [is_whole, is_closed, is_kept, is_open],
    )


def test_skill_panels(browser, check):
    """Ouvre un chapitre dans les progrès, travaille une compétence, et revient.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    page.evaluate("""
        matthieu.EXERCISES.filter(({ skill }) => skill === 'sd-can').forEach((exercise) => {
            matthieu.recordAnswer(exercise, true);
            helpers.get('progress')[exercise.id].box = 3;
        })
    """)
    open_tab(page, "progress")
    count = page.evaluate("matthieu.EXERCISES.filter(({ skill }) => skill === 'sd-can').length")
    is_closed = page.locator(".fold [data-skill]:visible").count() == 0
    panel = page.locator(".fold", has=page.locator("[data-skill=sd-can]"))
    totals = [panel.locator(name).inner_text() for name in ("summary .mv", ".total .mv >> nth=0")]
    panel.locator("summary").click()
    width = get_page_width(page)
    page.click("[data-skill=sd-can]")
    is_started = page.evaluate("helpers.get('series').exercise.skill === 'sd-can'")
    open_tab(page, "progress")
    is_kept = page.locator("[data-skill=sd-can]").is_visible()
    has_total = f"· {count} sur" in totals[0]
    check(
        "progrès par compétence : volets fermés, total du chapitre, volet gardé ouvert",
        is_closed and has_total and is_started and is_kept and width <= 320,
        [is_closed, totals, count, is_started, is_kept, width],
    )
