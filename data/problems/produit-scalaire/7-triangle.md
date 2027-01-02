---
id: ps-prb-7
level: defis
skill: ps-prb
sheet: ps-angle
draw: a = 1..3 ; b = 1..3 ; p = 1..3
where: a ≠ b
let: n = a^2 + b^2
---

# Étude complète d’un triangle

Dans un repère orthonormé, on donne $A({p} ; 1)$, $B({p + 2*a} ; {1 + 2*b})$ et $C({p + a - b} ; {1 + a + b})$. Aucune calculatrice n’est nécessaire.

## Question

- sheet: ps-coordonnees
- question: Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {2*n}
- wrong: {n}
- wrong: {4*n}
- wrong: 0
- hint: $vec(AB)({2*a} ; {2*b})$ et $vec(AC)({a - b} ; {a + b})$.
- solution: $vec(AB)({2*a} ; {2*b})$ et $vec(AC)({a - b} ; {a + b})$.
- solution: ${2*a} × ({a - b}) + {2*b} × {a + b} = {2*n}$

## Question

- sheet: ps-coordonnees
- question: Calculez $AB^2$.
- expect: number
- answer: {4*n}
- wrong: {2*n}
- wrong: {n}
- wrong: {2*a + 2*b}
- hint: $AB^2 = x^2 + y^2$.
- solution: $AB^2 = {2*a}^2 + {2*b}^2 = {4*n}$

## Question

- sheet: ps-coordonnees
- question: Calculez $AC^2$.
- expect: number
- answer: {2*n}
- wrong: {n}
- wrong: {4*n}
- wrong: {(2*a)^2}
- hint: Calculez la somme des carrés des coordonnées de $vec(AC)$.
- solution: $AC^2 = ({a - b})^2 + {a + b}^2 = {2*n}$

## Question

- question: Calculez la valeur exacte de $cos(angle(BAC))$.
- expect: number
- answer: √2/2
- wrong: 1/2
- wrong: √3/2
- wrong: √2/4
- hint: $AB × AC = √{4*n} × √{2*n}$.
- solution: $AB × AC = √{4*n} × √{2*n} = √{8*n^2} = {2*n}√2$
- solution: $cos(angle(BAC)) = {2*n}/({2*n}√2) = 1/√2 = √2/2$

## Question

- question: Combien mesure l’angle $angle(BAC)$, en degrés ?
- expect: number
- answer: 45
- wrong: 30
- wrong: 60
- wrong: 90
- hint: Son cosinus vaut $√2/2$.
- solution: L’angle dont le cosinus vaut $√2/2$ mesure $45°$.

## Question

- sheet: ps-normes
- question: Calculez $BC^2$.
- expect: number
- answer: {2*n}
- wrong: {6*n}
- wrong: {4*n}
- wrong: {n}
- hint: Développez $norm(vec(AC) - vec(AB))^2$, ou utilisez les coordonnées.
- solution: $BC^2 = AB^2 + AC^2 - 2 vec(AB) • vec(AC) = {4*n} + {2*n} - 2 × {2*n} = {2*n}$

## Question

- sheet: ps-orthogonalite
- question: On a donc $AC = BC$. Combien mesure l’angle $angle(ACB)$, en degrés ?
- expect: number
- answer: 90
- wrong: 45
- wrong: 60
- wrong: 120
- hint: Comparez $AC^2 + BC^2$ avec $AB^2$.
- solution: $AC^2 + BC^2 = {2*n} + {2*n} = {4*n} = AB^2$ : d’après la réciproque du théorème de Pythagore, le triangle est rectangle en $C$.
- solution: L’angle $angle(ACB)$ mesure $90°$ : le triangle est rectangle et isocèle.
