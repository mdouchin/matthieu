"""Ouvre l'application dans un vrai navigateur.

@author Michaël Douchin
@date 2026-12-28
@license GPL-3.0-or-later
"""

import pathlib

PROJECT_DIR = pathlib.Path(__file__).resolve().parent.parent
PAGE_URL = (PROJECT_DIR / "dist" / "index.html").as_uri()
HELPERS_SCRIPT = (PROJECT_DIR / "tests" / "helpers.js").read_text(encoding="utf-8")

PAGE_HEIGHT = 780
TIMEOUT = 5000


class Browser:
    """Ouvre des pages de l'application et retient les erreurs JavaScript."""

    def __init__(self, playwright):
        """Prépare le navigateur.

        @param playwright: Objet fourni par sync_playwright().
        """
        self.errors = []
        self.browser = playwright.chromium.launch(args=["--disable-dev-shm-usage"])

    def close(self):
        """Ferme le navigateur.

        @return: Rien.
        """
        self.browser.close()

    def create_context(self, width=375, has_touch=False):
        """Crée un navigateur vierge, sans rien en mémoire.

        @param width: Largeur de l'écran.
        @param has_touch: Vrai pour imiter un téléphone, sans souris.
        @return: Contexte Playwright.
        """
        viewport = {"width": width, "height": PAGE_HEIGHT}
        context = self.browser.new_context(
            viewport=viewport, has_touch=has_touch, is_mobile=has_touch
        )
        context.add_init_script(HELPERS_SCRIPT)
        return context

    def open(self, storage=None, context=None, url_hash="", is_first_visit=False, **options):
        """Ouvre l'application.

        @param storage: Valeurs à placer dans la mémoire du navigateur avant le démarrage.
        @param context: Contexte déjà créé, pour ouvrir un second onglet.
        @param url_hash: Fin de l'adresse, par exemple « #test ».
        @param is_first_visit: Vrai pour garder les premiers pas.
        @param options: Réglages transmis à create_context().
        @return: Page Playwright.
        """
        page = (context or self.create_context(**options)).new_page()
        page.set_default_timeout(TIMEOUT)
        page.on("pageerror", lambda error: self.errors.append(str(error)))
        page.goto(PAGE_URL)
        if storage:
            page.evaluate("(values) => Object.assign(localStorage, values)", storage)
        if storage or url_hash:
            page.goto("about:blank")
            page.goto(PAGE_URL + url_hash)
        if not is_first_visit and not url_hash:
            page.evaluate("helpers.skipWelcome()")
        return page


def find_button(page, text):
    """Trouve un bouton de l'écran par son texte.

    @param page: Page.
    @param text: Texte contenu dans le bouton.
    @return: Premier bouton trouvé.
    """
    return page.locator(".card button", has_text=text).first


def press(page, text):
    """Touche un bouton de l'écran.

    @param page: Page.
    @param text: Texte contenu dans le bouton.
    @return: Rien.
    """
    find_button(page, text).click()


def answer_dialog(page, text="Garder pour plus tard"):
    """Répond à la question posée par-dessus la page, s'il y en a une.

    @param page: Page.
    @param text: Texte contenu dans la réponse.
    @return: Vrai si une question était posée.
    """
    if page.locator(".ask").count() == 0:
        return False
    page.locator(".ask button", has_text=text).click()
    return True


def open_tab(page, name):
    """Ouvre un onglet de la navigation. Garde le travail en cours, s'il y en a un.

    @param page: Page.
    @param name: Nom de l'onglet : home, choose ou progress.
    @return: Rien.
    """
    page.click(f".nav [data-tab={name}]")
    answer_dialog(page)


def open_settings(page):
    """Ouvre les réglages par la roue du bandeau, depuis l'accueil.

    @param page: Page.
    @return: Rien.
    """
    open_tab(page, "home")
    page.click("[data-action=toggleSettings]")


def read_card(page):
    """Lit le texte de l'écran.

    @param page: Page.
    @return: Texte visible de la carte.
    """
    return page.inner_text(".card")


def start_series(page, **filters):
    """Démarre une série libre.

    @param page: Page.
    @param filters: Critères, par exemple skill=["sd-equ"] et level=["bases"].
    @return: Rien.
    """
    page.evaluate("(filters) => matthieu.startFilteredSeries(filters)", filters)


def get_page_width(page):
    """Mesure la largeur du contenu, pour vérifier que rien ne déborde.

    @param page: Page.
    @return: Largeur en pixels.
    """
    return page.evaluate("document.documentElement.scrollWidth")


def open_path(page, chapter="second-degre"):
    """Ouvre le parcours d'un chapitre depuis l'accueil.

    @param page: Page.
    @param chapter: Identifiant du chapitre.
    @return: Rien.
    """
    open_tab(page, "home")
    page.click(f"[data-chapter={chapter}]")


def open_tests(page):
    """Ouvre les tests, sous l'onglet « S'entraîner ».

    @param page: Page.
    @return: Rien.
    """
    open_tab(page, "choose")
    page.click("[data-screen=tests]")
