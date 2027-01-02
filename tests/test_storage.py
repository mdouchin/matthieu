"""Enregistrement et sauvegarde.

@author Michaël Douchin
@date 2026-12-28
@license GPL-3.0-or-later
"""

import json

from browser import open_settings, press


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_backup(browser, check)
    test_embedded_backup(browser, check)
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
    open_settings(other_page)
    press(other_page, "Sauvegarder ou")
    other_page.click("summary >> text=Coller un texte")
    other_page.fill("m-restore-form textarea", "n'importe quoi")
    press(other_page, "Vérifier ce texte")
    is_refused = "pas une sauvegarde" in other_page.inner_text("m-restore-form")
    other_page.fill("m-restore-form textarea", backup)
    press(other_page, "Vérifier ce texte")
    press(other_page, "Remplacer ma progression")
    is_identical = other_page.evaluate("matthieu.createBackup()") == backup
    check("sauvegarde relue à l'identique", is_refused and is_identical)
    test_backup_file(page, browser, check, backup)


def test_backup_file(page, browser, check, backup):
    """Enregistre la sauvegarde dans un fichier, et la relit sur un autre appareil.

    @param page: Page qui a une progression.
    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @param backup: Texte attendu.
    @return: Rien.
    """
    open_settings(page)
    press(page, "Sauvegarder ou")
    with page.expect_download() as download:
        press(page, "Enregistrer ma sauvegarde")
    path = download.value.path()
    is_dated = page.evaluate("matthieu.store.get('lastBackupAt') > 0")
    is_named = download.value.suggested_filename.startswith("matthieu-20")
    is_saved = path.read_text(encoding="utf-8") == backup and is_named and is_dated

    other_page = browser.open()
    other_page.evaluate("matthieu.recordAnswer(matthieu.EXERCISES[50], true)")
    before = other_page.evaluate("matthieu.createBackup()")
    other_page.evaluate("matthieu.navigate('backup')")
    other_page.set_input_files("[type=file]", path)
    other_page.wait_for_selector("m-restore-form [data-action=restore]")
    is_safe = other_page.evaluate("matthieu.createBackup()") == before  # pas encore remplacée
    press(other_page, "Remplacer ma progression")
    is_restored = other_page.evaluate("matthieu.createBackup()") == backup
    check(
        "sauvegarde dans un fichier : enregistrée, puis relue après un accord",
        is_saved and is_safe and is_restored,
        [is_saved, is_safe, is_restored],
    )


def test_embedded_backup(browser, check):
    """Enregistre une sauvegarde dans la page d'un autre site, qui bloque les fichiers.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("""
        document.body.innerHTML = `<iframe src="${location.href}" width="360" height="700"></iframe>`
    """)
    frame = page.frame_locator("iframe")
    frame.locator("body").wait_for()
    inner = page.frames[1]
    inner.wait_for_function("window.matthieu")
    inner.evaluate("matthieu.store.set('hasSeenWelcome', 1); matthieu.navigate('backup')")
    frame.locator("[data-action=save]").click()
    is_told = "ne permet pas" in frame.locator("[data-message]").first.inner_text()
    is_offered = frame.locator("[data-backup]").is_visible()
    is_undated = inner.evaluate("matthieu.store.get('lastBackupAt')") == 0
    check(
        "sauvegarde bloquée par un autre site : dite, et remplacée par le texte",
        is_told and is_offered and is_undated,
        [is_told, is_offered, is_undated],
    )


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
