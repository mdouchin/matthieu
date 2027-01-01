---
skill: au-alg
method: On suit le programme ligne par ligne, en notant la valeur de chaque variable. `range(5)` fait tourner la boucle cinq fois.
---

# Lire un programme en Python

## au-alg-01

- draw: a = 2..9 ; b = 2..5 ; c = 1..9
- figure: code: a = {a} | a = {b}*a + {c} | print(a)
- question: Que fait afficher ce programme ?
- expect: number
- answer: {b*a + c}
- wrong: {a}
- wrong: {b*(a + c)}
- wrong: {b + a + c}
- solution: La deuxième ligne remplace `a` par le résultat du calcul :
- solution: ${b} × {a} + {c} = {b*a + c}$

## au-alg-02

- draw: t = 10 | 20 | 30 | 40
- question: Un prix `p` augmente de ${t} %$. Quelle ligne calcule le nouveau prix ?
- expect: choice
- answer: `p = p*1.{t/10}`
- wrong: `p = p*0.{t/10}`
- wrong: `p = p + 0.{t/10}`
- wrong: `p = p + {t}`
- solution: Augmenter de ${t} %$, c’est multiplier par ${dec: 1 + t/100}$. En Python, la virgule s’écrit avec un point.

## au-alg-03

- draw: s = 0..3 ; k = 2..5 ; n = 3..5
- figure: code: s = {s} | for k in range({n}): | → s = s + {k} | print(s)
- question: Que fait afficher ce programme ?
- expect: number
- answer: {s + k*n}
- wrong: {s + k}
- wrong: {s + k*(n + 1)}
- wrong: {s + k*(n - 1)}
- solution: La boucle tourne ${n}$ fois, et ajoute ${k}$ à chaque tour :
- solution: ${s} + {n} × {k} = {s + k*n}$

## au-alg-04

- draw: a = 2..15 ; b = 5 | 8 | 10
- where: a ≠ b
- figure: code: a = {a} | if a > {b}: | → a = a - {b} | else: | → a = 2*a | print(a)
- question: Que fait afficher ce programme ?
- expect: number
- answer: {if: a > b | {a - b} | {2*a}}
- wrong: {if: a > b | {2*a} | {a - b}}
- wrong: {if: a > b | {2*(a - b)} | {2*a - b}}
- wrong: {a}
- solution: {if: a > b | ${a} > {b}$ : la condition est vraie, on exécute `a = a - {b}`. | ${a}$ n’est pas plus grand que ${b}$ : on va au `else`, et on exécute `a = 2*a`.}
- solution: Le programme affiche {if: a > b | {a - b} | {2*a}}.

## au-alg-05

- draw: a = 2..5 ; b = 1..9 ; v = 2..6
- figure: code: def f(x): | → return {a}*x**2 + {b} | print(f({v}))
- question: Que fait afficher ce programme ?
- expect: number
- answer: {a*v^2 + b}
- wrong: {(a*v)^2 + b}
- wrong: {2*a*v + b}
- wrong: {a*(v^2 + b)}
- solution: En Python, `x**2` est le carré de $x$. Il passe avant la multiplication.
- solution: ${a} × {v}^2 + {b} = {a*v^2 + b}$
