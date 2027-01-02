"""Photographie les écrans montrés dans la documentation.

Écrit docs/images/<nom>.png : un écran de téléphone par onglet, avec une semaine de travail
inventée, toujours la même. À relancer quand un écran change : `npm run build && python3
outils/captures.py`. Demande Playwright et Pillow.

@author: Michaël Douchin
@date: 2027-01-01
@license: GPL-3.0-or-later
"""

import io
from datetime import datetime, timedelta
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGE_URL = (ROOT / "dist" / "index.html").as_uri()
IMAGES = ROOT / "docs" / "images"

VIEWPORT = {"width": 360, "height": 740}
SCALE = 2
COLORS = 96  # assez pour des écrans presque unis, et des fichiers légers

LAST_DAY = datetime(2027, 1, 22, 18, 30)
ANSWERS_PER_DAY = (14, 20, 9, 0, 24, 16, 12)

# Chaque écran : nom du fichier, écran de l'application, réglages.
SCREENS = (
    ("chapitres", "home", {}),
    ("parcours", "path", {"chapter": "suites"}),
    ("exercices", "choose", {}),
    ("tests", "tests", {}),
    ("automatismes", "automatisms", {}),
    ("progres", "progress", {}),
    ("reglages", "settings", {}),
)

# Une journée de travail : des leçons lues, puis des réponses, dont une fausse sur sept.
WORK_ONE_DAY = """
    ([day, count]) => {
        const { store, EXERCISES, FORMULAS, SHEETS, recordAnswer } = window.matthieu;
        const chapters = ['suites', 'second-degre'];
        const sheets = chapters.flatMap((id) => SHEETS.filter((sheet) => sheet.chapter === id));
        const lessons = chapters.flatMap((id) =>
            sheets.filter((sheet) => sheet.chapter === id).slice(0, id === 'suites' ? 5 : 2));
        const read = Object.fromEntries(lessons.slice(0, day + 1).map(({ id }) => [id, 1]));
        store.patch('readSheets', read);
        const known = lessons.flatMap(({ id }) => [
            ...FORMULAS.filter((item) => item.sheet === id),
            ...EXERCISES.filter((item) => item.sheet === id).slice(0, 9),
        ]);
        for (let index = 0; index < count; index += 1) {
            const exercise = known[(day * 11 + index) % known.length];
            recordAnswer(exercise, index % 7 !== 6, 3);
        }
    }
"""


def prepare_week(page):
    """Invente une semaine de travail, jour après jour.

    @param page: Page de l'application.
    @return: Rien.
    """
    for day, count in enumerate(ANSWERS_PER_DAY):
        page.clock.set_fixed_time(LAST_DAY - timedelta(days=len(ANSWERS_PER_DAY) - 1 - day))
        page.evaluate(WORK_ONE_DAY, [day, count])


def save_screen(page, name):
    """Enregistre l'écran affiché, avec peu de couleurs pour rester léger.

    @param page: Page de l'application.
    @param name: Nom du fichier, sans extension.
    @return: Rien.
    """
    image = Image.open(io.BytesIO(page.screenshot())).convert("RGB")
    light = image.quantize(COLORS, dither=Image.Dither.NONE)
    light.save(IMAGES / f"{name}.png", optimize=True)


def main():
    """Ouvre l'application et photographie chaque écran.

    @return: Rien.
    """
    IMAGES.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context(
            viewport=VIEWPORT, device_scale_factor=SCALE, has_touch=True, is_mobile=True
        )
        page = context.new_page()
        page.clock.install(time=LAST_DAY)
        page.goto(PAGE_URL)
        page.evaluate("matthieu.store.set('hasSeenWelcome', 1)")
        prepare_week(page)
        for name, screen, options in SCREENS:
            page.evaluate("([id, values]) => matthieu.navigate(id, values)", [screen, options])
            page.evaluate("scrollTo(0, 0)")
            page.clock.run_for(1000)
            page.wait_for_timeout(600)  # la couleur du fond change en douceur
            save_screen(page, name)
        browser.close()


if __name__ == "__main__":
    main()
