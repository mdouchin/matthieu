---
skill: au-geq
method: Pour résoudre $f(x) = k$, on trace la droite horizontale $y = k$. Les solutions sont les abscisses des points où elle coupe la courbe.
---

# Équation sur un graphique

## au-geq-01

- draw: s = -1 | 1 ; m = -2..2 ; d = 1 | 2 ; c = -4..4
- where: abs(k) ≤ 4 ; m ≠ 0
- let: k = c + s*d^2
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe de $f$. Résolvez $f(x) = {k}$.
- expect: set
- answer: {m - d} ; {m + d}
- wrong: {m + d}
- wrong: {-m - d} ; {-m + d}
- wrong: {c} ; {k}
- solution: On trace la droite $y = {k}$. Elle coupe la courbe aux points d’abscisses ${m - d}$ et ${m + d}$.
- solution: curve: {s}(x - ({m}))^2 + {c} & {k} | x: -5..5 | y: -5..5 | points: ({m - d} ; {k}) ({m + d} ; {k}) | numbers

## au-geq-02

- draw: s = -1 | 1 ; m = -1..1 ; c = -3..3 ; k = -4..4
- let: n = 1 + sign((k - c)*s)
- figure: curve: {s}(x - ({m}))^2 + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction $f$ du second degré. Combien l’équation $f(x) = {k}$ a-t-elle de solutions ?
- expect: number
- answer: {n}
- wrong: {n + 1}
- wrong: {if: n > 0 | {n - 1} | 3}
- wrong: {if: n = 1 | 3 | {2 - n}}
- solution: La droite $y = {k}$ {if: n = 0 | ne coupe pas la courbe | coupe la courbe {if: n = 1 | une seule fois | deux fois}}.
- solution: curve: {s}(x - ({m}))^2 + {c} & {k} | x: -5..5 | y: -5..5 | numbers

## au-geq-03

- draw: s = -1 | 1 ; m = -2..2 ; d = 1 | 2 | 3 ; c = -3..3
- where: abs(k) ≤ 4 ; m ≠ 0
- let: k = c + s*d
- figure: curve: {s}abs(x - ({m})) + {c} | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe de $f$. Résolvez $f(x) = {k}$.
- expect: set
- answer: {m - d} ; {m + d}
- wrong: {m - d}
- wrong: {-m - d} ; {-m + d}
- wrong: {c} ; {k}
- solution: La droite $y = {k}$ coupe la courbe aux points d’abscisses ${m - d}$ et ${m + d}$.

## au-geq-04

- draw: s = -1 | 1 ; m = -1..1 ; k = -4 | -2 | -1 | 0 | 1 | 2 | 4
- let: n = 2 + sign(3 - abs(k))
- figure: curve: {s}(x - ({m}))((x - ({m}))^2 - 9)/3 | x: -5..5 | y: -5..5 | numbers
- question: Voici la courbe d’une fonction $f$ du troisième degré. Combien l’équation $f(x) = {k}$ a-t-elle de solutions ?
- expect: number
- answer: {n}
- wrong: {if: n = 3 | 1 | 3}
- wrong: 2
- wrong: 0
- solution: La droite $y = {k}$ coupe la courbe {if: n = 3 | trois fois | une seule fois}.
- solution: curve: {s}(x - ({m}))((x - ({m}))^2 - 9)/3 & {k} | x: -5..5 | y: -5..5 | numbers
