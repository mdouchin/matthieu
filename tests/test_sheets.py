"""Fiches de cours et signalement d'une erreur.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import open_tab, press, start_series


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_menu(browser, check)
    test_links(browser, check)
    test_random_sheet(browser, check)
    test_widths(browser, check)
    test_report(browser, check)


def test_menu(browser, check):
    """Vérifie le menu, la recherche et l'entraînement sur une fiche.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_tab(page, "sheets")
    tiles = page.locator(".tilef")
    total = tiles.count()
    are_announced = "Suites numériques" in page.inner_text("m-sheet-menu")
    page.click(".lvf [data-value=methodes]")
    levels = set(page.locator(".tilef .lvb").all_inner_texts())
    is_filtered = levels == {"Méthodes"} and 0 < tiles.count() < total
    page.click(".lvf [data-value='']")
    page.fill("[type=search]", "discriminant")
    is_found = 0 < tiles.count() < total and page.locator("[data-sheet=delta]").count() == 1
    check(
        "menu des fiches : niveaux, recherche et chapitres à venir",
        is_filtered and is_found and are_announced,
        [is_filtered, is_found, are_announced],
    )
    page.click("[data-sheet=delta]")
    press(page, "M’entraîner")
    is_practising = page.evaluate("""
        helpers.get('series').kind === 'practice' && matthieu.isCurrentScreen('training') &&
        helpers.get('series').exercise.sheet === 'delta'
    """)
    check("fiche : exercices liés", is_practising)


def test_links(browser, check):
    """Ouvre une fiche depuis une correction, puis revient à la série.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    start_series(page, skill=["sd-can"])
    page.click("[data-action=giveUp]")
    page.click(".flink")
    is_opened = page.evaluate("helpers.get('route').options.id") == "canonique"
    press(page, "Retour à ma série")
    is_back = page.evaluate("""
        matthieu.isCurrentScreen('training') && helpers.get('series').position === 1 &&
        helpers.get('series').phase === 'question'
    """)
    check("fiche ouverte depuis une correction, puis retour", is_opened and is_back)
    open_tab(page, "sheets")
    read_count = page.evaluate(
        "Object.keys(JSON.parse(localStorage['matthieu.readSheets'])).length"
    )
    check("fiche retenue comme lue, et rouverte par l'onglet", read_count == 1, read_count)


def test_random_sheet(browser, check):
    """Vérifie le bouton « Une fiche au hasard ».

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("""
        (() => {
            const read = matthieu.SHEETS.filter(({ id }) => !['signe', 'somme'].includes(id));
            const readSheets = Object.fromEntries(read.map((sheet) => [sheet.id, 1]));
            matthieu.store.set('readSheets', readSheets);
            matthieu.store.patch('sheetBrowser', { level: 'methodes' });
            matthieu.navigate('sheets');
        })()
    """)
    opened = []
    is_visible = True
    for _ in range(2):
        box = page.locator(".lucky").bounding_box()
        is_visible = is_visible and box["y"] >= 0 and box["y"] + box["height"] <= 780
        page.click(".lucky")
        opened.append(page.evaluate("helpers.get('route').options.id"))
    is_correct = is_visible and set(opened) == {"signe", "somme"}
    check("fiche au hasard : visible, non lues d'abord", is_correct, opened)


def test_widths(browser, check):
    """Vérifie que les fiches et leurs tableaux tiennent sur un téléphone.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    for width in (320, 375):
        page = browser.open(width=width)
        too_wide = page.evaluate(
            """(width) => matthieu.SHEETS.map((sheet) => sheet.id).filter((id) => {
                matthieu.navigate('sheet', { id });
                const tables = [...document.querySelectorAll('.scrollx')];
                return document.documentElement.scrollWidth > width ||
                    tables.some((table) => table.scrollWidth > table.clientWidth + 1);
            })""",
            width,
        )
        check(f"fiches et tableaux entiers à {width} px", not too_wide, too_wide)


def test_report(browser, check):
    """Signale une erreur depuis une correction.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("helpers.showExercise('sd-equ-04#5')")
    page.fill(".inp", "123")
    page.keyboard.press("Enter")
    press(page, "Signaler une erreur")
    page.fill(".report textarea", "Réponse à accepter")
    is_uncovered = not page.is_visible(".float")
    message = page.evaluate("""
        document.querySelector('m-report-form').composeMessage('Réponse à accepter')
    """)
    expected = ["sd-equ-04#5", "Résolvez", "Réponse attendue", "Ma réponse : 123", "Matthieu"]
    is_complete = all(text in message for text in expected)
    check("signalement : message complet", is_complete and is_uncovered, message)
