---
id: ex-prb-8
level: defis
skill: ex-prb
sheet: exp-etudier
draw: k = 2..9
---

# Le câble entre deux poteaux

Un câble souple pend entre deux poteaux. Sa forme n’est pas une parabole : sa hauteur, en mètres, est donnée par $f(x) = {k}(e^x + e^(-x))$, où $x$ est l’écart avec le milieu, en centaines de mètres.

## Question

- sheet: parite
- question: Calculez $f(-x)$. Que peut-on dire de la fonction $f$ ?
- expect: choice
- answer: elle est paire
- wrong: elle est impaire
- wrong: elle n’est ni paire ni impaire
- hint: Remplacez $x$ par $-x$ : les deux exponentielles s’échangent.
- solution: $f(-x) = {k}(e^(-x) + e^x) = f(x)$
- solution: La fonction est paire : le câble est symétrique par rapport au milieu.

## Question

- sheet: exp-deriver
- question: Donnez $f'(x)$.
- expect: function
- answer: {k}(e^x - e^(-x))
- wrong: {k}(e^x + e^(-x))
- wrong: {k}(e^(-x) - e^x)
- wrong: {2*k}e^x
- hint: La dérivée de $e^(-x)$ est $-e^(-x)$.
- solution: La dérivée de $e^x$ est $e^x$, et celle de $e^(-x)$ est $-e^(-x)$ :
- solution: $f'(x) = {k}(e^x - e^(-x))$

## Question

- sheet: exp-equations
- question: $f'(x)$ a le signe de $e^x - e^(-x)$. Résolvez $e^x > e^(-x)$.
- expect: interval
- answer: ]0 ; +∞[
- wrong: ]-∞ ; 0[
- wrong: ℝ
- wrong: ]1 ; +∞[
- hint: L’exponentielle garde l’ordre : comparez les exposants.
- solution: L’exponentielle est strictement croissante : on compare les exposants.
- solution: $x > -x$
- solution: $2x > 0$, donc $x > 0$.
- solution: $S = ]0 ; +∞[$

## Question

- question: $f$ est donc décroissante avant 0, et croissante après. Quelle est la hauteur du câble au point le plus bas, en mètres ?
- expect: number
- answer: {2*k}
- wrong: {k}
- wrong: 0
- wrong: {k}e
- hint: Calculez $f(0)$.
- solution: Le minimum est atteint en 0, au milieu :
- solution: $f(0) = {k}(e^0 + e^0) = {k} × 2 = {2*k}$

## Question

- sheet: exp-transformer
- question: Développez $(e^x + e^(-x))^2$.
- expect: expo
- answer: e^(2x) + 2 + e^(-2x)
- wrong: e^(2x) + e^(-2x)
- wrong: e^(x^2) + 2 + e^(-x^2)
- wrong: e^(2x) + 1 + e^(-2x)
- hint: Identité remarquable $(a + b)^2$, avec $e^x × e^(-x) = 1$.
- solution: Identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$, avec $ab = e^x × e^(-x) = e^0 = 1$ :
- solution: $(e^x + e^(-x))^2 = e^(2x) + 2 × 1 + e^(-2x) = e^(2x) + 2 + e^(-2x)$
- solution: La hauteur vérifie donc $(f(x))^2 = {k^2}(e^(2x) + 2 + e^(-2x))$.
