---
skill: pb-log
sheet: conditionnelle
---

# Vrai ou faux

## pb-log-01

- level: bases
- sheet: independance
- question: Vrai ou faux ? Deux événements qui ne peuvent pas se réaliser ensemble, de probabilités non nulles, sont indépendants.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Si $A$ est réalisé, que devient la probabilité de $B$ ?
- solution: Si $A$ est réalisé, alors $B$ devient impossible : $P_A(B) = 0$, alors que $P(B) ≠ 0$.
- solution: Savoir $A$ change la probabilité de $B$. L’affirmation est fausse.

## pb-log-02

- level: bases
- question: Vrai ou faux ? $P_A(B) + P_A(~B) = 1$ dès que $P(A) ≠ 0$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Sachant $A$, soit $B$ se réalise, soit son contraire.
- solution: L’affirmation est vraie. Sur l’arbre, ce sont les deux branches qui partent de $A$.

## pb-log-03

- level: bases
- sheet: totales
- draw: q = 2..4 ; r = 1..5
- question: Vrai ou faux ? Si $P_A(B) = {dec: q/10}$ et $P_~A(B) = {dec: r/10}$, alors $P(B) = {dec: (q+r)/10}$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Par quoi faut-il multiplier chaque nombre ?
- solution: Il faut multiplier chaque nombre par la probabilité du premier événement :
- solution: $P(B) = P(A) × {dec: q/10} + P(~A) × {dec: r/10}$
- solution: $P(B)$ est entre {dec: min(q;r)/10} et {dec: max(q;r)/10}. L’affirmation est fausse.

## pb-log-04

- level: methodes
- sheet: intersection
- question: Vrai ou faux ? Pour tous les événements $A$ et $B$, $P(A ∩ B) ≤ P(A)$.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: Quand $A ∩ B$ se réalise, $A$ se réalise aussi. L’intersection ne peut pas être plus probable.
- solution: L’affirmation est vraie.

## pb-log-05

- level: methodes
- sheet: inverser
- question: Vrai ou faux ? Pour tous les événements $A$ et $B$ de probabilités non nulles, $P_A(B) = P_B(A)$.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Comparez « sachant que c’est un chat, il a quatre pattes » et « sachant qu’il a quatre pattes, c’est un chat ».
- solution: $P_A(B)$ se divise par $P(A)$, et $P_B(A)$ par $P(B)$.
- solution: Presque tous les chats ont quatre pattes, mais peu d’animaux à quatre pattes sont des chats.
- solution: L’affirmation est fausse.

## pb-log-06

- level: methodes
- sheet: independance
- question: Vrai ou faux ? Si $A$ et $B$ sont indépendants, alors $~A$ et $B$ le sont aussi.
- expect: choice
- answer: Vrai
- wrong: Faux
- solution: $P(~A ∩ B) = P(B) - P(A ∩ B) = P(B) - P(A) × P(B)$
- solution: $P(~A ∩ B) = P(B) × (1 - P(A)) = P(B) × P(~A)$
- solution: L’affirmation est vraie.

## pb-log-07

- level: methodes
- sheet: epreuves
- draw: n = 4..9
- question: Vrai ou faux ? Une pièce équilibrée vient de donner {n} fois de suite pile. Au prochain lancer, face est plus probable que pile.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Les lancers sont indépendants : la pièce ne garde aucun souvenir.
- solution: La probabilité de face est toujours $1/2$. L’affirmation est fausse.

## pb-log-08

- level: defis
- sheet: inverser
- question: Vrai ou faux ? $A$ et $B$ ont des probabilités non nulles. Si $P_A(B) > P(B)$, alors $P_B(A) > P(A)$.
- expect: choice
- answer: Vrai
- wrong: Faux
- hint: Écrivez les deux inégalités avec $P(A ∩ B)$.
- solution: $P_A(B) > P(B)$ veut dire $P(A ∩ B) > P(A) × P(B)$.
- solution: On divise par $P(B)$, qui est positif : $P_B(A) > P(A)$.
- solution: L’affirmation est vraie : si $A$ favorise $B$, alors $B$ favorise $A$.

## pb-log-09

- level: defis
- sheet: inverser
- draw: s = 95 | 98 | 99
- question: Vrai ou faux ? Un test est positif chez {s} % des malades. Si mon test est positif, j’ai donc {s} % de risque d’être malade.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: {dec: s/100} est la probabilité d’un test positif sachant que l’on est malade : $P_M(T)$.
- solution: On cherche l’inverse, $P_T(M)$. Elle dépend aussi de la fréquence de la maladie et des faux positifs.
- solution: L’affirmation est fausse.

## pb-log-10

- level: bases
- sheet: tableau-croise
- question: Vrai ou faux ? Dans un tableau d’effectifs, pour calculer $P_A(B)$, on divise par l’effectif total du tableau.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: On sait que $A$ est réalisé : on divise par le total de $A$ seulement.
- solution: Diviser par l’effectif total donne $P(A ∩ B)$. L’affirmation est fausse.

## pb-log-11

- level: defis
- sheet: independance
- question: Vrai ou faux ? Si $A$ et $B$ sont indépendants, et si $B$ et $C$ sont indépendants, alors $A$ et $C$ sont indépendants.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Que se passe-t-il si $C$ est le même événement que $A$ ?
- solution: Contre-exemple : on lance une pièce et un dé. $A$ : « pile » ; $B$ : « 6 » ; $C$ : « pile » aussi.
- solution: $A$ et $B$ sont indépendants, $B$ et $C$ aussi. Mais $A$ et $C$ sont le même événement : $P_A(C) = 1$.
- solution: L’affirmation est fausse.

## pb-log-12

- level: defis
- sheet: bernoulli
- draw: n = 3 | 4
- question: Vrai ou faux ? J’ai une chance sur {n} de gagner à un jeu. Si je joue {n} fois, de façon indépendante, je suis sûr de gagner au moins une fois.
- expect: choice
- answer: Faux
- wrong: Vrai
- hint: Calculez la probabilité de perdre {n} fois de suite.
- solution: La probabilité de perdre une partie est ${n-1}/{n}$.
- solution: Celle de perdre {n} fois de suite est $({n-1}/{n})^{n} = {(n-1)^n}/{n^n}$ : elle n’est pas nulle.
- solution: Je gagne au moins une fois avec une probabilité d’environ {round(100 - 100*((n-1)/n)^n)} %. L’affirmation est fausse.
