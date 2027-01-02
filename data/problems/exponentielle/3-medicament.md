---
id: ex-prb-3
level: methodes
skill: ex-prb
sheet: exp-etudier
draw: a = 2..9 ; d = 2..5
---

# Le comprimé

On avale un comprimé. La concentration du médicament dans le sang, en mg/L, après $x$ heures est $f(x) = {a}xe^(-x/{d})$, pour $x ≥ 0$.

## Question

- sheet: exp-deriver
- question: Dérivez ce produit, puis mettez l’exponentielle en facteur. Quelle est l’expression de $f'(x)$ ?
- expect: function
- answer: {a}(1 - x/{d})e^(-x/{d})
- wrong: {a}e^(-x/{d})
- wrong: {a}(1 + x/{d})e^(-x/{d})
- wrong: {a}(1 - x)e^(-x/{d})
- hint: La dérivée de $e^(-x/{d})$ est $-1/{d} × e^(-x/{d})$.
- solution: On pose $u(x) = {a}x$ et $v(x) = e^(-x/{d})$, donc $u'(x) = {a}$ et $v'(x) = -1/{d} × e^(-x/{d})$.
- solution: $f'(x) = {a}e^(-x/{d}) - {a}x/{d} × e^(-x/{d})$
- solution: $f'(x) = {a}(1 - x/{d})e^(-x/{d})$

## Question

- question: Étudiez le signe de $f'(x)$. Après combien d’heures la concentration est-elle la plus forte ?
- expect: number
- answer: {d}
- wrong: {1/d}
- wrong: {a}
- wrong: {a*d}
- hint: L’exponentielle est positive : il reste le signe de $1 - x/{d}$.
- solution: ${a}$ et $e^(-x/{d})$ sont positifs : $f'(x)$ a le signe de $1 - x/{d}$.
- solution: $1 - x/{d} = 0$ quand $x = {d}$. Avant, $f'(x)$ est positif ; après, il est négatif.
- solution: La concentration est maximale après {d} heures.

## Question

- question: Quelle est la valeur exacte de cette concentration maximale, en mg/L ?
- expect: number
- answer: {a*d}/e
- wrong: {a*d}e
- wrong: {a*d}
- wrong: {a}/e
- hint: Calculez $f({d})$.
- solution: On remplace $x$ par {d} : l’exposant vaut $-{d}/{d} = -1$.
- solution: $f({d}) = {a} × {d} × e^(-1) = {a*d}/e$

## Question

- sheet: exp-regles
- question: Comparez avec la concentration deux fois plus tard, après {2*d} heures : quelle est la valeur exacte de $f({2*d})/f({d})$ ?
- expect: number
- answer: 2/e
- wrong: 2
- wrong: 1/e
- wrong: 2e
- hint: $f({2*d}) = {2*a*d}e^(-2)$.
- solution: $f({2*d}) = {a} × {2*d} × e^(-2) = {2*a*d}e^(-2)$
- solution: On divise : ${2*a*d}/{a*d} = 2$, et $e^(-2)/e^(-1) = e^(-1)$.
- solution: Le quotient vaut $2 × e^(-1) = 2/e$, environ 0,74.
