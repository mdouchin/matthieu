---
id: lo-prb-9
level: defis
skill: lo-prb
sheet: lo-python
draw: p = 5 | 11 | 17 | 41
---

# Chercher un contre-exemple avec Python

Léa affirme : « Pour tout entier naturel $n$, le nombre $n^2 + n + {p}$ est premier. » Elle a vérifié pour $n = 0$, $n = 1$ et $n = 2$. Un nombre *premier* a exactement deux diviseurs positifs : 1 et lui-même.

## Question

- question: Calculez ce nombre pour $n = 2$.
- expect: number
- answer: {p + 6}
- wrong: {p + 4}
- wrong: {p + 2}
- wrong: {p + 8}
- hint: $2^2 + 2 + {p}$
- solution: $2^2 + 2 + {p} = {p + 6}$
- solution: {p + 6} est premier. Mais trois exemples ne prouvent pas un « pour tout ».

## Question

- question: Quelle est la négation de l’affirmation de Léa ?
- expect: choice
- answer: il existe un entier naturel $n$ tel que $n^2 + n + {p}$ n’est pas premier
- wrong: pour tout entier naturel $n$, $n^2 + n + {p}$ n’est pas premier
- wrong: il existe un entier naturel $n$ tel que $n^2 + n + {p}$ est premier
- hint: « Pour tout » devient « il existe ».
- solution: On change le quantificateur, et on nie la suite.
- solution: Un tel entier $n$ est un contre-exemple.

## Question

- question: Essayons $n = {p}$. Alors $n^2 + n + {p}$ est un multiple de {p}. Calculez le quotient de ce nombre par {p}.
- expect: number
- answer: {p + 2}
- wrong: {p + 1}
- wrong: {p}
- wrong: {2*p}
- hint: Mettez {p} en facteur dans ${p}^2 + {p} + {p}$.
- solution: ${p}^2 + {p} + {p} = {p}({p} + 1 + 1) = {p} × {p + 2}$
- solution: Ce nombre a d’autres diviseurs que 1 et lui-même : il n’est pas premier. L’affirmation est fausse.

## Question

- figure: code: n = 0 | while is_prime(n*n + n + {p}): | → n = n + 1 | print(n)
- question: La fonction `is_prime` renvoie `True` si son nombre est premier. Que donne ce programme ?
- expect: choice
- answer: le plus petit contre-exemple
- wrong: le plus grand contre-exemple
- wrong: le nombre de contre-exemples
- wrong: il ne s’arrête jamais
- hint: La boucle continue tant que le nombre est premier.
- solution: La boucle avance tant que l’affirmation est vraie pour `n`. Elle s’arrête au premier `n` pour lequel elle est fausse.
- solution: On sait qu’elle s’arrête, car $n = {p}$ est un contre-exemple.

## Question

- question: Ce programme affiche-t-il {p} ?
- expect: choice
- answer: non : $n = {p - 1}$ donne ${p}^2$
- wrong: oui : avant {p}, le nombre est toujours premier
- wrong: on ne peut pas savoir
- hint: Calculez $n^2 + n + {p}$ pour $n = {p - 1}$.
- solution: $n^2 + n = n(n + 1)$. Pour $n = {p - 1}$, on obtient ${p - 1} × {p} + {p} = {p} × {p} = {p^2}$.
- solution: {p^2} n’est pas premier : {p - 1} est aussi un contre-exemple, plus petit que {p}.
