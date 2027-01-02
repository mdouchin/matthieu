"""Tests de niveau et devoirs.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import get_page_width, open_tab, open_tests, press, read_card


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_level_test(browser, check)
    test_exam(browser, check)
    test_clock(browser, check)
    test_mock_exam(browser, check)
    test_chapters(browser, check)


def test_level_test(browser, check):
    """Passe un test, l'interrompt et le reprend.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_tests(page)
    page.click("[data-action=chooseLevel][data-value=methodes]")
    page.click("[data-action=startTest]")
    page.evaluate("matthieu.answerQuestion({ isCorrect: true })")
    page.wait_for_timeout(350)
    page.evaluate("matthieu.answerQuestion({ isCorrect: false, text: '<b>é' })")
    is_correction_hidden = page.locator("m-correction").count() == 0
    page.wait_for_timeout(350)
    question = page.inner_text(".card .q")
    page.reload()
    open_tests(page)
    press(page, "Reprendre le test")
    is_resumed = page.inner_text(".series-count") == "3 / 12"
    has_same_numbers = page.inner_text(".card .q") == question
    check(
        "test repris après fermeture, avec les mêmes nombres, sans correction en cours",
        is_correction_hidden and is_resumed and has_same_numbers,
        [is_correction_hidden, is_resumed, has_same_numbers],
    )
    page.evaluate("""
        (() => {
            const { results } = helpers.get('runningTest');
            matthieu.store.patch('runningTest', { results: results.padEnd(12, '1') });
            matthieu.finishTest();
        })()
    """)
    result = read_card(page)
    has_mark = page.evaluate("matthieu.getMark(helpers.get('tests')[0])") == 18
    is_escaped = "<b>é" in result
    check("note du test et réponse échappée", "Réussi" in result and is_escaped and has_mark)


def test_chapters(browser, check):
    """Choisit le chapitre du devoir ; le test, lui, porte sur tous les chapitres.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tests(page)
    width = get_page_width(page)
    page.select_option("[data-on-change=chooseChapter]", "derivation")
    page.click("[data-action=openExam]")
    press(page, "Commencer le devoir")
    chapter = page.evaluate("helpers.get('exam').chapter")
    page = browser.open(width=320)
    open_tests(page)
    page.click("[data-action=chooseLevel][data-value=bases]")
    page.click("[data-action=startTest]")
    ids = page.evaluate("helpers.get('runningTest').exerciseIds")
    prefixes = {name[:3] for name in ids}
    check(
        "s'évaluer : chapitre du devoir au choix, test sur plusieurs chapitres",
        chapter == "derivation" and len(ids) == 12 and len(prefixes) > 1 and width <= 320,
        [chapter, ids, width],
    )


def test_exam(browser, check):
    """Passe un devoir entier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tests(page)
    page.click("[data-action=openExam]")
    press(page, "Commencer le devoir")
    press(page, "Commencer")
    page.evaluate("""
        document.querySelectorAll('.card input[value="0"]').forEach((input) => input.click())
    """)
    widths = [get_page_width(page)]
    press(page, "Terminer")
    press(page, "Commencer")
    expected = page.evaluate("""
        matthieu.getExercise(helpers.get('exam').exerciseIds.problemes[0]).questions
            .filter(matthieu.isTypedQuestion).map(({ options }) => options[0])
    """)
    page.evaluate(
        """(answers) => document.querySelectorAll('[data-field]').forEach((field, index) => {
            if (field.matches('m-variation-table')) {
                helpers.fillTable(field, answers[index]);
                return;
            }
            const input = field.querySelector('.inp');
            input.value = answers[index];
            input.dispatchEvent(new Event('input', { bubbles: true }));
        })""",
        expected,
    )
    first_value = page.locator("[data-field] input").first.input_value()
    page.evaluate("""
        document.querySelectorAll('.card input[value="0"][type=radio]')
            .forEach((input) => input.click())
    """)
    has_check = page.locator(".tabs .fc", has_text="✓").count() == 1
    widths.append(get_page_width(page))
    page.click("[data-action=showExercise][data-value='1']")
    page.click("[data-action=showExercise][data-value='0']")
    is_kept = page.locator("[data-field] input").first.input_value() == first_value != ""
    page.reload()
    open_tests(page)
    press(page, "Reprendre le devoir")
    is_resumed = page.locator("[data-field] input").first.input_value() == first_value != ""
    press(page, "Terminer")
    press(page, "sans réponse")
    parts = page.evaluate("helpers.get('tests')[0].parts")
    has_marks = parts["flash"] == [10, 10] and parts["problemes"][0] in (4, 5)
    check(
        "devoir : réponses gardées, repris après fermeture, noté par partie",
        has_check and is_kept and is_resumed and has_marks,
        [has_check, is_kept, is_resumed, parts],
    )
    page.locator("details.cor summary").last.click()
    has_corrections = page.locator("details.cor[open] .ro.bad").count() >= 4
    widths.append(get_page_width(page))
    check(
        "devoir : solutions, et rien ne déborde",
        has_corrections and max(widths) <= 320,
        widths,
    )


def test_clock(browser, check):
    """Vérifie le chronomètre : gardé quand on quitte le devoir, et fin de la partie à zéro.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.clock.install()
    open_tests(page)
    page.click("[data-action=openExam]")
    press(page, "Commencer le devoir")
    press(page, "Commencer")
    page.clock.run_for(62000)
    before = page.inner_text("[role=timer]")
    open_tab(page, "home")
    page.clock.run_for(300000)
    press(page, "Reprendre le devoir")
    after = page.inner_text("[role=timer]")
    page.clock.run_for(660000)
    is_ended = page.evaluate("helpers.get('exam').partIndex === 1") and "Problème" in read_card(
        page
    )
    check(
        "chronomètre : arrêté pendant l'absence, puis partie terminée à zéro",
        before == after == "10:58" and is_ended,
        [before, after, is_ended],
    )


def test_mock_exam(browser, check):
    """Passe une épreuve blanche : réponses tapées, reprise, langue et note.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tests(page)
    widths = [get_page_width(page)]
    press(page, "Préparer l’épreuve")
    page.click("[data-action=toggleChapter][data-value=suites]")
    widths.append(get_page_width(page))
    press(page, "Commencer l’épreuve")
    has_only_fields = page.locator(".card input[type=radio]").count() == 0
    fields = page.locator("[data-field]")
    count = fields.count()
    answers = page.evaluate("""
        helpers.get('exam').exerciseIds.automatismes
            .map((reference) => matthieu.getExercise(reference).questions[0].options[0])
    """)
    for index in range(count):
        fields.nth(index).locator(".inp").fill(answers[index])
    has_one_keyboard = page.locator("[data-field] .keys:visible").count() >= 1 and (
        page.locator("[data-field].is-open").count() == 1
    )
    widths.append(get_page_width(page))
    press(page, "Exercice suivant")
    page.reload()
    open_tests(page)
    press(page, "Reprendre l’épreuve")
    is_resumed = page.locator(".tabs [aria-pressed=true]").inner_text() == "Exercice 1"
    has_check = page.locator(".tabs .fc", has_text="Automatismes ✓").count() == 1
    chapters = page.evaluate("""
        helpers.get('exam').exerciseIds.exercices.map((id) => matthieu.getExercise(id).chapter)
    """)
    check(
        "épreuve blanche : réponses tapées, un clavier à la fois, reprise au même exercice",
        has_only_fields
        and count == 12
        and has_one_keyboard
        and is_resumed
        and has_check
        and "suites" not in chapters,
        [has_only_fields, count, has_one_keyboard, is_resumed, has_check, chapters],
    )
    press(page, "Rendre ma copie")
    press(page, "sans réponse")
    parts = page.evaluate("helpers.get('tests')[0].parts")
    is_provisional = "provisoire" in read_card(page)
    for index in range(4):
        page.select_option(f"m-language-grid [data-index='{index}']", "3")
    widths.append(get_page_width(page))
    press(page, "Ajouter à ma note")
    page.reload()
    mark = page.evaluate("matthieu.getMark(helpers.get('tests')[0])")
    open_tests(page)
    row = page.inner_text("table.tests tbody tr")
    check(
        "épreuve blanche : 12 automatismes justes, puis la langue ajoutée à la note",
        parts["automatismes"] == [12, 12]
        and is_provisional
        and mark == 8
        and "Épreuve" in row
        and "8/20" in row
        and max(widths) <= 320,
        [parts, is_provisional, mark, row, widths],
    )
