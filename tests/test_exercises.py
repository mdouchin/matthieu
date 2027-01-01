"""Affiche, résout et corrige chaque exercice sur un petit téléphone.

@author Michaël Douchin
@date 2026-12-31
@license GPL-3.0-or-later
"""

# Une exécution vaut au moins autant d'essais par navigateur : sinon, des exercices ont été oubliés.
LEAST_COUNT = 1000

# L'écran le plus long à tester est partagé entre deux navigateurs.
PART_COUNT = 2


def run(browser, check, part=0):
    """Essaie une part des exercices, chacun avec son tirage le plus large.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @param part: Part des exercices, à partir de 0.
    @return: Rien.
    """
    page = browser.open(width=320)
    page.set_default_timeout(120000)
    result = page.evaluate(
        "([part, count]) => helpers.tryExercises(part, count)", [part, PART_COUNT]
    )
    is_complete = result["count"] >= LEAST_COUNT / PART_COUNT
    check(
        f"exercices, part {part + 1} : affichés, corrigés, entiers à 320 px",
        is_complete and not result["problems"],
        [result["count"], result["problems"][:20]],
    )
