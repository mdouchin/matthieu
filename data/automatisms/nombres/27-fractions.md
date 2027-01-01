---
skill: au-fra
method: Pour additionner, on prend le même dénominateur. Pour multiplier, haut par haut et bas par bas. Diviser, c’est multiplier par l’inverse.
---

# Calculer avec des fractions

## au-fra-01

- draw: a = 1..5 ; b = 2..6 ; c = 1..5 ; d = 2..6
- where: b ≠ d ; gcd(a;b) = 1 ; gcd(c;d) = 1
- question: Calculez ${a}/{b} + {c}/{d}$.
- expect: number
- answer: {a/b + c/d}
- wrong: {(a + c)/(b + d)}
- wrong: {(a + c)/(b*d)}
- wrong: {a*c/(b*d)}
- solution: On écrit les deux fractions avec le dénominateur ${b*d}$ :
- solution: ${a*d}/{b*d} + {c*b}/{b*d} = {a/b + c/d}$

## au-fra-02

- draw: a = 2..7 ; b = 2..7 ; c = 2..7 ; d = 2..7
- where: gcd(a;b) = 1 ; gcd(c;d) = 1 ; a ≠ d ; b ≠ c
- question: Calculez ${a}/{b} × {c}/{d}$.
- expect: number
- answer: {a*c/(b*d)}
- wrong: {a*d/(b*c)}
- wrong: {(a + c)/(b + d)}
- wrong: {a*c/(b + d)}
- solution: On multiplie les numérateurs entre eux, et les dénominateurs entre eux :
- solution: $({a} × {c})/({b} × {d}) = {a*c/(b*d)}$

## au-fra-03

- draw: a = 2..7 ; b = 2..7 ; c = 2..7 ; d = 2..7
- where: gcd(a;b) = 1 ; gcd(c;d) = 1 ; a ≠ c ; b ≠ d
- question: Combien vaut ${a}/{b}$ divisé par ${c}/{d}$ ?
- expect: number
- answer: {a*d/(b*c)}
- wrong: {a*c/(b*d)}
- wrong: {b*c/(a*d)}
- wrong: {a*d/(b + c)}
- solution: Diviser par ${c}/{d}$, c’est multiplier par ${d}/{c}$ :
- solution: ${a}/{b} × {d}/{c} = {a*d/(b*c)}$

## au-fra-04

- draw: n = 1..4 ; a = 1..7 ; b = 2..8
- where: gcd(a;b) = 1
- question: Calculez ${n} - {a}/{b}$.
- expect: number
- answer: {n - a/b}
- wrong: {(n - a)/b}
- wrong: {n + a/b}
- wrong: {-n*a/b}
- solution: ${n*b}/{b} - {a}/{b} = {n - a/b}$

## au-fra-05

- draw: n = 2..5 ; d = 3..8 ; k = 2..5
- where: n < d ; gcd(n;d) = 1
- question: Les légumes occupent les ${n}/{d}$ d’un jardin. Les tomates occupent $1/{k}$ de cette partie. Quelle fraction du jardin est plantée en tomates ?
- expect: number
- answer: {n/(d*k)}
- wrong: {n*k/d}
- wrong: {n/d + 1/k}
- wrong: {(n + 1)/(d + k)}
- solution: Prendre une fraction d’une fraction, c’est multiplier :
- solution: $1/{k} × {n}/{d} = {n/(d*k)}$

## au-fra-06

- draw: a = 1..5 ; b = 2..6 ; c = 1..4 ; d = 2..5 ; g = 2..6
- where: gcd(a;b) = 1 ; gcd(c;d) = 1 ; gcd(g;d) = 1
- question: Calculez ${a}/{b} + {c}/{d} × {g}$.
- expect: number
- answer: {a/b + c*g/d}
- wrong: {(a/b + c/d)*g}
- wrong: {a/b + c/(d*g)}
- wrong: {(a + c*g)/(b + d)}
- solution: La multiplication est prioritaire : ${c}/{d} × {g} = {c*g/d}$.
- solution: ${a}/{b} + {c*g}/{d} = {a/b + c*g/d}$
