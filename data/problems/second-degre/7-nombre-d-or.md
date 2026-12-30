---
id: sd-pro-7
level: defis
skill: sd-pro
sheet: delta
draw: n = 1..4
let: D = n^2 + 4
---

# Le rectangle qui se répète

Un rectangle a pour largeur 1 et pour longueur $x$, avec $x > {n}$. On en retire {if: n = 1 | un carré de côté 1 | ${n}$ carrés de côté 1}. Le petit rectangle qui reste a les mêmes proportions que le grand : le rapport de la longueur à la largeur est le même.

## Question

- question: Quelles sont les dimensions du petit rectangle ?
- expect: choice
- answer: 1 et $x - {n}$
- wrong: 1 et $x + {n}$
- wrong: $x$ et $x - {n}$
- wrong: ${n}$ et $x - 1$
- solution: On enlève ${n}$ sur la longueur $x$ : il reste $x - {n}$, et l’autre côté mesure toujours 1.

## Question

- question: Les proportions sont égales : $x/1 = 1/(x - {n})$. À quelle équation cela mène-t-il ?
- expect: choice
- answer: $x^2 - {n}x - 1 = 0$
- wrong: $x^2 + {n}x - 1 = 0$
- wrong: $x^2 - {n}x + 1 = 0$
- wrong: $x^2 - {n+1} = 0$
- hint: Faites le produit en croix.
- solution: $x(x - {n}) = 1$, donc $x^2 - {n}x - 1 = 0$.

## Question

- question: Quel est le discriminant de cette équation ?
- expect: number
- answer: {D}
- wrong: {n^2 - 4}
- wrong: {n + 4}
- wrong: {4 - n}
- solution: $Δ = (-{n})^2 - 4 × 1 × (-1) = {D}$.

## Question

- question: Quelle est la valeur exacte de $x$ ?
- expect: number
- answer: {quad: n ; 1 ; D ; 2}
- wrong: {quad: n ; -1 ; D ; 2}
- wrong: {quad: -n ; 1 ; D ; 2}
- wrong: {(n + D)/2}
- hint: Une seule des deux solutions est positive.
- solution: Les solutions sont $({n} - √{D})/2$, négative, et $({n} + √{D})/2$, positive. Une longueur est positive, donc $x = {quad: n ; 1 ; D ; 2}${if: n = 1 | . C’est le *nombre d’or*. | .}
