---
skill: su-pyt
sheet: python-boucle
---

# La boucle for en Python

## su-pyt-10

- level: bases
- draw: n = 4..12
- figure: code: for k in range({n}): | → print(k)
- question: Quel est le *dernier* nombre affiché ?
- expect: number
- answer: {n - 1}
- wrong: {n}
- wrong: {n + 1}
- wrong: 0
- hint: Quel est le premier nombre affiché ?
- solution: `k` commence à 0, et la boucle fait {n} tours.
- solution: Le dernier nombre est ${n} - 1 = {n - 1}$.

## su-pyt-11

- level: bases
- draw: a = 2..9 ; d = 3..9
- where: a ≠ d
- let: b = a + d
- question: Combien de tours la boucle `for k in range({a}, {b}):` fait-elle ?
- expect: number
- answer: {d}
- wrong: {d + 1}
- wrong: {d - 1}
- wrong: {b}
- hint: Le premier nombre compte, pas le dernier.
- solution: `k` va de {a} à {b - 1}. Le nombre de tours est la différence des deux nombres :
- solution: ${b} - {a} = {d}$

## su-pyt-12

- level: bases
- draw: n = 5..30
- question: On veut que `k` prenne toutes les valeurs entières de 1 à {n}, et seulement elles. Qu’écrit-on ?
- expect: choice
- answer: `range(1, {n + 1})`
- wrong: `range(1, {n})`
- wrong: `range({n})`
- wrong: `range({n + 1})`
- hint: Le dernier nombre écrit n’est jamais atteint.
- solution: Le premier nombre est la première valeur : 1.
- solution: Le second n’est pas atteint : pour aller jusqu’à {n}, on écrit {n + 1}.
- solution: C’est donc `range(1, {n + 1})`.

## su-pyt-13

- level: bases
- draw: a = 1..9 ; r = 2..6 ; n = 3..8
- figure: code: x = {a} | for k in range({n}): | → x = x + {r} | print(x)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a + n*r}
- wrong: {a + (n - 1)*r}
- wrong: {a + r}
- wrong: {a + (n + 1)*r}
- hint: Combien de fois ajoute-t-on {r} ?
- solution: La boucle fait {n} tours, et chaque tour ajoute {r} :
- solution: ${a} + {n} × {r} = {a + n*r}$

## su-pyt-14

- level: methodes
- draw: n = 3..8 ; a = 1..9 ; r = 2..6
- figure: code: x = {a} | for k in range({n}): | → x = x + {r} | → print(x) | print(x)
- question: Combien de nombres ce programme affiche-t-il en tout ?
- expect: number
- answer: {n + 1}
- wrong: {n}
- wrong: 2
- wrong: {2*n}
- hint: Une ligne `print` est décalée, l’autre non.
- solution: Le premier `print` est dans la boucle : il affiche un nombre par tour, donc {n} nombres.
- solution: Le second n’est pas décalé : il est exécuté une seule fois, après la boucle.
- solution: ${n} + 1 = {n + 1}$

## su-pyt-15

- level: methodes
- draw: n = 4..7
- figure: code: s = 0 | for k in range(1, {n + 1}): | → s = s + k | print(s)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n*(n + 1)/2}
- wrong: {n*(n - 1)/2}
- wrong: {n}
- wrong: {(n + 1)*(n + 2)/2}
- hint: Quelles valeurs `k` prend-il, et que fait-on de chacune ?
- solution: `k` va de 1 à {n}, et chaque tour ajoute `k` à `s`.
- solution: $1 + 2 + 3 + 4{if: n > 4 |  + 5}{if: n > 5 |  + 6}{if: n > 6 |  + 7} = {n*(n + 1)/2}$

## su-pyt-16

- level: methodes
- draw: a = 3..9
- figure: code: for k in range(1, 11): | → …
- question: Ce programme doit afficher la table de {a}, de ${a} × 1$ à ${a} × 10$. Quelle ligne manque ?
- expect: choice
- answer: `print({a}*k)`
- wrong: `print({a} + k)`
- wrong: `print({a}*10)`
- wrong: `print("{a}*k")`
- hint: Au premier tour, `k` vaut 1. Que doit-on afficher ?
- solution: `k` vaut 1, puis 2, et ainsi de suite jusqu’à 10. À chaque tour, on affiche ${a} × k$.
- solution: On écrit `print({a}*k)`. Entre guillemets, Python afficherait le texte, sans calculer.

## su-pyt-17

- level: defis
- draw: a = 2..5 ; n = 3..5
- figure: code: x = {a} | for k in range({n}): | → x = 2*x | print(x)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {a*2^n}
- wrong: {2*n*a}
- wrong: {a*2^(n - 1)}
- wrong: {a*2^(n + 1)}
- hint: Par quel nombre multiplie-t-on à chaque tour ?
- solution: Chaque tour multiplie `x` par 2, et la boucle fait {n} tours :
- solution: ${a} × 2^{n} = {a} × {2^n} = {a*2^n}$

## su-pyt-18

- level: defis
- draw: p = 2 | 3 | 5 ; n = 3..5
- figure: code: s = 0 | for k in range(0, {p*n + 1}, {p}): | → s = s + k | print(s)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {p*n*(n + 1)/2}
- wrong: {p*n*(n - 1)/2}
- wrong: {p*n}
- wrong: {n*(n + 1)/2}
- hint: `k` avance de {p} en {p}, à partir de 0.
- solution: `k` vaut 0, puis avance de {p} en {p} jusqu’à {p*n}.
- solution: On ajoute toutes ces valeurs :
- solution: $0 + {p} + {2*p} + {3*p}{if: n > 3 |  + {4*p}}{if: n > 4 |  + {5*p}} = {p*n*(n + 1)/2}$

## su-pyt-20

- level: defis
- draw: q = 2..6
- figure: code: s = 0 | x = 1 | for k in range(3): | → s = s + x | → x = {q}*x | print(s)
- question: Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {1 + q + q^2}
- wrong: {1 + q + q^2 + q^3}
- wrong: {q + q^2 + q^3}
- wrong: {q^3}
- hint: À chaque tour, on ajoute `x` *avant* de le multiplier.
- solution: Au premier tour, `s` vaut 1, puis `x` devient {q}.
- solution: Au deuxième tour, on ajoute {q}, puis `x` devient {q^2}.
- solution: Au troisième tour, on ajoute {q^2} :
- solution: $1 + {q} + {q^2} = {1 + q + q^2}$
