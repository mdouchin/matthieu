---
skill: au-pui
method: $a^m × a^n = a^(m + n)$, $a^m/a^n = a^(m - n)$ et $(a^m)^n$ a pour exposant $m × n$. Un exposant négatif donne l’inverse : $10^(-3) = 0,001$.
---

# Calculer avec des puissances

## au-pui-01

- draw: a = 2 | 3 | 5 | 7 | 10 ; m = 2..9 ; n = -6..8
- where: n ≠ 0 ; n ≠ 1 ; m + n ≠ 0 ; m + n ≠ 1
- question: Simplifiez ${a}^{m} × {a}^({n})$.
- expect: choice
- answer: ${a}^({m + n})$
- wrong: ${a}^({m*n})$
- wrong: ${a*a}^({m + n})$
- wrong: ${a}^({m - n})$
- solution: On additionne les exposants : ${m} + ({n}) = {m + n}$.

## au-pui-02

- draw: a = 2 | 3 | 5 | 10 ; m = 2..9 ; n = 2..9
- where: m ≠ n ; m - n ≠ 1
- question: Simplifiez ${a}^{m}/{a}^{n}$.
- expect: choice
- answer: ${a}^({m - n})$
- wrong: ${a}^({m + n})$
- wrong: ${a}^({n - m})$
- wrong: $1^({m - n})$
- solution: On soustrait les exposants : ${m} - {n} = {m - n}$.

## au-pui-03

- draw: a = 2 | 3 | 5 | 10 ; m = 2..6 ; n = 2..5
- where: m*n ≠ m + n
- question: Simplifiez $({a}^{m})^{n}$.
- expect: choice
- answer: ${a}^{m*n}$
- wrong: ${a}^{m + n}$
- wrong: ${a*n}^{m}$
- wrong: ${n} × {a}^{m}$
- solution: On multiplie les exposants : ${m} × {n} = {m*n}$.

## au-pui-04

- draw: a = 2..9 ; n = 1..4
- question: Donnez l’écriture décimale de ${a} × 10^({-n})$.
- expect: number
- answer: {dec: a/10^n}
- wrong: {a*10^n}
- wrong: {dec: a/10^(n + 1)}
- wrong: {dec: -a*10^n}
- solution: $10^({-n}) = {dec: 1/10^n}$
- solution: ${a} × {dec: 1/10^n} = {dec: a/10^n}$

## au-pui-05

- draw: a = 11..99 ; n = 3..6
- where: a/10 ≠ round(a/10)
- question: Quelle est l’écriture scientifique de ${a*10^(n - 1)}$ ?
- expect: choice
- answer: ${dec: a/10} × 10^{n}$
- wrong: ${a} × 10^{n - 1}$
- wrong: ${dec: a/10} × 10^{n - 1}$
- wrong: ${dec: a/100} × 10^{n + 1}$
- solution: Le premier nombre est entre $1$ et $10$ : ${dec: a/10}$. La virgule a été déplacée de ${n}$ rangs.

## au-pui-06

- draw: a = 2 | 3 | 4 | 5 | 10 ; n = 1..3
- where: a*n ≠ a^n
- question: Écrivez ${a}^({-n})$ sous la forme d’une fraction.
- expect: number
- answer: {1/a^n}
- wrong: {-a^n}
- wrong: {-a*n}
- wrong: {1/(a*n)}
- solution: Un exposant négatif donne l’inverse :
- solution: ${a}^({-n}) = 1/{a}^{n} = {1/a^n}$

## au-pui-07

- draw: a = 2..9 ; b = 1..4
- question: Calculez ${a} × 10^(-3) + {b} - 1/10$. Donnez une écriture décimale.
- expect: number
- answer: {dec: a/1000 + b - 1/10}
- wrong: {dec: a/100 + b - 1/10}
- wrong: {dec: a/1000 + b + 1/10}
- wrong: {dec: a/1000 + b - 1/100}
- solution: ${a} × 10^(-3) = {dec: a/1000}$ et $1/10 = 0,1$.
- solution: ${dec: a/1000} + {b} - 0,1 = {dec: a/1000 + b - 1/10}$

## au-pui-08

- draw: n = 3..9
- question: Simplifiez $2^{n} + 2^{n}$.
- expect: choice
- answer: $2^{n + 1}$
- wrong: $2^{2*n}$
- wrong: $4^{n}$
- wrong: $4^{2*n}$
- solution: On additionne deux fois le même nombre : $2 × 2^{n} = 2^{n + 1}$.
- solution: On n’additionne les exposants que pour un produit.
