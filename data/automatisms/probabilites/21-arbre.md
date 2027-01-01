---
skill: au-car
sheet: arbre
method: $P_A(B)$ se lit sur la seconde branche, sans calcul. Pour $P(A ∩ B)$, on multiplie le long du chemin. Pour $P(B)$, on additionne les chemins qui mènent à $B$.
---

# Probabilité conditionnelle, arbre

## au-car-01

- draw: p = 1..9 ; q = 1..9 ; r = 1..9
- where: q ≠ r
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1 - q/10}] ; ~A {dec: 1 - p/10} [B {dec: r/10} ; ~B {dec: 1 - r/10}]
- question: Quelle est la probabilité $P(A ∩ B)$ ?
- expect: number
- answer: {dec: p*q/100}
- wrong: {dec: q/10}
- wrong: {dec: (p + q)/10}
- wrong: {dec: (10 - p)*r/100}
- solution: On multiplie le long du chemin qui passe par $A$ puis $B$ :
- solution: ${dec: p/10} × {dec: q/10} = {dec: p*q/100}$

## au-car-02

- draw: p = 1..9 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p + r ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1 - q/10}] ; ~A {dec: 1 - p/10} [B {dec: r/10} ; ~B {dec: 1 - r/10}]
- question: Quelle est la probabilité $P_~A(B)$ ?
- expect: number
- answer: {dec: r/10}
- wrong: {dec: (10 - p)*r/100}
- wrong: {dec: q/10}
- wrong: {dec: 1 - p/10}
- solution: On suppose que $~A$ est déjà réalisé : on part donc de $~A$, et on lit la branche qui va vers $B$ : $P_~A(B) = {dec: r/10}$.
- solution: La branche ${dec: 1 - p/10}$ sert pour une autre question, avoir à la fois $~A$ et $B$ :
- solution: $P(~A ∩ B) = {dec: 1 - p/10} × {dec: r/10} = {dec: (10 - p)*r/100}$

## au-car-03

- draw: p = 1..9 ; q = 1..9 ; r = 1..9
- where: q ≠ r
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B ?] ; ~A {dec: 1 - p/10} [B {dec: r/10} ; ~B {dec: 1 - r/10}]
- question: Quel nombre manque sur cet arbre ?
- expect: number
- answer: {dec: 1 - q/10}
- wrong: {dec: 1 - p/10}
- wrong: {dec: q/10}
- wrong: {dec: 1 - r/10}
- solution: Les branches qui partent d’un même point ont pour somme $1$ :
- solution: $1 - {dec: q/10} = {dec: 1 - q/10}$

## au-car-04

- draw: p = 1..9 ; q = 1..9 ; r = 1..9
- where: q ≠ r
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1 - q/10}] ; ~A {dec: 1 - p/10} [B {dec: r/10} ; ~B {dec: 1 - r/10}]
- question: Quelle est la probabilité $P(B)$ ?
- expect: number
- answer: {dec: (p*q + (10 - p)*r)/100}
- wrong: {dec: p*q/100}
- wrong: {dec: (q + r)/20}
- wrong: {dec: (10 - p)*r/100}
- solution: Deux chemins mènent à $B$ : on additionne leurs probabilités.
- solution: ${dec: p/10} × {dec: q/10} + {dec: 1 - p/10} × {dec: r/10} = {dec: (p*q + (10 - p)*r)/100}$

## au-car-05

- draw: p = 1..9 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; q ≠ 5
- figure: tree: A {dec: p/10} [B ; ~B {dec: 1 - q/10}] ; ~A [B ; ~B {dec: 1 - r/10}]
- question: Cet arbre est incomplet. Quelle est la probabilité $P(A ∩ B)$ ?
- expect: number
- answer: {dec: p*q/100}
- wrong: {dec: p*(10 - q)/100}
- wrong: {dec: q/10}
- wrong: {dec: (p + q)/10}
- solution: On complète d’abord la branche qui va de $A$ à $B$ : $1 - {dec: 1 - q/10} = {dec: q/10}$.
- solution: On multiplie le long du chemin :
- solution: ${dec: p/10} × {dec: q/10} = {dec: p*q/100}$

## au-car-06

- draw: p = 2..9 ; q = 2..9
- where: p ≠ q
- question: On sait que $P(A ∩ B) = {dec: p*q/100}$ et $P_B(A) = {dec: q/10}$. Combien vaut $P(B)$ ?
- expect: number
- answer: {dec: p/10}
- wrong: {dec: p*q*q/1000}
- wrong: {dec: q/10 + p*q/100}
- wrong: {dec: 1 - q/10}
- solution: On part de $P(A ∩ B) = P(B) × P_B(A)$, et on divise :
- solution: $P(B) = {dec: p*q/100}/{dec: q/10} = {dec: p/10}$
