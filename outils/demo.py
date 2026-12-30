"""Enregistre le déroulé d'un exercice dans docs/calcul-ligne-a-ligne.gif, pour le README.

À lancer après `npm run build` : `python3 outils/demo.py`. Demande Playwright et Pillow.

@author: Michaël Douchin
@date: 2026-12-30
@license: GPL-3.0-or-later
"""

import io
from collections import Counter
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "docs" / "calcul-ligne-a-ligne.gif"

EXERCISE = "sd-equ-04#1"  # x² + 7x + 6 = 0
VIEWPORT = {"width": 375, "height": 830}
MAIN_COLOR_COUNT = 64
SHADE_COUNT = 160

# Durées, en millisecondes.
KEY_TIME = 90
PAUSE = 900
LONG_PAUSE = 1800
SCROLL_TIME = 60
END_PAUSE = 4000

# Rond qui montre où l'on touche l'écran.
SHOW_TOUCH = """
    ([left, top]) => {
        const dot = document.createElement('div');
        dot.id = 'touch';
        dot.style.cssText = `position:fixed;left:${left - 20}px;top:${top - 20}px;width:40px;
            height:40px;border-radius:50%;background:#e8590c88;border:2px solid #e8590c;
            box-sizing:border-box;z-index:99;pointer-events:none`;
        document.body.append(dot);
    }
"""


def build_palette(frames):
    """Choisit les couleurs du GIF.

    Les couleurs les plus fréquentes sont gardées telles quelles. Les autres comptent chacune une
    fois, pour que le rouge et le vert, rares à l'écran, ne disparaissent pas.

    @param frames: Images.
    @return: Image dont la palette sert de modèle.
    """
    counts = Counter()
    for frame in frames:
        counts.update({color: count for count, color in frame.getcolors(1 << 24)})
    ranked = [color for color, _ in counts.most_common()]
    shades = Image.new("RGB", (len(ranked), 1))
    shades.putdata(ranked)
    main_colors = [channel for color in ranked[:MAIN_COLOR_COUNT] for channel in color]
    palette = Image.new("P", (1, 1))
    palette.putpalette(main_colors + shades.quantize(SHADE_COUNT).getpalette())
    return palette


class Recorder:
    """Joue le déroulé et garde une image à chaque étape."""

    def __init__(self, page):
        """Prépare l'enregistrement.

        @param page: Page de l'appli.
        """
        self.page = page
        self.frames = []
        self.durations = []

    def shoot(self, duration):
        """Garde l'écran affiché.

        @param duration: Durée de l'image, en millisecondes.
        @return: Rien.
        """
        data = self.page.screenshot(animations="disabled", caret="hide")
        self.frames.append(Image.open(io.BytesIO(data)).convert("RGB"))
        self.durations.append(duration)

    def type_text(self, text):
        """Tape un texte, lettre par lettre.

        @param text: Texte.
        @return: Rien.
        """
        for character in text:
            self.page.keyboard.type(character)
            self.shoot(KEY_TIME)
        self.durations[-1] = PAUSE // 2

    def touch(self, selector, duration=PAUSE):
        """Montre le doigt sur un élément, puis le touche.

        @param selector: Sélecteur CSS.
        @param duration: Durée de l'image qui suit, en millisecondes.
        @return: Rien.
        """
        box = self.page.locator(selector).bounding_box()
        center = [box["x"] + box["width"] / 2, box["y"] + box["height"] / 2]
        self.page.evaluate(SHOW_TOUCH, center)
        self.shoot(400)
        self.page.evaluate("document.getElementById('touch').remove()")
        self.page.click(selector)
        self.page.wait_for_timeout(350)
        self.shoot(duration)

    def write_line(self, text, duration=PAUSE):
        """Écrit une ligne du calcul, puis passe à la suivante.

        @param text: Ligne.
        @param duration: Durée de l'image qui suit, en millisecondes.
        @return: Rien.
        """
        self.type_text(text)
        self.touch("[data-action=addLine]", duration)

    def scroll(self, step=24):
        """Descend jusqu'en bas de la correction.

        @param step: Pixels entre deux images.
        @return: Rien.
        """
        height = self.page.evaluate("document.documentElement.scrollHeight - innerHeight")
        start = int(self.page.evaluate("scrollY"))
        for position in [*range(start + step, int(height), step), height]:
            self.page.evaluate("(top) => scrollTo({ top, behavior: 'instant' })", position)
            self.shoot(SCROLL_TIME)

    def save(self, path):
        """Écrit le GIF, avec les mêmes couleurs pour toutes les images.

        @param path: Fichier.
        @return: Rien.
        """
        palette = build_palette(self.frames)
        images = [
            frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in self.frames
        ]
        path.parent.mkdir(exist_ok=True)
        images[0].save(
            path,
            save_all=True,
            append_images=images[1:],
            duration=self.durations,
            loop=0,
            optimize=True,
        )


def play(recorder):
    """Résout l'équation, avec une erreur de calcul corrigée en route.

    @param recorder: Enregistreur.
    @return: Rien.
    """
    recorder.shoot(LONG_PAUSE)
    recorder.write_line("Δ = 7² − 4×1×6")
    recorder.write_line("= 49 − 24 = 26", LONG_PAUSE)
    recorder.touch("[data-line='1']")
    for _ in range(2):
        recorder.page.keyboard.press("Backspace")
        recorder.shoot(KEY_TIME * 2)
    recorder.write_line("25")
    recorder.write_line("√Δ = 5")
    recorder.write_line("x1 = (−7−5)/2 = −6")
    recorder.type_text("x2 = (−7+5)/2 = −1")
    recorder.touch("[data-action=submit]")
    recorder.page.evaluate("scrollTo({ top: 0, behavior: 'instant' })")
    recorder.shoot(LONG_PAUSE)
    recorder.scroll()
    recorder.durations[-1] = END_PAUSE


def main():
    """Lance l'appli, joue le déroulé et écrit le GIF.

    @return: Rien.
    """
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport=VIEWPORT, device_scale_factor=1.5)
        page.goto((ROOT / "dist" / "index.html").as_uri())
        page.add_script_tag(path=str(ROOT / "tests" / "helpers.js"))
        page.evaluate("helpers.skipWelcome()")
        page.evaluate(
            """(reference) => {
                const exercise = matthieu.getExercise(reference);
                matthieu.startPractice([exercise], 'Équations');
                matthieu.showExercise(exercise);
            }""",
            EXERCISE,
        )
        page.wait_for_timeout(500)
        recorder = Recorder(page)
        play(recorder)
        recorder.save(TARGET)
        browser.close()
    size = TARGET.stat().st_size // 1024
    seconds = sum(recorder.durations) / 1000
    print(f"{TARGET.name} : {len(recorder.frames)} images, {seconds:.0f} s, {size} ko")


if __name__ == "__main__":
    main()
