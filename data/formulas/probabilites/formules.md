---
level: bases
---

# Formules à connaître

## fo-pb-01

- sheet: evenements
- name: La probabilité du contraire de $A$
- left: P(~A)
- answer: 1 - P(A)
- gap: 1 - …
- fill: P(A)
- wrong: P(A) - 1
- wrong: 1 + P(A)
- wrong: -P(A)
- note: $A$ et $~A$ se partagent tout l’univers.

## fo-pb-02

- sheet: evenements
- name: La probabilité de « $A$ ou $B$ »
- left: P(A ∪ B)
- answer: P(A) + P(B) - P(A ∩ B)
- gap: P(A) + P(B) - …
- fill: P(A ∩ B)
- wrong: P(A) + P(B)
- wrong: P(A) + P(B) + P(A ∩ B)
- wrong: P(A) × P(B)
- note: Sans la soustraction, l’intersection serait comptée deux fois.

## fo-pb-03

- sheet: conditionnelle
- name: La probabilité de $B$ sachant $A$
- left: P_A(B)
- answer: P(A ∩ B)/P(A)
- gap: P(A ∩ B)/…
- fill: P(A)
- wrong: P(A ∩ B)/P(B)
- wrong: P(A) × P(B)
- wrong: P(B)/P(A)
- note: On divise par la probabilité de ce que l’on sait.

## fo-pb-04

- sheet: conditionnelle
- name: Sachant $A$, la probabilité que $B$ ne se réalise pas
- left: P_A(~B)
- answer: 1 - P_A(B)
- gap: 1 - …
- fill: P_A(B)
- wrong: 1 - P(B)
- wrong: 1 - P_B(A)
- wrong: 1 - P(A ∩ B)
- note: Sachant $A$, soit $B$ se réalise, soit son contraire.

## fo-pb-05

- sheet: tableau-croise
- question: Dans un tableau d’effectifs, par quel nombre divise-t-on pour calculer $P_A(B)$ ?
- answer: le total de $A$
- wrong: le total de $B$
- wrong: l’effectif total
- note: On ne regarde que la ligne ou la colonne de $A$.

## fo-pb-06

- sheet: arbre
- question: Que vaut la somme des probabilités des branches qui partent d’un même point ?
- answer: 1
- wrong: 0
- wrong: la probabilité du point de départ
- note: C’est ce qui permet de compléter un arbre.

## fo-pb-07

- sheet: arbre
- question: Quelle probabilité écrit-on sur la branche qui va de $A$ à $B$ ?
- answer: $P_A(B)$
- wrong: $P(A ∩ B)$
- wrong: $P(B)$
- wrong: $P_B(A)$
- note: Le point de départ, $A$, est ce que l’on sait.

## fo-pb-08

- sheet: intersection
- name: La probabilité de « $A$ et $B$ », en partant de $A$
- left: P(A ∩ B)
- answer: P(A) × P_A(B)
- gap: P(A) × …
- fill: P_A(B)
- wrong: P(A) + P_A(B)
- wrong: P(B) × P_A(B)
- wrong: P(A) × P_B(A)
- note: On multiplie le long du chemin.

## fo-pb-09

- sheet: totales
- name: Les probabilités totales, avec des intersections
- left: P(B)
- answer: P(A ∩ B) + P(~A ∩ B)
- gap: P(A ∩ B) + …
- fill: P(~A ∩ B)
- wrong: P(A ∩ B) + P(A ∩ ~B)
- wrong: P(A ∩ B) × P(~A ∩ B)
- wrong: P_A(B) + P_~A(B)
- note: $B$ se réalise soit avec $A$, soit avec $~A$.

## fo-pb-10

- sheet: totales
- name: Les probabilités totales, avec les nombres de l’arbre
- left: P(B)
- answer: P(A) × P_A(B) + P(~A) × P_~A(B)
- gap: P(A) × P_A(B) + P(~A) × …
- fill: P_~A(B)
- wrong: P_A(B) + P_~A(B)
- wrong: P(A) × P_A(B)
- wrong: P(A) × P_~A(B) + P(~A) × P_A(B)
- note: On multiplie le long de chaque chemin, puis on additionne les chemins.

## fo-pb-11

- sheet: inverser
- name: La probabilité de $A$ sachant $B$
- left: P_B(A)
- answer: P(A ∩ B)/P(B)
- gap: …/P(B)
- fill: P(A ∩ B)
- wrong: P(A ∩ B)/P(A)
- wrong: 1 - P_A(B)
- wrong: P(A)/P(B)
- note: Un chemin, divisé par tous les chemins qui mènent à $B$.

## fo-pb-12

- sheet: independance
- name: Si $A$ et $B$ sont *indépendants*
- left: P(A ∩ B)
- answer: P(A) × P(B)
- gap: P(A) × …
- fill: P(B)
- wrong: P(A) + P(B)
- wrong: 0
- wrong: P(A)/P(B)
- note: Cette égalité sert dans les deux sens : pour calculer, ou pour prouver l’indépendance.

## fo-pb-13

- sheet: independance
- name: Si $A$ et $B$ sont *indépendants*
- left: P_A(B)
- answer: P(B)
- gap: P(…)
- fill: B
- wrong: P(A)
- wrong: 0
- wrong: P(A) × P(B)
- note: Savoir que $A$ est réalisé ne change rien pour $B$.

## fo-pb-14

- sheet: epreuves
- question: Deux épreuves sont indépendantes. Comment calcule-t-on la probabilité d’un résultat, puis d’un autre ?
- answer: on multiplie leurs probabilités
- wrong: on additionne leurs probabilités
- wrong: on prend la plus petite des deux
- note: Par exemple, deux dés ou deux tirages avec remise.

## fo-pb-15

- sheet: bernoulli
- name: En $n$ épreuves, la probabilité de n’avoir *aucun* succès
- left: P
- answer: (1 - p)^n
- gap: (…)^n
- fill: 1 - p
- wrong: p^n
- wrong: 1 - p^n
- wrong: n(1 - p)
- note: Ici, $p$ est la probabilité d’un succès.

## fo-pb-16

- sheet: bernoulli
- name: En $n$ épreuves, la probabilité d’avoir *au moins un* succès
- left: P
- answer: 1 - (1 - p)^n
- gap: 1 - …
- fill: (1 - p)^n
- wrong: 1 - p^n
- wrong: (1 - p)^n
- wrong: np
- note: On passe par le contraire : aucun succès.
