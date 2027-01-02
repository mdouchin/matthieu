"""Teste l'application dans un vrai navigateur.

Installation : pip install playwright && playwright install chromium
Usage        : npm run build && npm run test:browser

@author Michaël Douchin
@date 2026-12-28
@license GPL-3.0-or-later
"""

import multiprocessing
import sys
import time
import traceback

import test_automatisms
import test_exercises
import test_home
import test_leaving
import test_offline
import test_path
import test_settings
from playwright.sync_api import sync_playwright

import test_display
import test_exams
import test_keyboard
import test_series
import test_sheets
import test_storage
from browser import Browser

# Fichiers et réglages, les plus longs d'abord.
TEST_JOBS = [
    *[(test_exercises, {"part": part}) for part in range(test_exercises.PART_COUNT)],
    (test_series, {}),
    (test_keyboard, {}),
    (test_home, {}),
    (test_leaving, {}),
    (test_automatisms, {}),
    (test_path, {}),
    (test_exams, {}),
    (test_storage, {}),
    (test_offline, {}),
    (test_settings, {}),
    (test_sheets, {}),
    (test_display, {}),
]


class Report:
    """Note le résultat de chaque vérification."""

    def __init__(self):
        """Commence un compte rendu vide."""
        self.results = []
        self.lines = []
        self.last_time = time.time()

    def check(self, name, is_correct, detail=""):
        """Enregistre une vérification.

        @param name: Ce qui est vérifié.
        @param is_correct: Vrai si tout va bien.
        @param detail: Valeur obtenue, affichée en cas d'échec.
        @return: Rien.
        """
        self.results.append(bool(is_correct))
        duration = time.time() - self.last_time
        self.last_time = time.time()
        if is_correct:
            self.lines.append(f"ok    {name} ({duration:.1f} s)")
        else:
            self.lines.append(f"ÉCHEC {name} → {detail}")


def run_module(job):
    """Lance les tests d'un fichier, dans son propre navigateur.

    @param job: Nom du module, et réglages transmis à sa fonction run().
    @return: Résultats et lignes à afficher.
    """
    module_name, options = job
    report = Report()
    with sync_playwright() as playwright:
        browser = Browser(playwright)
        try:
            sys.modules[module_name].run(browser, report.check, **options)
        except Exception:  # un test interrompu ne doit pas cacher les autres fichiers
            report.check(f"{module_name} mené à son terme", False, traceback.format_exc())
        errors = browser.errors[:5]
        report.check(f"{module_name} : aucune erreur JavaScript", not errors, errors)
        browser.close()
    return report.results, report.lines


def main():
    """Lance tous les tests, un fichier par processeur.

    @return: 0 si tout est réussi, 1 sinon.
    """
    results = []
    with multiprocessing.Pool() as pool:
        jobs = [(module.__name__, options) for module, options in TEST_JOBS]
        for module_results, lines in pool.imap_unordered(run_module, jobs):
            results += module_results
            print("\n".join(lines), flush=True)
    print(f"\n{sum(results)} réussis sur {len(results)}")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
