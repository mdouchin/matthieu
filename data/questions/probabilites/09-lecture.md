---
skill: pb-lec
sheet: arbre
---

# Lire un arbre

## pb-lec-01

- level: bases
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Lisez $P_A(B)$ sur l’arbre.
- expect: number
- answer: {dec: q/10}
- wrong: {dec: p/10}
- wrong: {dec: r/10}
- wrong: {dec: p*q/100}
- solution: On part de $A$, puis on suit la branche vers $B$ : on lit {dec: q/10}.

## pb-lec-02

- level: methodes
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Lisez $P_~A(~B)$ sur l’arbre.
- expect: number
- answer: {dec: 1-r/10}
- wrong: {dec: 1-q/10}
- wrong: {dec: 1-p/10}
- wrong: {dec: r/10}
- solution: On part de $~A$, puis on suit la branche vers $~B$ : on lit {dec: 1-r/10}.

## pb-lec-03

- level: methodes
- sheet: intersection
- draw: t = 0 | 1 | 2
- figure: tree: A{if: t = 0 | * | } [B ; ~B{if: t = 0 | * | }] ; ~A{if: t > 0 | * | } [B{if: t = 1 | * | } ; ~B{if: t = 2 | * | }]
- question: Quel événement correspond au chemin en gras ?
- expect: choice
- answer: {if: t = 0 | $A ∩ ~B$ | {if: t = 1 | $~A ∩ B$ | $~A ∩ ~B$}}
- wrong: {if: t = 0 | $A ∪ ~B$ | {if: t = 1 | $~A ∪ B$ | $~A ∪ ~B$}}
- wrong: $A ∩ B$
- wrong: {if: t = 1 | $B$ | $~B$}
- solution: Un chemin réunit les événements qu’il traverse : ils se réalisent tous.
- solution: C’est donc l’intersection {if: t = 0 | $A ∩ ~B$ | {if: t = 1 | $~A ∩ B$ | $~A ∩ ~B$}}.

## pb-lec-04

- level: methodes
- sheet: totales
- draw: t = 0 | 1
- figure: tree: A* [B{if: t = 0 | * | } ; ~B{if: t = 1 | * | }] ; ~A* [B{if: t = 0 | * | } ; ~B{if: t = 1 | * | }]
- question: Quel événement correspond aux deux chemins en gras réunis ?
- expect: choice
- answer: {if: t = 0 | $B$ | $~B$}
- wrong: {if: t = 0 | $~B$ | $B$}
- wrong: {if: t = 0 | $A ∩ B$ | $A ∩ ~B$}
- wrong: $A$
- solution: Les deux chemins passent l’un par $A$, l’autre par $~A$, et finissent tous les deux par {if: t = 0 | $B$ | $~B$}.
- solution: Réunis, ils donnent l’événement {if: t = 0 | $B$ | $~B$} : c’est la formule des probabilités totales.

## pb-lec-05

- level: methodes
- sheet: bernoulli
- draw: p = 1..9
- where: p ≠ 5
- let: q = 10 - p
- figure: tree: S {dec: p/10} [S {dec: p/10} ; E {dec: q/10}] ; E {dec: q/10} [S {dec: p/10} ; E {dec: q/10}]
- question: On répète deux fois la même épreuve. S : succès ; E : échec. Quelle est la probabilité d’obtenir exactement un succès ?
- expect: number
- answer: {dec: 2*p*q/100}
- wrong: {dec: p*q/100}
- wrong: {dec: p*p/100}
- wrong: {dec: 1-p*p/100}
- solution: Deux chemins donnent exactement un succès : SE et ES.
- solution: Chemin SE : ${dec: p/10} × {dec: q/10} = {dec: p*q/100}$
- solution: Chemin ES : ${dec: q/10} × {dec: p/10} = {dec: p*q/100}$
- solution: On additionne les deux chemins :
- solution: ${dec: p*q/100} + {dec: p*q/100} = {dec: 2*p*q/100}$

## pb-lec-06

- level: defis
- sheet: bernoulli
- draw: k = 0..3
- figure: tree: S [S [S ; E] ; E [S ; E]] ; E [S [S ; E] ; E [S ; E]]
- question: On répète trois fois la même épreuve. S : succès ; E : échec. Combien de chemins donnent {if: k = 0 | au plus un succès | {if: k = 1 | exactement deux succès | {if: k = 2 | au moins un succès | au moins un succès et au moins un échec}}} ?
- expect: number
- answer: {if: k = 0 | 4 | {if: k = 1 | 3 | {if: k = 2 | 7 | 6}}}
- wrong: 1
- wrong: {if: k = 0 | 3 | {if: k = 1 | 2 | {if: k = 2 | 3 | 8}}}
- wrong: 5
- solution: Il y a 8 chemins : SSS, SSE, SES, SEE, ESS, ESE, EES et EEE.
- solution: {if: k = 0 | Au plus un succès : SEE, ESE, EES et EEE, soit 4 chemins | {if: k = 1 | Deux succès : SSE, SES et ESS, soit 3 chemins | {if: k = 2 | Seul EEE ne convient pas : il en reste 7 | Seuls SSS et EEE ne conviennent pas : il en reste 6}}}.

## pb-lec-07

- level: defis
- sheet: totales
- draw: r = 2..6 ; b = 2..6
- where: r ≠ b
- let: n = r + b ; m = n - 1
- figure: tree: R {r}/{n} [R {r-1}/{m} ; B {b}/{m}] ; B {b}/{n} [R {r}/{m} ; B {b-1}/{m}]
- question: Une urne contient {r} boules rouges et {b} bleues. On tire deux boules sans remise. Quelle est la probabilité que la *deuxième* soit rouge ?
- expect: number
- answer: {r/n}
- wrong: {(r-1)/m}
- wrong: {r/m}
- wrong: {r*(r-1)/(n*m)}
- hint: Deux chemins finissent par une rouge.
- solution: Rouge, puis rouge : ${r}/{n} × {r-1}/{m} = {r*(r-1)}/{n*m}$.
- solution: Bleue, puis rouge : ${b}/{n} × {r}/{m} = {b*r}/{n*m}$.
- solution: On additionne : ${r*(r-1)}/{n*m} + {b*r}/{n*m} = {r*m}/{n*m} = {r/n}$.
- solution: C’est la même probabilité qu’au premier tirage : tant que l’on ne sait rien de la première boule, la deuxième n’a rien de particulier.
