---
skill: pb-arb
sheet: arbre
---

# Arbres pondérés

## pb-arb-01

- level: bases
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A ? [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Quelle probabilité faut-il écrire à la place du point d’interrogation ?
- expect: number
- answer: {dec: 1-p/10}
- wrong: {dec: p/10}
- wrong: {dec: 1-r/10}
- wrong: {dec: r/10}
- solution: La somme des probabilités des branches qui partent d’un même point vaut 1.
- solution: $P(~A) = 1 - {dec: p/10} = {dec: 1-p/10}$

## pb-arb-02

- level: bases
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B ?]
- question: Quelle probabilité faut-il écrire à la place du point d’interrogation ?
- expect: number
- answer: {dec: 1-r/10}
- wrong: {dec: 1-q/10}
- wrong: {dec: r/10}
- wrong: {dec: (1-p/10)*(1-r/10)}
- hint: Regardez les deux branches qui partent de $~A$.
- solution: De $~A$ partent deux branches, vers $B$ et vers $~B$. Leur somme vaut 1.
- solution: $P_~A(~B) = 1 - {dec: r/10} = {dec: 1-r/10}$

## pb-arb-03

- level: bases
- draw: t = 0 | 1
- figure: tree: A [B {if: t = 0 | ? | } ; ~B] ; ~A [B {if: t = 0 | | ?} ; ~B]
- question: Quelle probabilité écrit-on à la place du point d’interrogation ?
- expect: choice
- answer: {if: t = 0 | $P_A(B)$ | $P_~A(B)$}
- wrong: {if: t = 0 | $P(A ∩ B)$ | $P(~A ∩ B)$}
- wrong: $P(B)$
- wrong: {if: t = 0 | $P_B(A)$ | $P_B(~A)$}
- solution: Cette branche part de {if: t = 0 | $A$ | $~A$} : on sait que cet événement est réalisé.
- solution: On y écrit la probabilité de $B$ sachant {if: t = 0 | $A$ : $P_A(B)$ | $~A$ : $P_~A(B)$}.

## pb-arb-04

- level: bases
- sheet: intersection
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Calculez $P(A ∩ B)$.
- expect: number
- answer: {dec: p*q/100}
- wrong: {dec: (p+q)/10}
- wrong: {dec: q/10}
- wrong: {dec: p*r/100}
- hint: Suivez le chemin qui passe par $A$, puis par $B$.
- solution: On multiplie les probabilités le long du chemin :
- solution: $P(A ∩ B) = P(A) × P_A(B) = {dec: p/10} × {dec: q/10} = {dec: p*q/100}$

## pb-arb-05

- level: methodes
- sheet: intersection
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B] ; ~A [B {dec: r/10} ; ~B]
- question: Calculez $P(~A ∩ ~B)$.
- expect: number
- answer: {dec: (1-p/10)*(1-r/10)}
- wrong: {dec: (1-p/10)*r/10}
- wrong: {dec: 1-r/10}
- wrong: {dec: (1-p/10)*(1-q/10)}
- hint: Complétez d’abord les branches qui mènent à $~A$ puis à $~B$.
- solution: On complète les branches : $P(~A) = 1 - {dec: p/10} = {dec: 1-p/10}$ et $P_~A(~B) = 1 - {dec: r/10} = {dec: 1-r/10}$.
- solution: On multiplie le long du chemin :
- solution: $P(~A ∩ ~B) = P(~A) × P_~A(~B) = {dec: 1-p/10} × {dec: 1-r/10} = {dec: (1-p/10)*(1-r/10)}$

## pb-arb-06

- level: methodes
- draw: p = 20 | 30 | 40 | 60 | 70 ; q = 5 | 10 | 15 ; r = 2 | 4 | 8
- question: Une usine a deux machines. La machine A fabrique {p} % des pièces. {q} % des pièces de A ont un défaut, et {r} % des pièces de l’autre machine. $A$ : « la pièce vient de A » ; $D$ : « elle a un défaut ». Quel arbre représente la situation ?
- expect: choice
- answer: tree: A {dec: p/100} [D {dec: q/100} ; ~D {dec: 1-q/100}] ; ~A {dec: 1-p/100} [D {dec: r/100} ; ~D {dec: 1-r/100}]
- wrong: tree: D {dec: q/100} [A {dec: p/100} ; ~A {dec: 1-p/100}] ; ~D {dec: 1-q/100} [A {dec: r/100} ; ~A {dec: 1-r/100}]
- wrong: tree: A {dec: p/100} [D {dec: q/100} ; ~D {dec: r/100}] ; ~A {dec: 1-p/100} [D {dec: 1-q/100} ; ~D {dec: 1-r/100}]
- hint: On connaît d’abord la machine. Les pourcentages de défauts dépendent d’elle.
- solution: Le premier choix est la machine : $P(A) = {dec: p/100}$, donc $P(~A) = {dec: 1-p/100}$.
- solution: Les défauts se comptent dans chaque machine : $P_A(D) = {dec: q/100}$ et $P_~A(D) = {dec: r/100}$.
- solution: À chaque point, la somme des branches vaut 1.

## pb-arb-07

- level: defis
- sheet: intersection
- draw: r = 3..5 ; b = 2..4
- let: n = r + b
- question: Une urne contient {r} boules rouges et {b} bleues. On tire trois boules, l’une après l’autre, sans remise. Quelle est la probabilité d’obtenir trois boules rouges ?
- expect: number
- answer: {r*(r-1)*(r-2)/(n*(n-1)*(n-2))}
- wrong: {r*r*r/(n*n*n)}
- wrong: {(r-2)/(n-2)}
- wrong: {r/n*(r-1)/(n-1)}
- hint: À chaque tirage, il y a une boule rouge de moins, et une boule de moins en tout.
- solution: On multiplie le long du chemin rouge, rouge, rouge :
- solution: ${r}/{n} × {r-1}/{n-1} × {r-2}/{n-2} = {r*(r-1)*(r-2)}/{n*(n-1)*(n-2)} = {r*(r-1)*(r-2)/(n*(n-1)*(n-2))}$

## pb-arb-08

- level: methodes
- draw: p = 2..8 ; q = 1..9
- where: p ≠ q ; p + q ≠ 10
- figure: tree: A {dec: p/10} [B ? ; ~B] ; ~A [B ; ~B]
- question: On sait que $P(A ∩ B) = {dec: p*q/100}$. Quelle probabilité faut-il écrire à la place du point d’interrogation ?
- expect: number
- answer: {dec: q/10}
- wrong: {dec: p*q/100}
- wrong: {dec: 1-q/10}
- wrong: {dec: p/10}
- hint: Le produit des deux branches du chemin donne $P(A ∩ B)$.
- solution: Sur cette branche, on écrit $P_A(B)$ :
- solution: $P_A(B) = P(A ∩ B)/P(A) = {dec: p*q/100}/{dec: p/10} = {dec: q/10}$

## pb-arb-09

- level: bases
- sheet: intersection
- draw: r = 3..7 ; b = 2..5
- let: n = r + b
- question: Une urne contient {r} boules rouges et {b} bleues. On tire deux boules, l’une après l’autre, sans remise. Quelle est la probabilité d’obtenir deux boules rouges ?
- expect: number
- answer: {r*(r-1)/(n*(n-1))}
- wrong: {r*r/(n*n)}
- wrong: {(r-1)/(n-1)}
- wrong: {r/n}
- hint: Au deuxième tirage, il manque une boule rouge.
- solution: Premier tirage : la probabilité d’une rouge est ${r}/{n}$.
- solution: Second tirage, sachant que la première est rouge : ${r-1}/{n-1}$.
- solution: ${r}/{n} × {r-1}/{n-1} = {r*(r-1)}/{n*(n-1)} = {r*(r-1)/(n*(n-1))}$

## pb-arb-10

- level: methodes
- question: $A$ et $B$ sont deux événements quelconques, de probabilités ni nulles ni égales à 1. Quelle somme est toujours égale à 1 ?
- expect: choice
- answer: $P_A(B) + P_A(~B)$
- wrong: $P_A(B) + P_~A(B)$
- wrong: $P(A) + P_A(B)$
- wrong: $P(A ∩ B) + P(~A ∩ B)$
- hint: Sur un arbre, quelles branches partent du même point ?
- solution: Les branches vers $B$ et vers $~B$ qui partent de $A$ ont pour somme 1.
- solution: $P_A(B)$ et $P_~A(B)$ sont sur des branches différentes, sans lien entre elles.

## pb-arb-11

- level: methodes
- sheet: intersection
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- question: $P(A) = {dec: p/10}$, $P_A(B) = {dec: q/10}$. Calculez $P(A ∩ ~B)$.
- expect: number
- answer: {dec: p*(10-q)/100}
- wrong: {dec: p*q/100}
- wrong: {dec: 1-p*q/100}
- wrong: {dec: 1-q/10}
- hint: Calculez d’abord $P_A(~B)$.
- solution: $P_A(~B) = 1 - {dec: q/10} = {dec: 1-q/10}$
- solution: $P(A ∩ ~B) = P(A) × P_A(~B) = {dec: p/10} × {dec: 1-q/10} = {dec: p*(10-q)/100}$
