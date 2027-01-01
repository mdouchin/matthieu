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
- solution: On retire ${n}$ sur la longueur $x$ : il reste $x - {n}$.
- solution: L’autre côté mesure toujours 1.
- solution: Le petit rectangle a donc pour dimensions 1 et $x - {n}$.

## Question

- question: Les proportions sont égales : $x/1 = 1/(x - {n})$. Faites le produit en croix. À quelle équation cela mène-t-il ?
- expect: choice
- answer: $x^2 - {n}x - 1 = 0$
- wrong: $x^2 + {n}x - 1 = 0$
- wrong: $x^2 - {n}x + 1 = 0$
- wrong: $x^2 - {n+1} = 0$
- hint: On obtient $x(x - {n}) = 1$.
- solution: On fait le produit en croix :
- solution: $x/1 = 1/(x - {n})$
- solution: $x(x - {n}) = 1$
- solution: $x^2 - {n}x = 1$
- solution: $x^2 - {n}x - 1 = 0$

## Question

- question: Quel est le discriminant de cette équation ?
- expect: number
- answer: {D}
- wrong: {n^2 - 4}
- wrong: {n + 4}
- wrong: {4 - n}
- solution: On repère les coefficients : $a = 1$, $b = -{n}$ et $c = -1$.
- solution: $Δ = b^2 - 4ac = (-{n})^2 - 4 × 1 × (-1) = {n^2} + 4 = {D}$

## Question

- question: $x$ est une longueur : c’est la solution positive de l’équation. Quelle est sa valeur exacte ?
- expect: number
- answer: {quad: n ; 1 ; D ; 2}
- wrong: {quad: n ; -1 ; D ; 2}
- wrong: {quad: -n ; 1 ; D ; 2}
- wrong: {(n + D)/2}
- hint: Utilisez $(-b + √Δ)/(2a)$.
- solution: On calcule les deux solutions :
- solution: $x_1 = (-b - √Δ)/(2a) = ({n} - √{D})/2 = {quad: n ; -1 ; D ; 2}$
- solution: $x_2 = (-b + √Δ)/(2a) = ({n} + √{D})/2 = {quad: n ; 1 ; D ; 2}$
- solution: La première est négative, et une longueur est positive.
- solution: Donc $x = {quad: n ; 1 ; D ; 2}${if: n = 1 | . C’est le *nombre d’or*. | .}
