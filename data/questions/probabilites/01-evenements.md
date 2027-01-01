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
- solution: $P(A ∪ B)$ est la probabilité que l’un au moins des deux événements se réalise.
- solution: Dans $P(A) + P(B)$, l’intersection est comptée deux fois. On la retire une fois :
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
- question: On tire une carte au hasard dans un jeu de {n} cartes. $A$ : « c’est un cœur » ; $B$ : « c’est {if: k = 1 | un roi | un roi ou une dame} ». Calculez $P(A ∪ B)$.
- expect: number
- answer: {m/n}
- wrong: {(m + k)/n}
- wrong: {k/n}
- wrong: {s/n}
- hint: Calculez $P(A)$, $P(B)$ et $P(A ∩ B)$. Quelles cartes sont à la fois dans $A$ et dans $B$ ?
- solution: Il y a {n} cartes. On calcule d’abord chaque probabilité séparément.
- solution: Il y a {s} cœurs : $P(A) = {s}/{n}$.
- solution: {if: k = 1 | Il y a 4 rois : $P(B) = 4/{n}$. | Il y a 4 rois et 4 dames. Une carte ne peut pas être les deux à la fois, donc on additionne : $P(B) = 4/{n} + 4/{n} = 8/{n}$.}
- solution: {if: k = 1 | Une carte est à la fois un cœur et un roi, le roi de cœur : $P(A ∩ B) = 1/{n}$. | Deux cartes sont à la fois dans $A$ et dans $B$, le roi de cœur et la dame de cœur : $P(A ∩ B) = 2/{n}$.}
- solution: {if: k = 1 | Cette carte est comptée | Ces deux cartes sont comptées} deux fois, dans $P(A)$ et dans $P(B)$. On {if: k = 1 | la | les} retire une fois :
- solution: $P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = {s}/{n} + {f}/{n} - {k}/{n} = {m}/{n}{if: gcd(m;n) > 1 | = {m/n} | }$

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

## pb-eve-08

- level: defis
- draw: p = 5..25 ; k = 2 | 3 | 4
- where: (k+1)*p ≤ 90
- let: u = (k+1)*p
- question: $A$ et $B$ sont incompatibles. $B$ est {k} fois plus probable que $A$. La probabilité que ni $A$ ni $B$ ne se réalise est {dec: 1 - u/100}. Calculez $P(A)$.
- expect: number
- answer: {dec: p/100}
- wrong: {dec: u/100}
- wrong: {dec: k*p/100}
- wrong: {dec: (100-u)/100/(k+1)}
- hint: Calculez d’abord $P(A ∪ B)$, puis écrivez-la avec $P(A)$ seulement.
- solution: « $A$ ou $B$ » est le contraire de « ni $A$ ni $B$ » :
- solution: $P(A ∪ B) = 1 - {dec: 1 - u/100} = {dec: u/100}$
- solution: $A$ et $B$ sont incompatibles, donc on additionne. Et $P(B) = {k} × P(A)$ :
- solution: $P(A ∪ B) = P(A) + {k} × P(A) = {k+1} × P(A)$
- solution: $P(A) = {dec: u/100}/{k+1} = {dec: p/100}$

## pb-eve-09

- level: defis
- draw: a = 25..60 ; b = 20..55 ; c = 5..18
- where: a + b - c ≤ 95 ; a ≠ b
- question: $P(A) = {dec: a/100}$, $P(B) = {dec: b/100}$ et $P(A ∩ B) = {dec: c/100}$. Quelle est la probabilité qu’*un seul* des deux événements se réalise ?
- expect: number
- answer: {dec: (a+b-2*c)/100}
- wrong: {dec: (a+b-c)/100}
- wrong: {dec: 1 - c/100}
- wrong: {dec: abs(a-b)/100}
- hint: Partez de « $A$ ou $B$ », et retirez le cas où les deux se réalisent.
- solution: On calcule d’abord la probabilité que l’un au moins se réalise :
- solution: $P(A ∪ B) = {dec: a/100} + {dec: b/100} - {dec: c/100} = {dec: (a+b-c)/100}$
- solution: On retire le cas où les deux se réalisent :
- solution: ${dec: (a+b-c)/100} - {dec: c/100} = {dec: (a+b-2*c)/100}$
