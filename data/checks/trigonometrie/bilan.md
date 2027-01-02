---
level: bases
---

# Bilan de départ

## bi-tr-01

- about: Périmètre d’un cercle
- draw: r = 2..9
- question: Quel est le périmètre exact d’un cercle de rayon {r} ?
- expect: number
- answer: {2*r}π
- wrong: {r}π
- wrong: {r^2}π
- wrong: {2*r}
- solution: Le périmètre d’un cercle de rayon $R$ est $2π × R$ :
- solution: $2π × {r} = {2*r}π$

## bi-tr-02

- about: Additionner des fractions
- draw: p = 2 | 3 | 4 | 6 ; a = 1..5 ; k = 1 | 2
- where: gcd(a;p) = 1 ; a < p ; a ≠ 2*p*k - a
- question: Calculez ${k} - {a}/{p}$.
- expect: number
- answer: {k - a/p}
- wrong: {(k - a)/p}
- wrong: {k + a/p}
- wrong: {a/p - k}
- solution: On écrit {k} avec le dénominateur {p} :
- solution: ${k} - {a}/{p} = {k*p}/{p} - {a}/{p} = {k - a/p}$

## bi-tr-03

- about: Théorème de Pythagore
- draw: m = 2..4 ; n = 1..3 ; k = 1 | 2
- where: n < m ; gcd(m;n) = 1
- let: a = k*(m^2 - n^2) ; b = 2*k*m*n ; c = k*(m^2 + n^2)
- question: Un triangle est rectangle. Son hypoténuse mesure {c} et un autre côté mesure {a}. Combien mesure le troisième côté ?
- expect: number
- answer: {b}
- wrong: {c - a}
- wrong: {b^2}
- wrong: {c + a}
- solution: D’après le théorème de Pythagore, le carré de ce côté est la différence des deux carrés :
- solution: ${c}^2 - {a}^2 = {c^2} - {a^2} = {b^2}$
- solution: $√{b^2} = {b}$

## bi-tr-04

- about: Cosinus et sinus dans un triangle rectangle
- draw: f = 0 | 1
- question: Dans un triangle rectangle, comment calcule-t-on le {if: f = 0 | cosinus | sinus} d’un angle aigu ?
- expect: choice
- answer: {if: f = 0 | côté adjacent divisé par hypoténuse | côté opposé divisé par hypoténuse}
- wrong: {if: f = 0 | côté opposé divisé par hypoténuse | côté adjacent divisé par hypoténuse}
- wrong: côté opposé divisé par côté adjacent
- wrong: {if: f = 0 | hypoténuse divisée par côté adjacent | hypoténuse divisée par côté opposé}
- solution: {if: f = 0 | Le cosinus utilise le côté adjacent, celui qui touche l’angle. | Le sinus utilise le côté opposé, celui qui ne touche pas l’angle.}
- solution: On divise par l’hypoténuse, le plus grand côté : le résultat est entre 0 et 1.

## bi-tr-05

- about: Calculer avec des racines carrées
- draw: n = 2 | 3 ; k = 2 | 3
- where: n ≠ k
- question: Calculez $(√{n}/{k})^2$.
- expect: number
- answer: {n/k^2}
- wrong: {n/k}
- wrong: {n^2/k^2}
- wrong: √{n}/{k^2}
- solution: On met le numérateur et le dénominateur au carré :
- solution: $(√{n}/{k})^2 = (√{n})^2/{k}^2 = {n}/{k^2}$

## bi-tr-06

- about: Fonctions paires et impaires
- sheet: parite
- draw: t = 0 | 1 ; a = 2..9 ; y = 2..9
- where: a ≠ y
- question: $f$ est {if: t = 0 | paire | impaire}, et $f({a}) = {y}$. Que vaut $f({-a})$ ?
- expect: number
- answer: {if: t = 0 | {y} | {-y}}
- wrong: {if: t = 0 | {-y} | {y}}
- wrong: {-a}
- wrong: 0
- solution: $f$ est {if: t = 0 | paire : $f(-x) = f(x)$ | impaire : $f(-x) = -f(x)$}.
- solution: $f({-a}) = {if: t = 0 | {y} | {-y}}$
