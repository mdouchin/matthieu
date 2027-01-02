"""Fiches de cours.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import open_path, open_tab, press


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_menu(browser, check)
    test_basics(browser, check)
    test_panels(browser, check)
    test_links(browser, check)
    test_random_sheet(browser, check)
    test_widths(browser, check)


def test_menu(browser, check):
    """Vérifie le menu, la recherche et l'entraînement sur une fiche.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_path(page)
    press(page, "Fiches")
    tiles = page.locator(".tilef")
    total = tiles.count()
    are_announced = "Suites numériques" in page.inner_text("m-sheet-menu")
    page.click(".lvf [data-value=methodes]")
    levels = set(page.locator(".tilef .lvb").all_text_contents())
    is_filtered = levels == {"★★ Méthodes"} and 0 < tiles.count() < total
    page.click(".lvf [data-value='']")
    page.fill("[type=search]", '"><b id=intrus>')
    open_tab(page, "progress")
    open_path(page)
    press(page, "Fiches")
    is_escaped = page.locator("#intrus").count() == 0
    page.fill("[type=search]", "discriminant")
    is_found = 0 < tiles.count() < total and page.locator("[data-sheet=delta]").count() == 1
    check(
        "menu des fiches : niveaux, recherche et chapitres à venir",
        is_filtered and is_found and are_announced and is_escaped,
        [is_filtered, is_found, are_announced, is_escaped],
    )
    page.click("[data-sheet=delta]")
    press(page, "Étape suivante : Formules")
    is_practising = page.evaluate("""
        helpers.get('series').kind === 'path' && matthieu.isCurrentScreen('training') &&
        helpers.get('series').exercise.sheet === 'delta'
    """)
    check("fiche lue : étape suivante", is_practising)


def test_panels(browser, check):
    """Suit les volets des fiches depuis l'accueil, une recherche, puis un parcours.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    press(page, "Fiches de cours")
    total = page.evaluate("matthieu.READY_CHAPTERS.length")
    opened = page.locator("details.fold[open]")
    is_short = page.locator("details.fold").count() == total and opened.count() == 0
    page.click("summary >> text=Trigonométrie")
    page.click("[data-sheet=radian]")
    press(page, "Toutes les fiches")
    is_kept = opened.count() == 1 and page.is_visible("[data-sheet=radian]")
    page.fill("[type=search]", "discriminant")
    is_found = page.is_visible("[data-sheet=delta]")
    press(page, "Chapitres")
    is_home = page.evaluate("matthieu.isCurrentScreen('home')")
    open_path(page, "logique")
    press(page, "Fiches")
    is_chapter = opened.count() == 1 and page.is_visible("[data-sheet=lo-ensembles]")
    page.click("[data-sheet=lo-ensembles]")
    press(page, "Toutes les fiches")
    press(page, "Chapitres")
    check(
        "fiches repliées par chapitre, ouvertes par une recherche ou depuis un parcours",
        is_short and is_kept and is_found and is_home and is_chapter,
        [is_short, is_kept, is_found, is_home, is_chapter],
    )


def test_links(browser, check):
    """Ouvre une fiche depuis une correction, puis revient à la série.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("""
        const { startPractice, showExercise, getExercise } = matthieu;
        const exercises = ['sd-can-03#1', 'sd-can-05#1'].map(getExercise);
        startPractice(exercises, 'essai');
        showExercise(exercises[0]);
    """)
    page.click("[data-action=giveUp]")
    page.click(".flink")
    is_opened = page.evaluate("helpers.get('route').options.id") == "canonique"
    press(page, "Retour à ma série")
    is_back = page.evaluate("""
        matthieu.isCurrentScreen('training') && helpers.get('series').position === 1 &&
        helpers.get('series').phase === 'question'
    """)
    check("fiche ouverte depuis une correction, puis retour", is_opened and is_back)
    open_path(page)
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
    page = browser.open(width=320)
    previews = []
    for width in (320, 360, 390):
        menu = browser.open(width=width, has_touch=True)
        previews += menu.evaluate("""
            (() => {
                matthieu.navigate('sheets');
                document.querySelectorAll('details').forEach((panel) => { panel.open = true; });
                return [...document.querySelectorAll('.vig')]
                    .filter((tile) => tile.scrollWidth > tile.clientWidth || tile.clientHeight > 125)
                    .map((tile) => tile.closest('[data-sheet]').dataset.sheet);
            })()
        """)
    check("menu des fiches : vignettes entières, et pas trop hautes", not previews, previews)
    too_wide = page.evaluate("""
        matthieu.SHEETS.map((sheet) => sheet.id).filter((id) => {
            matthieu.navigate('sheet', { id });
            const tables = [...document.querySelectorAll('.scrollx')];
            return document.documentElement.scrollWidth > 320 ||
                tables.some((table) => table.scrollWidth > table.clientWidth + 1);
        })
    """)
    check("fiches et tableaux entiers à 320 px", not too_wide, too_wide)
    cut = page.evaluate("""
        matthieu.SHEETS.map((sheet) => sheet.id).filter((id) => {
            matthieu.navigate('sheet', { id });
            const isInside = (part, whole) => {
                const [inner, outer] = [part, whole].map((item) => item.getBoundingClientRect());
                return inner.left >= outer.left - 1 && inner.right <= outer.right + 1 &&
                    inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1;
            };
            const names = [...document.querySelectorAll('svg.figure text')];
            const links = [...document.querySelectorAll('.term-chain > *')];
            return names.some((name) => !isInside(name, name.closest('svg.figure'))) ||
                links.some((link) => !isInside(link, link.parentElement));
        })
    """)
    check("dessins des fiches : aucun nom coupé, chaînes entières à 320 px", not cut, cut)


def test_basics(browser, check):
    """Ouvre l'aide-mémoire par une recherche, puis s'entraîne et revient.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    page.evaluate("matthieu.navigate('sheets')")
    page.fill("input[type=search]", "nombre premier")
    page.click("[data-action=openBasics]")
    opened = page.eval_on_selector_all(
        "details[open] summary", "(items) => items.map((item) => item.innerText)"
    )
    page.evaluate("document.querySelectorAll('details').forEach((part) => { part.open = true; })")
    too_wide = page.evaluate("""
        document.documentElement.scrollWidth > 320 ||
            [...document.querySelectorAll('.scrollx')]
                .some((table) => table.scrollWidth > table.clientWidth + 1)
    """)
    check(
        "aide-mémoire : trouvé par une recherche, à la bonne partie, entier à 320 px",
        opened == ["Nombres", "Les pièges"] and not too_wide,
        [opened, too_wide],
    )
    page.evaluate("matthieu.navigate('automatisms')")
    page.click("[data-action=openBasics]")
    page.click("button.back")
    is_back = page.locator(".themes").count() > 0
    page.click("[data-action=openBasics]")
    page.click("[data-action=practise]")
    chapters = page.evaluate("helpers.get('series').exercise.chapter")
    check(
        "aide-mémoire : retour aux automatismes, et questions de ce thème",
        is_back and chapters == "bases",
        [is_back, chapters],
    )
