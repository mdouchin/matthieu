---
skill: au-equ
method: On isole $x$ : un terme change de côté en changeant de signe, un facteur passe en diviseur.
---

# Résoudre une équation

## au-equ-01

- draw: a = 2..9 ; r = -6..6 ; b = -9..9
- where: b ≠ 0 ; r ≠ 0
- question: Résolvez l’équation ${a}x + {b} = {a*r + b}$.
- expect: set
- answer: {r}
- wrong: {-r}
- wrong: {(a*r + 2*b)/a}
- wrong: {a*r}
- solution: ${a}x = {a*r}$
- solution: $x = {a*r}/{a} = {r}$

## au-equ-02

- draw: a = 3..9 ; c = 2..8 ; r = -6..6 ; b = -9..9
- where: a > c ; r ≠ 0 ; b ≠ 0 ; d ≠ 0
- let: d = (a - c)*r + b
- question: Résolvez l’équation ${a}x + {b} = {c}x + {d}$.
- expect: set
- answer: {r}
- wrong: {-r}
- wrong: {(d - b)/(a + c)}
- wrong: {(d + b)/(a - c)}
- solution: On regroupe les $x$ d’un côté : ${a - c}x = {d - b}$.
- solution: On divise par ${a - c}$ : $x = {r}$.

## au-equ-03

- draw: a = 2..12
- question: Résolvez l’équation $x^2 = {a^2}$.
- expect: set
- answer: {-a} ; {a}
- wrong: {a}
- wrong: {dec: a^2/2}
- wrong: {-a^2} ; {a^2}
- solution: Deux nombres opposés ont le même carré : ${a}$ et ${-a}$.

## au-equ-04

- draw: a = 2..9 ; b = 2..9
- where: a ≠ b
- question: Résolvez l’équation ${a}/x = {b}$.
- expect: set
- answer: {a/b}
- wrong: {b/a}
- wrong: {a*b}
- wrong: {a - b}
- solution: On multiplie par $x$ : ${a} = {b}x$. Puis on divise par ${b}$ : $x = {a/b}$.

## au-equ-05

- draw: k = 2..6 ; a = 2..9
- question: Résolvez l’équation ${k}x^2 = {k*a^2}$.
- expect: set
- answer: {-a} ; {a}
- wrong: {a}
- wrong: {-k*a} ; {k*a}
- wrong: {dec: a*a/2}
- solution: On divise par ${k}$ : $x^2 = {a^2}$.
- solution: Il y a deux solutions : ${-a}$ et ${a}$.

## au-equ-06

- draw: a = -9..9 ; b = -6..6 ; c = -6..6
- where: abs(a) > 1 ; b ≠ 0 ; k ≠ 0 ; c ≠ 0 ; abs(k) ≠ 1 ; abs(k) ≠ abs(a)
- let: k = c - b
- question: Résolvez l’équation ${a}/x + {b} = {c}$.
- expect: set
- answer: {a/k}
- wrong: {k/a}
- wrong: {a*k}
- wrong: {-a/k}
- solution: On isole la fraction : ${a}/x = {k}$.
- solution: On multiplie par $x$, puis on divise par ${k}$ : $x = {a/k}$.

## au-equ-07

- draw: a = 2..30
- question: Combien l’équation $x^2 = {-a}$ a-t-elle de solutions ?
- expect: number
- answer: 0
- wrong: 1
- wrong: 2
- wrong: {a}
- solution: Un carré n’est jamais négatif : aucun nombre ne convient.

## au-equ-08

- draw: a = 3..9 ; c = 1..6 ; r = -5..5 ; b = -9..9
- where: a > c ; r ≠ 0 ; b ≠ 0 ; d ≠ 0
- let: d = (c - a)*r + b
- question: Résolvez l’équation ${-a}x + {b} = {-c}x + {d}$.
- expect: set
- answer: {r}
- wrong: {-r}
- wrong: {-(d - b)/(a + c)}
- wrong: {(d + b)/(a - c)}
- solution: On ajoute ${a}x$ des deux côtés : ${b} = {a - c}x + {d}$.
- solution: ${a - c}x = {b - d}$, donc $x = {r}$.
