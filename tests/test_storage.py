"""Enregistrement et sauvegarde.

@author Michaël Douchin
@date 2026-12-28
@license GPL-3.0-or-later
"""

import json

from browser import open_tab, press


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_backup(browser, check)
    test_two_tabs(browser, check)
    test_write_failure(browser, check)
    test_reminder(browser, check)


def test_backup(browser, check):
    """Copie une sauvegarde et la relit sur un autre appareil.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("""
        matthieu.EXERCISES.slice(0, 40).forEach((exercise, index) =>
            matthieu.recordAnswer(exercise, index % 3 > 0))
    """)
    page.evaluate("matthieu.startTest('bases')")
    page.evaluate("""
        matthieu.store.patch('runningTest', { results: '01'.repeat(6), answers: { 0: 'x' } });
        matthieu.finishTest();
    """)
    backup = page.evaluate("matthieu.createBackup()")
    other_page = browser.open()
    open_tab(other_page, "progress")
    press(other_page, "Sauvegarder ou")
    other_page.fill("m-restore-form textarea", "n'importe quoi")
    other_page.click("[data-action=restore]")
    is_refused = "pas une sauvegarde" in other_page.inner_text("m-restore-form")
    other_page.fill("m-restore-form textarea", backup)
    other_page.click("[data-action=restore]")
    other_page.click("[data-action=restore]")
    is_identical = other_page.evaluate("matthieu.createBackup()") == backup
    check("sauvegarde relue à l'identique", is_refused and is_identical)


def test_two_tabs(browser, check):
    """Travaille dans deux onglets à la fois.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    context = browser.create_context()
    first, second = browser.open(context=context), browser.open(context=context)
    first.evaluate("matthieu.recordAnswer(matthieu.EXERCISES[0], true)")
    second.wait_for_timeout(150)
    second.evaluate("matthieu.recordAnswer(matthieu.EXERCISES[1], true)")
    first.wait_for_timeout(150)
    count = first.evaluate("Object.keys(JSON.parse(localStorage['matthieu.progress'])).length")
    check("deux onglets ouverts ne s'écrasent pas", count == 2, count)


def test_write_failure(browser, check):
    """Bloque la mémoire du navigateur.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("""
        Storage.prototype.setItem = () => { throw new Error('mémoire pleine'); };
        matthieu.recordAnswer(matthieu.EXERCISES[0], true);
    """)
    check("échec d'enregistrement signalé", page.is_visible(".toast"))


def test_reminder(browser, check):
    """Vérifie le rappel de sauvegarde.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    old_day = page.evaluate("matthieu.getDayKey(new Date(Date.now() - 20 * matthieu.DAY))")
    journal = json.dumps({old_day: [200, 150]})
    page = browser.open({"matthieu.journal": journal})
    is_reminded = page.is_visible("[data-action=showBackup]")
    check("rappel de sauvegarde affiché", is_reminded)
