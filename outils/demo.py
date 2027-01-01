"""Enregistre une réponse écrite comme sur un téléphone, avec des calculs et des phrases.

Écrit docs/ecrire-une-reponse.gif, pour le README, et assets/ecrire-une-reponse.webp, plus léger,
pour l'aide de l'appli. À lancer après `npm run build`, puis reconstruire l'appli :
`python3 outils/demo.py && npm run build`. Demande Playwright et Pillow.

@author: Michaël Douchin
@date: 2026-12-31
@license: GPL-3.0-or-later
"""

import io
import random
from collections import Counter
from pathlib import Path

from phone_keyboard import STYLE, draw_keyboard, find_key
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
GIF = ROOT / "docs" / "ecrire-une-reponse.gif"
WEBP = ROOT / "assets" / "ecrire-une-reponse.webp"

EXERCISE = "sd-equ-04#1"  # x² + 7x + 6 = 0
VIEWPORT = {"width": 360, "height": 740}

# Nombre de couleurs : les plus fréquentes, puis les nuances. L'appli en a moins, pour rester légère.
GIF_COLORS = (64, 160)
WEBP_COLORS = (24, 104)

# Durées moyennes, en millisecondes : quelqu'un qui tape vite, mais pas un robot.
LETTER_TIME = 115
MATH_KEY_TIME = 230
HESITATION = 330
HESITATION_RATE = 0.15
VARIATION = 0.28

PAUSE = 800
LONG_PAUSE = 1800
SCROLL_TIME = 50
SCROLL_STEPS = 7
END_PAUSE = 4500

PRESS = """
    (selector) => {
        document.querySelectorAll('.pressed').forEach((key) => key.classList.remove('pressed'));
        const key = selector && document.querySelector(selector);
        if (key) key.classList.add('pressed');
    }
"""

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

READ_COLORS = """
    () => ['--ok', '--ko', '--okbg', '--kobg'].map((name) => {
        const mark = document.createElement('i');
        mark.style.color = `var(${name})`;
        document.body.append(mark);
        const color = getComputedStyle(mark).color.match(/\\d+/g).slice(0, 3).map(Number);
        mark.remove();
        return color;
    })
"""

SHOW_PHONE = """
    (html) => {
        const phone = document.createElement('div');
        phone.id = 'phone';
        phone.innerHTML = html;
        document.body.append(phone);
        const bottom = document.querySelector('.preview').getBoundingClientRect().bottom;
        const hidden = bottom + 12 - phone.getBoundingClientRect().top;
        if (hidden > 0) scrollBy({ top: hidden, behavior: 'instant' });
    }
"""


def build_palette(frames, needed, main_count, shade_count):
    """Choisit les couleurs du GIF.

    Les couleurs les plus fréquentes sont gardées telles quelles. Les autres comptent chacune une
    fois. Le vert et le rouge des corrections, rares à l'écran, sont imposés.

    @param frames: Images.
    @param needed: Couleurs à garder à coup sûr.
    @param main_count: Nombre de couleurs gardées telles quelles.
    @param shade_count: Nombre de nuances pour toutes les autres.
    @return: Image dont la palette sert de modèle.
    """
    counts = Counter()
    for frame in frames:
        counts.update({color: count for count, color in frame.getcolors(1 << 24)})
    ranked = [color for color, _ in counts.most_common()]
    shades = Image.new("RGB", (len(ranked), 1))
    shades.putdata(ranked)
    main_colors = [channel for color in [*needed, *ranked[:main_count]] for channel in color]
    palette = Image.new("P", (1, 1))
    palette.putpalette(main_colors + shades.quantize(shade_count).getpalette())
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
        self.random = random.Random(4)
        self.needed_colors = [tuple(color) for color in page.evaluate(READ_COLORS)]

    def shoot(self, duration):
        """Garde l'écran affiché.

        @param duration: Durée de l'image, en millisecondes.
        @return: Rien.
        """
        data = self.page.screenshot(animations="disabled", caret="hide")
        self.frames.append(Image.open(io.BytesIO(data)).convert("RGB"))
        self.durations.append(round(duration / 10) * 10)  # un GIF compte en centièmes

    def draw_time(self, average):
        """Tire une durée de frappe, jamais tout à fait la même.

        @param average: Durée moyenne.
        @return: Durée, en millisecondes.
        """
        return max(60, average * self.random.lognormvariate(0, VARIATION))

    def press(self, selector, duration):
        """Garde l'écran avec une touche enfoncée.

        @param selector: Sélecteur CSS de la touche.
        @param duration: Durée de l'image, en millisecondes.
        @return: Rien.
        """
        self.page.evaluate(PRESS, selector)
        self.shoot(duration)

    def release(self, duration):
        """Garde l'écran sans touche enfoncée.

        @param duration: Durée de l'image, en millisecondes.
        @return: Rien.
        """
        self.press("", duration)

    def tap(self, selector, duration=PAUSE):
        """Touche un bouton du clavier de maths ou de la page.

        @param selector: Sélecteur CSS.
        @param duration: Durée de l'image qui suit, en millisecondes.
        @return: Rien.
        """
        box = self.page.locator(selector).bounding_box()
        center = [box["x"] + box["width"] / 2, box["y"] + box["height"] / 2]
        self.page.evaluate(SHOW_TOUCH, center)
        self.shoot(300)
        self.page.evaluate("document.getElementById('touch').remove()")
        self.page.tap(selector)
        self.page.wait_for_timeout(350)
        self.shoot(duration)

    def write_math(self, keys):
        """Écrit un calcul au clavier de maths.

        @param keys: Touches, séparées par des espaces.
        @return: Rien.
        """
        for key in keys.split():
            action = "erase" if key == "⌫" else ""
            selector = f'.kb [data-action="{action}"]' if action else f'.kb [data-key="{key}"]'
            self.page.tap(selector)
            self.press(selector, self.draw_time(MATH_KEY_TIME))
        self.release(PAUSE // 2)

    def write_words(self, text):
        """Écrit des mots au clavier du téléphone. « ⌫ » efface une lettre.

        @param text: Texte.
        @return: Rien.
        """
        self.tap('.kb [data-action="writeText"]', 0)
        self.frames.pop()
        self.durations.pop()
        self.page.evaluate(SHOW_PHONE, draw_keyboard())
        self.shoot(PAUSE // 2)
        for character in text:
            self.page.keyboard.press("Backspace" if character == "⌫" else character)
            time = self.draw_time(LETTER_TIME)
            if character in " ⌫" and self.random.random() < HESITATION_RATE:
                time += HESITATION
            self.press(f'#phone [data-char="{find_key(character)}"]', time)
        self.release(PAUSE // 2)

    def leave_words(self, selector):
        """Ferme le clavier du téléphone, par Entrée ou par le lien de la page.

        @param selector: Lien à toucher, ou rien pour appuyer sur Entrée.
        @return: Rien.
        """
        if not selector:
            self.press('#phone [data-char="enter"]', 200)
        self.page.evaluate("document.getElementById('phone').style.pointerEvents = 'none'")
        if selector:
            box = self.page.locator(selector).bounding_box()
            self.page.evaluate(
                SHOW_TOUCH, [box["x"] + box["width"] / 2, box["y"] + box["height"] / 2]
            )
            self.shoot(300)
            self.page.evaluate("document.getElementById('touch').remove()")
        self.page.evaluate("document.getElementById('phone').remove()")
        if selector:
            self.page.tap(selector)
        else:
            self.page.keyboard.press("Enter")
        self.page.wait_for_selector(".kb")
        self.page.wait_for_timeout(300)
        self.shoot(PAUSE)

    def scroll(self, bottom):
        """Descend dans la correction, en ralentissant à la fin.

        @param bottom: Position à atteindre, en pixels.
        @return: Rien.
        """
        start = self.page.evaluate("scrollY")
        for step in range(1, SCROLL_STEPS + 1):
            share = 1 - (1 - step / SCROLL_STEPS) ** 3
            top = round(start + (bottom - start) * share)
            self.page.evaluate("(top) => scrollTo({ top, behavior: 'instant' })", top)
            self.shoot(SCROLL_TIME)

    def reduce_colors(self, colors):
        """Refait les images avec peu de couleurs, les mêmes pour toutes.

        @param colors: Nombre de couleurs principales, et de nuances.
        @return: Images.
        """
        palette = build_palette(self.frames, self.needed_colors, *colors)
        return [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in self.frames]

    def save_gif(self, path):
        """Écrit le GIF du README.

        @param path: Fichier.
        @return: Rien.
        """
        save_animation(path, self.reduce_colors(GIF_COLORS), self.durations, optimize=True)

    def save_webp(self, path):
        """Écrit l'image animée de l'appli, sans les images du défilement, qui pèsent lourd.

        @param path: Fichier.
        @return: Rien.
        """
        steps = zip(self.reduce_colors(WEBP_COLORS), self.durations)
        kept = [(image.convert("RGB"), time) for image, time in steps if time != SCROLL_TIME]
        images, durations = zip(*kept)
        save_animation(
            path, images, durations, lossless=True, quality=90, method=5, minimize_size=True
        )


def save_animation(path, images, durations, **options):
    """Écrit une image animée, qui recommence sans fin.

    @param path: Fichier.
    @param images: Images.
    @param durations: Durée de chaque image, en millisecondes.
    @param options: Réglages du format.
    @return: Rien.
    """
    path.parent.mkdir(exist_ok=True)
    images[0].save(
        path,
        save_all=True,
        append_images=images[1:],
        duration=list(durations),
        loop=0,
        **options,
    )
    size = path.stat().st_size // 1024
    seconds = sum(durations) / 1000
    print(f"{path.name} : {len(images)} images, {seconds:.0f} s, {size} ko")


def play(recorder):
    """Résout l'équation, avec une erreur de calcul corrigée en route.

    @param recorder: Enregistreur.
    @return: Rien.
    """
    enter = '.kb [data-action="goNext"]'
    recorder.shoot(LONG_PAUSE)
    recorder.write_words("On calcule le discriminant")
    recorder.leave_words("")
    recorder.write_math("Δ = 7 ² − 4 × 1 × 6")
    recorder.tap(enter)
    recorder.write_math("= 4 9 − 2 4 = 2 6")
    recorder.tap(enter, LONG_PAUSE)
    recorder.tap("[data-line='2']")
    recorder.write_math("⌫ 5")
    recorder.tap(enter)
    recorder.write_math("Δ")
    recorder.write_words(" est positif donc deux soluton⌫⌫ions")
    recorder.leave_words("")
    recorder.write_math("x1 = ( − 7 − 5 ) / 2 = − 6")
    recorder.tap(enter)
    recorder.write_math("x2 = ( − 7 + 5 ) / 2 = − 1")
    recorder.tap(enter)
    recorder.write_words("Les solutions sont ")
    recorder.leave_words("[data-action=useAppKeyboard]")
    recorder.write_math("− 6 ou − 1")
    recorder.tap('.kb [data-action="submit"]', 300)
    height = recorder.page.evaluate("document.documentElement.scrollHeight - innerHeight")
    recorder.scroll(height / 2)
    recorder.durations[-1] = LONG_PAUSE
    recorder.scroll(height)
    recorder.durations[-1] = END_PAUSE


def record(playwright, scale):
    """Lance l'appli et joue le déroulé.

    @param playwright: Playwright.
    @param scale: Pixels de l'image pour un pixel de la page.
    @return: Enregistreur.
    """
    browser = playwright.chromium.launch()
    context = browser.new_context(
        viewport=VIEWPORT, device_scale_factor=scale, has_touch=True, is_mobile=True
    )
    page = context.new_page()
    page.goto((ROOT / "dist" / "index.html").as_uri())
    page.add_script_tag(path=str(ROOT / "tests" / "helpers.js"))
    page.add_style_tag(content=STYLE)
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
    page.tap(".inp")
    page.wait_for_timeout(300)
    recorder = Recorder(page)
    play(recorder)
    browser.close()
    return recorder


def main():
    """Enregistre le déroulé, puis écrit les deux images animées.

    @return: Rien.
    """
    with sync_playwright() as playwright:
        recorder = record(playwright, 1.5)
        recorder.save_gif(GIF)
        recorder.save_webp(WEBP)


if __name__ == "__main__":
    main()
