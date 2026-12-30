"""Fabrique assets/logo.svg et les icônes PNG de assets/icones/.

Installation : pip install playwright && playwright install chromium
Usage        : python3 outils/logo.py

@author Michaël Douchin
@date 2026-12-28
@license GPL-3.0-or-later
"""

import pathlib

from playwright.sync_api import sync_playwright

ASSETS_DIR = pathlib.Path(__file__).resolve().parent.parent / "assets"

NIGHT = "#14213D"
GOLD = "#FFC61A"
BLACK = "#1F1B24"
WHITE = "#FFFFFF"

STROKE_WIDTH = 6

# nom du fichier : (taille en pixels, arrondi des coins, échelle du dessin)
ICONS = {
    "icone-180": (180, 0, 0.9),
    "icone-192": (192, 28, 0.92),
    "icone-512": (512, 28, 0.92),
    "icone-masque-512": (512, 0, 0.72),
}


def draw_eye(center, pupil):
    """Dessine un œil derrière son verre de lunettes.

    @param center: Abscisse du verre.
    @param pupil: Abscisse de la pupille.
    @return: SVG.
    """
    lens = f'fill="{WHITE}" stroke="{BLACK}" stroke-width="{STROKE_WIDTH}"'
    return (
        f'<circle cx="{center}" cy="58" r="17" {lens}/>'
        f'<circle cx="{pupil}" cy="59" r="7.5" fill="{BLACK}"/>'
    )


def draw_pi():
    """Dessine Matthieu, une lettre pi dorée à lunettes.

    @return: SVG.
    """
    bar = "M12 47C15 29 25 21 42 21H108C114 21 118 24 118 30S114 39 108 39H40C31 39 27 42 24 50Z"
    left_leg = "M37 34H55C55 66 52 92 45 107C42 113 36 115 31 112S24 103 27 97C34 83 37 62 37 34Z"
    right_leg = (
        "M77 34H95C93 58 93 76 95 87C96 94 100 96 105 94C110 92 115 95 115 100"
        "C115 108 106 113 97 113C84 113 77 104 76 89C75 74 76 56 77 34Z"
    )
    shapes = "".join(f'<path d="{path}" fill="{GOLD}"/>' for path in (bar, left_leg, right_leg))
    bridge = f'<path d="M62 55H68" stroke="{BLACK}" stroke-width="{STROKE_WIDTH}"/>'
    return shapes + draw_eye(46, 49) + draw_eye(84, 81) + bridge


def draw_logo(corner_radius=28, scale=0.92):
    """Dessine le logo complet.

    @param corner_radius: Arrondi du fond.
    @param scale: Taille du dessin ; les icônes découpées par le téléphone ont besoin de marge.
    @return: Document SVG.
    """
    left = 64 - 65 * scale
    top = 64 - 67 * scale
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">'
        f'<rect width="128" height="128" rx="{corner_radius}" fill="{NIGHT}"/>'
        f'<g transform="translate({left:.2f} {top:.2f}) scale({scale})">{draw_pi()}</g></svg>'
    )


def write_icons():
    """Écrit les icônes PNG, dessinées par un navigateur.

    @return: Rien.
    """
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for name, (size, corner_radius, scale) in ICONS.items():
            page = browser.new_page(viewport={"width": size, "height": size})
            style = f"<style>body{{margin:0}}svg{{display:block;width:{size}px}}</style>"
            page.set_content(style + draw_logo(corner_radius, scale))
            page.screenshot(path=ASSETS_DIR / "icones" / f"{name}.png", omit_background=True)
        browser.close()


if __name__ == "__main__":
    (ASSETS_DIR / "logo.svg").write_text(draw_logo(), encoding="utf-8")
    write_icons()
