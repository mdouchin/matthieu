---
skill: pb-eve
sheet: evenements
---

# Événements

## pb-eve-01

- level: bases
- draw: a = 12..88
- where: a ≠ 50
- question: On sait que $P(A) = {dec: a/100}$. Calculez $P(~A)$.
- expect: number
- answer: {dec: 1 - a/100}
- wrong: {dec: a/100}
- wrong: {dec: -a/100}
- wrong: {dec: 1 + a/100}
- solution: $~A$ est l’événement contraire de $A$ :
- solution: $P(~A) = 1 - P(A) = 1 - {dec: a/100} = {dec: 1 - a/100}$

## pb-eve-02

- level: bases
- draw: t = 0 | 1
- question: Comment s’écrit l’événement « {if: t = 0 | $A$ et $B$ se réalisent tous les deux | $A$ ou $B$ se réalise, ou les deux} » ?
- expect: choice
- answer: {if: t = 0 | $A ∩ B$ | $A ∪ B$}
- wrong: {if: t = 0 | $A ∪ B$ | $A ∩ B$}
- wrong: {if: t = 0 | $P(A) × P(B)$ | $P(A) + P(B)$}
- wrong: $~A ∩ ~B$
- solution: $A ∩ B$ se lit « $A$ inter $B$ » : les deux événements se réalisent.
- solution: $A ∪ B$ se lit « $A$ union $B$ » : l’un au moins se réalise.

## pb-eve-03

- level: bases
- draw: a = 25..60 ; b = 20..50 ; c = 5..18
- where: a + b - c ≤ 95 ; a ≠ b
- question: $P(A) = {dec: a/100}$, $P(B) = {dec: b/100}$ et $P(A ∩ B) = {dec: c/100}$. Calculez $P(A ∪ B)$.
- expect: number
- answer: {dec: (a + b - c)/100}
- wrong: {dec: (a + b)/100}
- wrong: {dec: (a + b + c)/100}
- wrong: {dec: (a + b - 2*c)/100}
- hint: Dans $P(A) + P(B)$, l’intersection est comptée deux fois.
- solution: $P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = {dec: a/100} + {dec: b/100} - {dec: c/100} = {dec: (a + b - c)/100}$

## pb-eve-04

- level: methodes
- draw: a = 25..60 ; b = 20..50 ; c = 5..18
- where: a + b - c ≤ 95 ; a ≠ b
- let: u = a + b - c
- question: $P(A) = {dec: a/100}$, $P(B) = {dec: b/100}$ et $P(A ∪ B) = {dec: u/100}$. Calculez $P(A ∩ B)$.
- expect: number
- answer: {dec: c/100}
- wrong: {dec: (a + b)/100}
- wrong: {dec: 1 - u/100}
- wrong: {dec: a*b/10000}
- hint: Partez de la formule de $P(A ∪ B)$, puis isolez $P(A ∩ B)$.
- solution: $P(A ∪ B) = P(A) + P(B) - P(A ∩ B)$
- solution: $P(A ∩ B) = P(A) + P(B) - P(A ∪ B) = {dec: a/100} + {dec: b/100} - {dec: u/100} = {dec: c/100}$

## pb-eve-05

- level: methodes
- draw: n = 32 | 52 ; k = 1 | 2
- let: s = n/4 ; f = 4*k ; m = s + f - k
- question: On tire une carte au hasard dans un jeu de {n} cartes. Quelle est la probabilité d’obtenir {if: k = 1 | un cœur ou un roi | un cœur, un roi ou une dame} ?
- expect: number
- answer: {m/n}
- wrong: {(m + k)/n}
- wrong: {k/n}
- wrong: {s/n}
- hint: Certaines cartes sont à la fois un cœur et {if: k = 1 | un roi | un roi ou une dame}.
- solution: Il y a {s} cœurs, et {f} {if: k = 1 | rois | rois et dames}.
- solution: {if: k = 1 | Le roi de cœur est compté | Le roi et la dame de cœur sont comptés} deux fois.
- solution: Nombre de cartes qui conviennent : ${s} + {f} - {k} = {m}$.
- solution: La probabilité est ${m}/{n}{if: gcd(m;n) > 1 | = {m/n} | }$.

## pb-eve-06

- level: methodes
- draw: n = 2..5
- question: On lance {n} pièces. Quel est le contraire de « obtenir au moins un pile » ?
- expect: choice
- answer: n’obtenir aucun pile
- wrong: obtenir exactement un pile
- wrong: obtenir au plus un pile
- wrong: obtenir au moins une face
- solution: « Au moins un » veut dire : un, ou plus.
- solution: Le contraire est donc zéro : aucun pile, soit {n} faces.

## pb-eve-07

- level: defis
- draw: a = 25..60 ; b = 20..50 ; c = 5..18
- where: a + b - c ≤ 90 ; a ≠ b
- let: u = a + b - c
- question: $P(A) = {dec: a/100}$, $P(B) = {dec: b/100}$ et $P(A ∩ B) = {dec: c/100}$. Quelle est la probabilité que ni $A$ ni $B$ ne se réalise ?
- expect: number
- answer: {dec: 1 - u/100}
- wrong: {dec: 1 - c/100}
- wrong: {dec: u/100}
- wrong: {dec: abs(1 - (a+b)/100)}
- hint: « Ni $A$ ni $B$ » est le contraire de « $A$ ou $B$ ».
- solution: $P(A ∪ B) = {dec: a/100} + {dec: b/100} - {dec: c/100} = {dec: u/100}$
- solution: On passe au contraire :
- solution: $P(~A ∩ ~B) = 1 - P(A ∪ B) = 1 - {dec: u/100} = {dec: 1 - u/100}$
