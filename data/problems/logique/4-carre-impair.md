---
id: lo-prb-4
level: methodes
skill: lo-prb
sheet: lo-raisonnements
draw: j = 3..9 ; q = 12..40 ; s = 3 | 5 | 7
---

# Le carré d’un nombre impair

Un entier $n$ est *impair* s’il existe un entier $k$ tel que $n = 2k + 1$. On étudie le carré des nombres impairs.

## Question

- question: Pour $n = {2*j + 1}$, quelle est la valeur de $k$ ?
- expect: number
- answer: {j}
- wrong: {2*j}
- wrong: {j + 1}
- wrong: {2*j + 1}
- hint: Résolvez $2k + 1 = {2*j + 1}$.
- solution: $2k = {2*j + 1} - 1 = {2*j}$
- solution: $k = {j}$

## Question

- question: On revient au cas général, $n = 2k + 1$. Quelle égalité est vraie pour tout entier $k$ ?
- expect: choice
- answer: $n^2 = 4k(k + 1) + 1$
- wrong: $n^2 = 4k^2 + 1$
- wrong: $n^2 = 2k^2 + 1$
- wrong: $n^2 = 4k(k + 1)$
- hint: Développez $(2k + 1)^2$, puis factorisez une partie.
- solution: $(2k + 1)^2 = 4k^2 + 4k + 1$
- solution: On met $4k$ en facteur dans les deux premiers termes : $n^2 = 4k(k + 1) + 1$.

## Question

- question: $k$ et $k + 1$ sont deux entiers qui se suivent. Que peut-on dire de $k(k + 1)$ ?
- expect: choice
- answer: il est toujours pair
- wrong: il est toujours impair
- wrong: il est pair seulement si $k$ est pair
- wrong: on ne peut pas savoir
- hint: Séparez deux cas : $k$ pair, puis $k$ impair.
- solution: Si $k$ est pair, le produit est pair.
- solution: Si $k$ est impair, $k + 1$ est pair, donc le produit est pair.
- solution: Dans tous les cas, $k(k + 1)$ est pair.

## Question

- question: On en déduit le reste de la division de $n^2$ par 8, le même pour tout entier impair $n$. Quel est ce reste ?
- expect: number
- answer: 1
- wrong: 0
- wrong: 4
- wrong: 5
- hint: $k(k + 1)$ est pair : écrivez-le $2p$.
- solution: $k(k + 1) = 2p$, avec $p$ entier.
- solution: $n^2 = 4 × 2p + 1 = 8p + 1$ : le reste est 1.

## Question

- question: {8*q + s} est-il le carré d’un entier impair ?
- expect: choice
- answer: non, d’après la contraposée
- wrong: oui, car il est impair
- wrong: on ne peut pas savoir
- hint: Quel est le reste de {8*q + s} dans la division par 8 ?
- solution: On a montré : si un nombre est le carré d’un entier impair, alors son reste par 8 est 1.
- solution: ${8*q + s} = 8 × {q} + {s}$ : son reste est {s}, et non 1.
- solution: Par contraposée, ce n’est pas le carré d’un entier impair.
