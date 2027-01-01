"""Dessin d'un clavier de téléphone, que le navigateur de test n'affiche pas.

@author: Michaël Douchin
@date: 2026-12-31
@license: GPL-3.0-or-later
"""

ROWS = ["azertyuiop", "qsdfghjklm", "⇧wxcvbn'⌫"]

STYLE = """
    * { -webkit-tap-highlight-color: transparent !important; }
    #phone { position: fixed; inset: auto 0 0; z-index: 90; padding: 8px 4px 16px;
        background: #d3d6dc; font: 400 20px system-ui, sans-serif; color: #111; }
    #phone div { display: flex; justify-content: center; gap: 5px; margin-top: 9px; }
    #phone span { flex: 0 1 31px; display: grid; place-items: center; height: 42px;
        border-radius: 6px; background: #fff; }
    #phone .wide { flex: 1 0 44px; font-size: 15px; background: #b4b9c3; }
    #phone .space { flex: 1 0 170px; font-size: 15px; }
    #phone .pressed, .kb .pressed { background: #f6c344 !important;
        transition: none !important; }
"""

# Une lettre accentuée s'obtient par la touche de la lettre simple.
BASE_LETTERS = str.maketrans("àâéèêîôùç", "aaeeeiouc")


def draw_keyboard():
    """Écrit le clavier en HTML.

    @return: HTML.
    """
    rows = ["".join(draw_key(key) for key in row) for row in ROWS]
    last = '<span class="wide">123</span><span class="space" data-char=" ">espace</span>'
    rows.append(last + '<span class="wide" data-char="enter">entrée</span>')
    return "".join(f"<div>{row}</div>" for row in rows)


def draw_key(key):
    """Écrit une touche en HTML.

    @param key: Signe.
    @return: HTML.
    """
    class_name = ' class="wide"' if key in "⇧⌫" else ""
    return f'<span{class_name} data-char="{key}">{key}</span>'


def find_key(character):
    """Donne la touche où se trouve un caractère.

    @param character: Caractère tapé.
    @return: Valeur de l'attribut data-char.
    """
    return character.lower().translate(BASE_LETTERS)
