---
id: ps-prb-5
level: methodes
skill: ps-prb
sheet: ps-normes
draw: a = 2..5 ; b = 3..8
where: a < b ; isSquare(a^2 + b^2 + a*b) = 0 ; isSquare(a^2 + b^2) = 0
let: p = 10*a ; q = 10*b
---

# Deux chiens et un traineau

Deux chiens tirent un traineau. Le premier exerce une force $vec(u)$ de {p} newtons, le second une force $vec(v)$ de {q} newtons. Ensemble, ils exercent la force $vec(u) + vec(v)$.

## Question

- sheet: ps-definition
- question: L’angle entre les deux forces mesure $60°$. Calculez $vec(u) • vec(v)$.
- expect: number
- answer: {p*q/2}
- wrong: {p*q}
- wrong: {-p*q/2}
- wrong: {p + q}
- hint: $cos(60°) = 1/2$.
- solution: ${p} × {q} × 1/2 = {p*q/2}$

## Question

- question: Calculez $norm(vec(u) + vec(v))^2$.
- expect: number
- answer: {p^2 + q^2 + p*q}
- wrong: {p^2 + q^2}
- wrong: {(p + q)^2}
- wrong: {p^2 + q^2 - p*q}
- hint: Identité remarquable : n’oubliez pas le double produit.
- solution: $norm(vec(u) + vec(v))^2 = {p^2} + 2 × {p*q/2} + {q^2} = {p^2 + q^2 + p*q}$

## Question

- question: La force totale vaut donc $10√{a^2 + b^2 + a*b}$ newtons. Pour quel angle serait-elle la plus grande ?
- expect: choice
- answer: $0°$, quand les chiens tirent dans la même direction
- wrong: $90°$, quand les forces sont perpendiculaires
- wrong: $60°$, comme ici
- wrong: $180°$, quand les forces sont opposées
- hint: Quand le produit scalaire est-il le plus grand ?
- solution: Les normes ne changent pas : la force totale est maximale quand $vec(u) • vec(v)$ l’est, donc quand le cosinus vaut 1.
- solution: L’angle est alors nul, et la force totale vaut ${p} + {q} = {p + q}$ newtons.

## Question

- sheet: ps-angle
- question: Un autre jour, la force totale vérifie $norm(vec(u) + vec(v))^2 = {p^2 + q^2}$. Combien mesure l’angle entre les deux forces, en degrés ?
- expect: number
- answer: 90
- wrong: 0
- wrong: 60
- wrong: 45
- hint: Que vaut alors $vec(u) • vec(v)$ ?
- solution: ${p^2 + q^2} = {p^2} + 2 vec(u) • vec(v) + {q^2}$, donc $vec(u) • vec(v) = 0$.
- solution: Les forces sont perpendiculaires : l’angle mesure $90°$.
