---
skill: au-zer
method: Pour $a ≠ 0$ : $a^1 = a$, $a^0 = 1$ et $a^(-1) = 1/a$. Quand l’exposant baisse de 1, on divise par $a$.
---

# Puissances 0, 1 et −1

## au-zer-01

- draw: a = 2..20
- question: Calculez ${a}^0$.
- expect: number
- answer: 1
- wrong: 0
- wrong: {a}
- wrong: -1
- solution: Un nombre non nul à la puissance 0 vaut 1 :
- solution: ${a}^0 = {a}^1/{a} = {a}/{a} = 1$

## au-zer-02

- draw: a = 2..20
- question: Calculez ${a}^1$.
- expect: number
- answer: {a}
- wrong: 1
- wrong: 0
- wrong: {a + 1}
- solution: La puissance 1 ne change pas le nombre : ${a}^1 = {a}$.

## au-zer-03

- draw: a = 2..12
- question: Calculez ${a}^(-1)$.
- expect: number
- answer: {1/a}
- wrong: {-a}
- wrong: 0
- wrong: {-1/a}
- solution: La puissance $-1$ donne l’inverse, pas l’opposé :
- solution: ${a}^(-1) = 1/{a}$

## au-zer-04

- draw: n = 3..20
- question: Calculez $(-1)^{n}$.
- expect: number
- answer: {(-1)^n}
- wrong: {-(-1)^n}
- wrong: {n}
- wrong: {-n}
- solution: C’est un produit de {n} facteurs, tous égaux à $-1$. {if: round(n/2)*2 = n | Ce nombre est pair, donc le résultat est positif : | Ce nombre est impair, donc le résultat est négatif :}
- solution: $(-1)^{n} = {(-1)^n}$

## au-zer-05

- draw: n = 3..20
- question: Calculez $1^{n}$.
- expect: number
- answer: 1
- wrong: {n}
- wrong: 0
- wrong: {n + 1}
- solution: On multiplie 1 par lui-même, autant de fois que l’on veut : $1^{n} = 1$.

## au-zer-06

- draw: a = 2 | 3 | 5 | 7 ; m = 3..8
- question: Simplifiez ${a}^{m} × {a}$.
- expect: choice
- answer: ${a}^{m + 1}$
- wrong: ${a}^{m}$
- wrong: ${a^2}^{m}$
- wrong: ${a}^{2*m}$
- solution: Le second facteur a pour exposant 1, même s’il n’est pas écrit : ${a} = {a}^1$.
- solution: On ajoute les exposants : ${m} + 1 = {m + 1}$.
