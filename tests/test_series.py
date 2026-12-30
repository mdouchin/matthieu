"""Exercices et séries libres.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

import sys

from browser import open_tab, press, read_card, start_series


def run(browser, check):
    """Lance les tests de ce fichier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    test_exercises(browser, check)
    test_typing(browser, check)
    test_work_lines(browser, check)
    test_variation_table(browser, check)
    test_problem(browser, check)
    test_choices(browser, check)
    test_result(browser, check)


def test_exercises(browser, check):
    """Affiche et résout tous les exercices, sur un petit téléphone.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    page.set_default_timeout(120000)
    draw_count = 20 if "--complet" in sys.argv else 2
    problems = page.evaluate("(count) => helpers.tryExercises(count)", draw_count)
    check("les exercices s'affichent, se corrigent et tiennent à 320 px", not problems, problems)


def test_typing(browser, check):
    """Vérifie la saisie d'une réponse : aperçu, touches et messages sans pénalité.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("helpers.showExercise('sd-fac-04#1')")
    answer = page.evaluate("helpers.get('series').exercise.questions[0].options[0]")
    page.fill(".inp", "x")
    page.click("[data-key='²']")
    is_previewed = page.locator(".preview sup").inner_text() == "2"
    for key in ("+", "−", "×", "/"):
        page.click(f"[data-key='{key}']")
    has_operators = page.input_value(".inp") == "x²+−×/"
    page.fill(".inp", "(x-1")
    press(page, "Valider")
    is_unreadable = "pas à lire" in read_card(page)
    expanded = page.evaluate("""
        helpers.get('series').exercise.questions[0].text.match(/= ([^$]+)\\$/)[1]
    """)
    page.fill(".inp", expanded)
    press(page, "Valider")
    is_other_form = "pas la forme demandée" in read_card(page)
    is_free = page.evaluate("helpers.get('series').phase") == "question"
    page.fill(".inp", answer)
    page.keyboard.press("Enter")
    page.keyboard.press("Enter")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    check(
        "saisie : aperçu, touches, et écriture à reprendre sans erreur comptée",
        is_previewed
        and has_operators
        and is_unreadable
        and is_other_form
        and is_free
        and is_correct,
        [is_previewed, has_operators, is_unreadable, is_other_form, is_free, is_correct],
    )
    page.evaluate("helpers.showExercise('sd-equ-04#1')")
    press(page, "Un coup de pouce")
    is_hint_shown = "Coup de pouce :" in read_card(page)
    press(page, "Choisir parmi")
    has_choices = page.locator(".opt").count() == 4
    page.reload()
    is_kept = page.evaluate("helpers.get('isTypingMode')") is False
    check(
        "coup de pouce, et choix entre taper et choisir retenu",
        is_hint_shown and has_choices and is_kept,
        [is_hint_shown, has_choices, is_kept],
    )


def test_work_lines(browser, check):
    """Écrit un calcul ligne à ligne, reprend une ligne, puis se sert du brouillon.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("helpers.showExercise('sd-equ-04#1')")
    first, second = page.evaluate(
        "helpers.get('series').exercise.questions[0].options[0].split(' ; ')"
    )
    for line in ("Δ = 25 - 24 = 2", f"x1 = {first}"):
        page.fill(".inp", line)
        page.keyboard.press("Enter")
    is_wrong_marked = page.locator(".work .n").count() == 1
    page.click("[data-line='0']")
    page.keyboard.press("Backspace")  # le curseur est à la fin de la ligne reprise
    page.keyboard.type("1")
    page.keyboard.press("Enter")
    is_fixed = page.locator(".work .y").count() == 1 and page.locator(".work .n").count() == 0
    press(page, "Un coup de pouce")
    is_kept = page.locator(".work li").count() == 2
    page.fill(".inp", "x^2 = 4")
    press(page, "Valider")
    is_guided = "Terminez par une ligne" in read_card(page)
    page.fill(".inp", f"x2 = {second}")
    press(page, "Valider")
    is_correct = page.evaluate("helpers.get('series').score") == 1
    has_steps = page.locator(".work li").count() == 3 and page.locator(".chain").count() > 0
    check(
        "calcul ligne à ligne : vérifié, repris, gardé, et réponse sur deux lignes",
        is_wrong_marked and is_fixed and is_kept and is_guided and is_correct and has_steps,
        [is_wrong_marked, is_fixed, is_kept, is_guided, is_correct, has_steps],
    )
    page.evaluate("helpers.showExercise('sd-cou-04#1')")
    press(page, "Un brouillon")
    page.fill(".inp", "2+3 = 5")
    page.keyboard.press("Enter")
    is_drafted = page.locator(".work .y").count() == 1 and page.locator(".opt").count() > 1
    is_free = page.evaluate("helpers.get('series').phase") == "question"
    check("brouillon au-dessus des réponses à choisir", is_drafted and is_free)


def test_variation_table(browser, check):
    """Complète un tableau de variations, incomplet puis faux, dans un problème avec sa figure.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open(width=320)
    page.evaluate("helpers.showExercise('sd-pro-9#1')")
    has_plan = page.locator(".plan .zone").count() == 1
    page.fill("[data-row=bounds][data-index='0']", "0")
    press(page, "Valider")
    is_guided = "Il manque une valeur" in read_card(page)
    press(page, "Un coup de pouce")
    is_kept = page.input_value("[data-row=bounds][data-index='0']") == "0"
    page.evaluate("helpers.fillTable(helpers.find('m-variation-table'), 'table: 0 ; 5 | 1 ↗ 2')")
    press(page, "Valider")
    is_wrong = "Pas tout à fait" in read_card(page)
    has_tables = page.locator(".done .vtable").count() == 3  # le sien, le bon, la solution
    check(
        "tableau de variations : guidé, gardé, corrigé à côté du bon",
        has_plan and is_guided and is_kept and is_wrong and has_tables,
        [has_plan, is_guided, is_kept, is_wrong, page.locator(".done .vtable").count()],
    )


def test_problem(browser, check):
    """Suit un problème guidé avec une erreur, au clavier.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    page.evaluate("helpers.showExercise('sd-pro-1#1')")
    page.fill(".inp", "999")
    press(page, "Valider")
    is_corrected = "Pas tout à fait" in read_card(page) and page.locator(".inp").count() == 0
    page.keyboard.press("Enter")
    is_next = "Question 2 sur 4" in read_card(page)
    for index in range(1, 4):
        answer = page.evaluate(
            "(index) => helpers.get('series').exercise.questions[index].options[0]", index
        )
        page.fill(".inp:not([readonly])", answer)
        press(page, "Valider")
        if index < 3:
            page.keyboard.press("Enter")
    is_passed = page.evaluate("helpers.get('series').answer.isCorrect")
    is_counted = "3 questions sur 4" in read_card(page)
    check(
        "problème : une question à la fois, une erreur permise",
        is_corrected and is_next and is_passed and is_counted,
        [is_corrected, is_next, is_passed, is_counted],
    )


def test_choices(browser, check):
    """Vérifie l'écran « S'exercer » et le passage d'un écran à l'autre.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    open_tab(page, "choose")
    page.click(".fc[data-value=bases]")
    page.click(".all[data-group='0']")
    page.click(".fc[data-value=sd-equ]")
    page.click("[data-action=start]")
    is_filtered = page.evaluate("""
        helpers.get('series').total === 10 && matthieu.getPool().every((exercise) =>
            exercise.level === 'bases' && matthieu.getGroupIndex(exercise.skill) === 0 &&
            exercise.skill !== 'sd-equ')
    """)
    check("choix par niveau et compétence", is_filtered)
    question = page.evaluate("helpers.get('series').exercise.ref")
    open_tab(page, "choose")
    page.click(".fc[data-value=defis]")
    press(page, "Reprendre ma série")
    is_kept = page.evaluate("helpers.get('series').exercise.ref") == question
    check("changer d'écran ne perd pas la question", is_kept)
    start_series(page)
    has_long = page.evaluate("matthieu.getPool().some(matthieu.isLong)")
    check("exercices longs jamais mélangés sans l'avoir choisi", not has_long)


def test_result(browser, check):
    """Vérifie l'abandon d'une question et le bilan d'une série.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    page = browser.open()
    start_series(page, skill=["sd-equ", "sd-rac"])
    page.evaluate("helpers.showExercise('sd-equ-04#1')")
    start_series(page, skill=["sd-can"])
    page.evaluate("matthieu.store.patch('series', { total: 3 })")
    page.evaluate("matthieu.showExercise(matthieu.getExercise('sd-can-03#2'))")
    page.keyboard.press("Enter")
    is_unanswered = page.evaluate("helpers.get('series').phase") == "question"
    page.click("[data-action=giveUp]")
    is_mistake = page.evaluate("""
        helpers.get('series').score === 0 &&
        matthieu.getEntry(helpers.get('series').mistakes[0]).box === 0
    """)
    is_answer_shown = "Voici la réponse" in page.inner_text("m-correction")
    check(
        "« Je ne sais pas » compte comme une erreur",
        is_unanswered and is_mistake and is_answer_shown,
    )
    press(page, "Continuer")
    while page.evaluate("helpers.answer(true)"):
        pass
    result = read_card(page)
    is_complete = "2 réponses justes sur 3" in result and "À retenir" in result
    check("bilan de série", is_complete, result[:120])
