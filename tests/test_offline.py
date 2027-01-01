"""Application servie par un site, puis ouverte sans réseau.

@author Michaël Douchin
@date 2026-12-30
@license GPL-3.0-or-later
"""

import functools
import http.server
import threading

from browser import PROJECT_DIR, TIMEOUT


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    """Sert dist/ sans rien écrire dans le terminal."""

    def log_message(self, *_args):
        """Ignore les messages.

        @return: Rien.
        """


def run(browser, check):
    """Ouvre le site, coupe le serveur, puis rouvre l'application.

    @param browser: Navigateur de test.
    @param check: Fonction qui enregistre une vérification.
    @return: Rien.
    """
    handler = functools.partial(QuietHandler, directory=str(PROJECT_DIR / "dist"))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    context = browser.create_context()
    page = context.new_page()
    page.set_default_timeout(TIMEOUT)
    page.goto(url)
    page.evaluate("navigator.serviceWorker.ready.then(() => true)")
    page.evaluate("helpers.skipWelcome()")
    server.shutdown()
    server.server_close()
    page.close()
    page = context.new_page()
    page.set_default_timeout(TIMEOUT)
    page.goto(url)
    is_opened = page.is_visible(".chrow")
    check("application installée : ouverte sans réseau, progression gardée", is_opened)
    context.close()
