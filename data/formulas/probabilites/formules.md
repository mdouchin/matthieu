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
- gap: … - P(A)
- fill: 1
- wrong: P(A) - 1
- wrong: 1 + P(A)
- wrong: -P(A)
- note: $A$ et $~A$ se partagent tout l’univers.
- mistake: P(A) - 1
- why: il a inversé la soustraction : on part de 1
- other: il fallait additionner 1 et P(A)
- other: il fallait diviser par P(A)
- situation: Il pleut demain avec la probabilité $P(M)$. Quelle est la probabilité qu’il ne pleuve pas ?
- right: $1 - P(M)$
- trap: $P(M) - 1$
- trap: $P(M)/2$

## fo-pb-02

- sheet: evenements
- name: La probabilité de « $A$ ou $B$ »
- left: P(A ∪ B)
- answer: P(A) + P(B) - P(A ∩ B)
- gap: P(A) + P(B) - …
- fill: P(A ∩ B)
- gap: P(A) + … - P(A ∩ B)
- fill: P(B)
- gap: P(A) + P(B) … P(A ∩ B)
- fill: −
- wrong: P(A) + P(B)
- wrong: P(A) + P(B) + P(A ∩ B)
- wrong: P(A) × P(B)
- note: Sans la soustraction, l’intersection serait comptée deux fois.
- mistake: P(A) + P(B)
- why: il compte deux fois les cas où $A$ et $B$ se réalisent ensemble
- other: il fallait multiplier $P(A)$ et $P(B)$
- other: il fallait retirer 1 à la somme
- situation: Dans un club, $E$ : « le membre fait des échecs », $G$ : « il joue au go ». Certains font les deux. Quelle est la probabilité que le membre joue à l’un au moins des deux jeux ?
- right: $P(E) + P(G) - P(E ∩ G)$
- trap: $P(E) + P(G)$
- trap: $P(E ∩ G)$
- trap: $P(E) × P(G)$

## fo-pb-03

- sheet: conditionnelle
- name: La probabilité de $B$ sachant $A$
- left: P_A(B)
- answer: P(A ∩ B)/P(A)
- gap: P(A ∩ B)/…
- fill: P(A)
- gap: …/P(A)
- fill: P(A ∩ B)
- wrong: P(A ∩ B)/P(B)
- wrong: P(A) × P(B)
- wrong: P(B)/P(A)
- note: On divise par la probabilité de ce que l’on sait.
- mistake: P(A ∩ B)/P(B)
- why: il divise par $P(B)$, alors que l’on sait $A$
- other: il fallait multiplier au lieu de diviser
- other: il fallait diviser par $P(A ∩ B)$
- situation: $T$ : « le train est en retard », $N$ : « il neige ». Quelle est la probabilité que le train soit en retard, sachant qu’il neige ?
- right: $P(N ∩ T)/P(N)$
- trap: $P(N ∩ T)/P(T)$
- trap: $P(N) × P(T)$
- trap: $P(N ∩ T)$

## fo-pb-04

- sheet: conditionnelle
- name: Sachant $A$, la probabilité que $B$ ne se réalise pas
- left: P_A(~B)
- answer: 1 - P_A(B)
- gap: 1 - …
- fill: P_A(B)
- gap: … - P_A(B)
- fill: 1
- wrong: 1 - P(B)
- wrong: 1 - P_B(A)
- wrong: 1 - P(A ∩ B)
- note: Sachant $A$, soit $B$ se réalise, soit son contraire.
- mistake: 1 - P(B)
- why: il oublie que l’on sait $A$ : il fallait $P_A(B)$
- other: il fallait additionner au lieu de soustraire
- other: il fallait partir de $P(A)$ au lieu de 1
- situation: Parmi les élèves à vélo ($V$), on connaît $P_V(C)$, la probabilité de porter un casque. Un élève est à vélo. Quelle est la probabilité qu’il n’ait pas de casque ?
- right: $1 - P_V(C)$
- trap: $1 - P(C)$
- trap: $1 - P(V)$
- trap: $P(V) - P_V(C)$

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
- gap: … × P_A(B)
- fill: P(A)
- gap: P(A) … P_A(B)
- fill: ×
- wrong: P(A) + P_A(B)
- wrong: P(B) × P_A(B)
- wrong: P(A) × P_B(A)
- note: On multiplie le long du chemin.
- mistake: P(A) × P(B)
- why: il fait comme si $A$ et $B$ étaient indépendants
- other: il fallait additionner les deux probabilités
- other: il fallait diviser par $P(A)$
- situation: $M$ : « la pièce vient de la machine M », $D$ : « elle a un défaut ». On connaît $P(M)$ et $P_M(D)$. Quelle est la probabilité que la pièce vienne de M *et* ait un défaut ?
- right: $P(M) × P_M(D)$
- trap: $P(M) + P_M(D)$
- trap: $P(D) × P_M(D)$
- trap: $P_M(D)$

## fo-pb-09

- sheet: totales
- name: Les probabilités totales, avec des intersections
- left: P(B)
- answer: P(A ∩ B) + P(~A ∩ B)
- gap: P(A ∩ B) + …
- fill: P(~A ∩ B)
- gap: … + P(~A ∩ B)
- fill: P(A ∩ B)
- gap: P(A ∩ B) … P(~A ∩ B)
- fill: +
- wrong: P(A ∩ B) + P(A ∩ ~B)
- wrong: P(A ∩ B) × P(~A ∩ B)
- wrong: P_A(B) + P_~A(B)
- note: $B$ se réalise soit avec $A$, soit avec $~A$.
- mistake: P(A ∩ B) + P(A ∩ ~B)
- why: il additionne deux cas où $A$ se réalise : cela donne $P(A)$
- other: il fallait multiplier les deux intersections
- other: il fallait retirer l’intersection au lieu de l’ajouter
- situation: Un élève vient en bus ($B$) ou autrement. $R$ : « il est en retard ». Comment trouver $P(R)$ ?
- right: $P(B ∩ R) + P(~B ∩ R)$
- trap: $P(B ∩ R) + P(B ∩ ~R)$
- trap: $P(B ∩ R)$
- trap: $P(B) + P(R)$

## fo-pb-10

- sheet: totales
- name: Les probabilités totales, avec les nombres de l’arbre
- left: P(B)
- answer: P(A) × P_A(B) + P(~A) × P_~A(B)
- gap: P(A) × P_A(B) + P(~A) × …
- fill: P_~A(B)
- gap: P(A) × … + P(~A) × P_~A(B)
- fill: P_A(B)
- gap: P(A) × P_A(B) + … × P_~A(B)
- fill: P(~A)
- wrong: P_A(B) + P_~A(B)
- wrong: P(A) × P_A(B)
- wrong: P(A) × P_~A(B) + P(~A) × P_A(B)
- note: On multiplie le long de chaque chemin, puis on additionne les chemins.
- mistake: P_A(B) + P_~A(B)
- why: il oublie de multiplier par $P(A)$ et par $P(~A)$
- other: il fallait prendre la moyenne des deux nombres
- other: il fallait multiplier les deux nombres
- situation: Une usine a deux machines, M et une autre. $D$ : « la pièce a un défaut ». On connaît $P(M)$, $P_M(D)$ et $P_~M(D)$. Comment trouver $P(D)$ ?
- right: $P(M) × P_M(D) + P(~M) × P_~M(D)$
- trap: $P_M(D) + P_~M(D)$
- trap: $P(M) × P_M(D)$
- trap: $P(M) × P_~M(D) + P(~M) × P_M(D)$

## fo-pb-11

- sheet: inverser
- name: La probabilité de $A$ sachant $B$
- left: P_B(A)
- answer: P(A ∩ B)/P(B)
- gap: …/P(B)
- fill: P(A ∩ B)
- gap: P(A ∩ B)/…
- fill: P(B)
- wrong: P(A ∩ B)/P(A)
- wrong: 1 - P_A(B)
- wrong: P(A)/P(B)
- note: Un chemin, divisé par tous les chemins qui mènent à $B$.
- mistake: P(A ∩ B)/P(A)
- why: il calcule $P_A(B)$ : ici, on sait $B$
- other: il fallait multiplier par $P(A)$
- other: il fallait partir de 1
- situation: Une pièce a un défaut ($D$). Quelle est la probabilité qu’elle vienne de la machine M ?
- right: $P(M ∩ D)/P(D)$
- trap: $P(M ∩ D)/P(M)$
- trap: $P(M) × P_M(D)$
- trap: $1 - P_M(D)$

## fo-pb-12

- sheet: independance
- name: Si $A$ et $B$ sont *indépendants*
- left: P(A ∩ B)
- answer: P(A) × P(B)
- gap: P(A) × …
- fill: P(B)
- gap: P(A) … P(B)
- fill: ×
- wrong: P(A) + P(B)
- wrong: 0
- wrong: P(A)/P(B)
- note: Cette égalité sert dans les deux sens : pour calculer, ou pour prouver l’indépendance.
- mistake: P(A) + P(B)
- why: il additionne, alors que pour « $A$ et $B$ » on multiplie
- other: il fallait retirer $P(A ∩ B)$
- other: il fallait diviser $P(A)$ par $P(B)$
- situation: Deux feux fonctionnent indépendamment. $V$ : « le premier est vert », $W$ : « le second est vert ». Quelle est la probabilité que les deux soient verts ?
- right: $P(V) × P(W)$
- trap: $P(V) + P(W)$
- trap: $P(V) + P(W) - P(V ∩ W)$
- trap: $P(V)/P(W)$

## fo-pb-13

- sheet: independance
- name: Si $A$ et $B$ sont *indépendants*
- left: P_A(B)
- answer: P(B)
- wrong: P(A)
- wrong: 0
- wrong: P(A) × P(B)
- note: Savoir que $A$ est réalisé ne change rien pour $B$.
- mistake: P(A)
- why: il donne $P(A)$ : savoir $A$ ne change pas la probabilité de $B$, donc on garde $P(B)$
- other: il fallait multiplier $P(A)$ et $P(B)$
- other: la réponse est 0, car $A$ et $B$ n’ont pas de lien
- situation: On lance une pièce, puis un dé, qui sont indépendants. $F$ : « face », $S$ : « le dé donne 6 ». Que vaut $P_F(S)$ ?
- right: $P(S)$
- trap: $P(F)$
- trap: $P(F) × P(S)$
- trap: 0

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
- gap: (1 - p)^…
- fill: n
- wrong: p^n
- wrong: 1 - p^n
- wrong: n(1 - p)
- note: Ici, $p$ est la probabilité d’un succès.
- mistake: 1 - p^n
- why: il calcule le contraire de « $n$ succès », et non « $n$ échecs »
- other: il fallait multiplier $p$ par $n$
- other: il fallait additionner 1 et $p^n$
- situation: Un tireur touche la cible avec la probabilité $p$. Il tire 3 fois, de façon indépendante. Quelle est la probabilité qu’il la manque à chaque fois ?
- right: $(1 - p)^3$
- trap: $1 - p^3$
- trap: $p^3$
- trap: $3(1 - p)$

## fo-pb-16

- sheet: bernoulli
- name: En $n$ épreuves, la probabilité d’avoir *au moins un* succès
- left: P
- answer: 1 - (1 - p)^n
- gap: 1 - …
- fill: (1 - p)^n
- gap: … - (1 - p)^n
- fill: 1
- wrong: 1 - p^n
- wrong: (1 - p)^n
- wrong: np
- note: On passe par le contraire : aucun succès.
- mistake: 1 - p^n
- why: le contraire de « au moins un succès » est « aucun succès », de probabilité $(1 - p)^n$
- other: il fallait multiplier $p$ par $n$
- other: il ne fallait pas partir de 1
- situation: Un tireur touche la cible avec la probabilité $p$. Il tire 3 fois, de façon indépendante. Quelle est la probabilité qu’il la touche au moins une fois ?
- right: $1 - (1 - p)^3$
- trap: $3p$
- trap: $1 - p^3$
- trap: $(1 - p)^3$
