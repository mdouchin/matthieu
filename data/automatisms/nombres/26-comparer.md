---
skill: au-cmp
method: On regarde le signe de la différence : si $a - b > 0$, alors $a > b$. Pour deux fractions, on les écrit avec le même dénominateur.
---

# Comparer deux nombres

## au-cmp-01

- draw: a = 1..7 ; b = 2..8 ; c = 1..7 ; d = 2..8
- where: a < b ; c < d ; b ≠ d ; z ≠ 0 ; gcd(a;b) = 1 ; gcd(c;d) = 1
- let: z = a*d - b*c
- question: Comparez ${a}/{b}$ et ${c}/{d}$.
- expect: choice
- answer: ${a}/{b} {if: z > 0 | > | <} {c}/{d}$
- wrong: ${a}/{b} {if: z > 0 | < | >} {c}/{d}$
- wrong: ${a}/{b} = {c}/{d}$
- solution: Avec le même dénominateur, ${b*d}$, les numérateurs sont ${a} × {d} = {a*d}$ et ${c} × {b} = {b*c}$.

## au-cmp-02

- draw: a = 2..9 ; b = 1..9 ; s = -1 | 1
- where: a ≠ b
- let: p = s*(a + b/10) ; q = s*(a + b/100)
- question: Quel est le plus grand de ces nombres ?
- expect: choice
- answer: ${if: s > 0 | {dec: p} | {dec: q}}$
- wrong: ${if: s > 0 | {dec: q} | {dec: p}}$
- wrong: ${dec: s*(a + b/10) - 1}$
- solution: {if: s > 0 | ${dec: p}$ a plus de dixièmes que ${dec: q}$. | Pour deux nombres négatifs, le plus grand est le plus proche de $0$.}

## au-cmp-03

- draw: d = -9..9
- where: d ≠ 0
- question: On sait que $a - b = {d}$. Que peut-on dire ?
- expect: choice
- answer: $a {if: d > 0 | > | <} b$
- wrong: $a {if: d > 0 | < | >} b$
- wrong: $a = {d}b$
- wrong: On ne peut pas comparer $a$ et $b$
- solution: La différence $a - b$ est {if: d > 0 | positive : $a$ est le plus grand | négative : $a$ est le plus petit}.

## au-cmp-04

- draw: a = 2..8 ; n = 1..4 ; m = 2 | 3 | 5 | 6 | 7 | 10
- where: a > n ; n^2 ≠ m
- question: On pose $A = {a} + √{m}$ et $B = {a - n} + 2√{m}$. Que peut-on dire ?
- expect: choice
- answer: $A {if: n^2 > m | > | <} B$
- wrong: $A {if: n^2 > m | < | >} B$
- wrong: $A = B$
- wrong: On ne peut pas comparer $A$ et $B$
- solution: On calcule la différence : $A - B = {n} - √{m}$.
- solution: Comme ${n}^2 = {n^2}$, le nombre ${n}$ est plus {if: n^2 > m | grand | petit} que $√{m}$ : la différence est {if: n^2 > m | positive | négative}.

## au-cmp-05

- draw: t = 1..9
- question: Quel est le plus grand de ces trois nombres ?
- expect: choice
- answer: $√{dec: t/10}$
- wrong: ${dec: t/10}$
- wrong: ${dec: t/10}^2$
- solution: Entre $0$ et $1$, le carré est plus petit que le nombre : ${dec: t/10}^2 = {dec: t*t/100}$.
- solution: La racine carrée, au contraire, est plus grande.
