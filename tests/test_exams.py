"""Tests de niveau et devoirs blancs.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

from browser import get_page_width, open_tab, press, read_card


def open_tests(page):
    """Ouvre les tests, sous l'onglet « S'entraîner ».

    @param page: Page.
    @return: Rien.
    """
    open_tab(page, "choose")
    page.click("[data-screen=tests]")


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_level_test(browser, check)
    test_exam(browser, check)
    test_chapters(browser, check)


def test_level_test(browser, check):
    """Passe un test, l'interrompt et le reprend.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_tests(page)
    page.click("[data-action=startTest][data-level=methodes]")
    page.evaluate("matthieu.answerQuestion({ isCorrect: true })")
    page.wait_for_timeout(350)
    page.evaluate("matthieu.answerQuestion({ isCorrect: false, text: '<b>é' })")
    is_correction_hidden = "Correct" not in read_card(page)
    page.wait_for_timeout(350)
    question = page.inner_text(".card .q")
    page.reload()
    open_tests(page)
    page.click("[data-action=resumeTest]")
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
    """Choisit un chapitre pour un test, puis pour une série.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tests(page)
    page.click("[data-action=chooseChapter][data-value=derivation]")
    page.click("[data-action=startTest][data-level=bases]")
    ids = page.evaluate("helpers.get('runningTest').exerciseIds")
    is_filtered = len(ids) == 12 and all(name.startswith("de-") for name in ids)
    page.evaluate("matthieu.navigate('choose')")
    page.click("[data-key=skill][data-value=sd-rac]")
    page.click("[data-key=chapter][data-value=derivation]")
    skills = page.evaluate("helpers.get('draftFilters').skill")
    is_hidden = page.locator("[data-value=sd-rac]").count() == 0 and skills == []
    check(
        "chapitre au choix pour les tests et les séries",
        is_filtered and is_hidden and get_page_width(page) <= 320,
        [ids, skills],
    )


def test_exam(browser, check):
    """Passe un devoir blanc entier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    open_tests(page)
    page.click("[data-action=introduceExam]")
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
        "devoir blanc : réponses gardées, repris après fermeture, noté par partie",
        has_check and is_kept and is_resumed and has_marks,
        [has_check, is_kept, is_resumed, parts],
    )
    page.locator("details.cor summary").last.click()
    has_corrections = page.locator("details.cor[open] .ro.bad").count() >= 4
    widths.append(get_page_width(page))
    check(
        "devoir blanc : solutions, et rien ne déborde",
        has_corrections and max(widths) <= 320,
        widths,
    )
