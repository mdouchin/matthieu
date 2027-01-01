---
skill: pb-con
sheet: conditionnelle
---

# Probabilité conditionnelle

## pb-con-01

- level: bases
- draw: a = 2..8 ; k = 1..9
- where: a ≠ k
- question: $P(A) = {dec: a/10}$ et $P(A ∩ B) = {dec: a*k/100}$. Calculez $P_A(B)$.
- expect: number
- answer: {dec: k/10}
- wrong: {dec: a*a*k/1000}
- wrong: {dec: (a - a*k/10)/10}
- wrong: {dec: (10 - k)/10}
- solution: On cherche la probabilité de $B$ sachant que $A$ est réalisé. On divise l’intersection par la probabilité de ce que l’on sait, $P(A)$ :
- solution: $P_A(B) = P(A ∩ B)/P(A) = {dec: a*k/100}/{dec: a/10} = {dec: k/10}$

## pb-con-02

- level: bases
- draw: p = 30 | 40 | 60 | 70 | 80
- question: On choisit un élève au hasard. $F$ : « c’est une fille » ; $S$ : « il suit la spécialité maths ». On lit : « Parmi les filles, {p} % suivent la spécialité maths. » Que vaut {dec: p/100} ?
- expect: choice
- answer: $P_F(S)$
- wrong: $P(F ∩ S)$
- wrong: $P_S(F)$
- wrong: $P(S)$
- hint: Dans quel groupe ce pourcentage est-il calculé ?
- solution: « Parmi les filles » : on sait déjà que l’élève est une fille.
- solution: C’est la probabilité de $S$ sachant $F$ : $P_F(S) = {dec: p/100}$.

## pb-con-03

- level: bases
- draw: p = 15 | 20 | 25 | 35
- question: On choisit un élève au hasard. $F$ : « c’est une fille » ; $S$ : « il suit la spécialité maths ». On lit : « {p} % des élèves sont des filles qui suivent la spécialité maths. » Que vaut {dec: p/100} ?
- expect: choice
- answer: $P(F ∩ S)$
- wrong: $P_F(S)$
- wrong: $P_S(F)$
- wrong: $P(F)$
- hint: Ce pourcentage est calculé parmi tous les élèves.
- solution: Le pourcentage porte sur tous les élèves, pas seulement sur les filles.
- solution: L’élève est une fille *et* suit la spécialité : $P(F ∩ S) = {dec: p/100}$.

## pb-con-04

- level: bases
- draw: r = 3..7 ; b = 2..7
- where: r ≠ b
- let: n = r + b
- question: Une urne contient {r} boules rouges et {b} bleues. On tire une boule rouge, sans la remettre. Quelle est la probabilité que la deuxième boule tirée soit rouge ?
- expect: number
- answer: {(r - 1)/(n - 1)}
- wrong: {r/n}
- wrong: {(r - 1)/n}
- wrong: {b/(n - 1)}
- solution: Après le premier tirage, il reste {r - 1} rouges et {b} bleues, soit {n - 1} boules.
- solution: La probabilité cherchée est ${r - 1}/{n - 1}{if: gcd(r - 1;n - 1) > 1 | = {(r - 1)/(n - 1)} | }$.

## pb-con-05

- level: methodes
- draw: a = 2..8 ; k = 1..9
- where: a ≠ k
- question: $P_A(B) = {dec: k/10}$ et $P(A ∩ B) = {dec: a*k/100}$. Calculez $P(A)$.
- expect: number
- answer: {dec: a/10}
- wrong: {dec: a*k*k/1000}
- wrong: {dec: (10 - a)/10}
- wrong: {dec: k/10}
- hint: Partez de $P(A ∩ B) = P(A) × P_A(B)$.
- solution: $P(A ∩ B) = P(A) × P_A(B)$, donc on divise par $P_A(B)$ :
- solution: $P(A) = P(A ∩ B)/P_A(B) = {dec: a*k/100}/{dec: k/10} = {dec: a/10}$

## pb-con-06

- level: methodes
- draw: k = 3..6
- let: c = round((7 - k)/2) 
- question: On lance un dé équilibré. $A$ : « le résultat est pair » ; $B$ : « le résultat est supérieur ou égal à {k} ». Calculez $P_A(B)$.
- expect: number
- answer: {c/3}
- wrong: {c/6}
- wrong: 1/2
- wrong: 5/6
- hint: Parmi 2, 4 et 6, combien conviennent ?
- solution: On sait que le résultat est pair : il ne reste que trois cas possibles, 2, 4 et 6.
- solution: {if: k ≤ 4 | Parmi eux, 4 et 6 sont supérieurs ou égaux à {k} : cela fait 2 cas. | Parmi eux, seul 6 est supérieur ou égal à {k} : cela fait 1 cas.}
- solution: Ces trois cas ont la même probabilité. On divise les cas favorables par les cas possibles :
- solution: $P_A(B) = {c}/3$

## pb-con-07

- level: methodes
- draw: a = 2..8 ; k = 1..9
- where: k ≠ 5 ; a ≠ 10 - k
- question: $P(A) = {dec: a/10}$ et $P(A ∩ B) = {dec: a*k/100}$. Calculez $P_A(~B)$.
- expect: number
- answer: {dec: (10 - k)/10}
- wrong: {dec: k/10}
- wrong: {dec: 1 - a*k/100}
- wrong: {dec: (10 - a)/10}
- hint: Calculez d’abord $P_A(B)$.
- solution: $P_A(B) = P(A ∩ B)/P(A) = {dec: a*k/100}/{dec: a/10} = {dec: k/10}$
- solution: Sachant $A$, soit $B$ se réalise, soit son contraire :
- solution: $P_A(~B) = 1 - P_A(B) = 1 - {dec: k/10} = {dec: (10 - k)/10}$

## pb-con-08

- level: defis
- question: Une famille a deux enfants. On suppose que chaque enfant est une fille ou un garçon avec la même probabilité, indépendamment de l’autre. On sait que l’un des deux au moins est une fille. Quelle est la probabilité que les deux soient des filles ?
- expect: number
- answer: 1/3
- wrong: 1/2
- wrong: 1/4
- wrong: 2/3
- hint: Écrivez les quatre cas possibles : FF, FG, GF, GG.
- solution: Les quatre cas FF, FG, GF et GG ont la même probabilité.
- solution: Sachant qu’il y a au moins une fille, il reste trois cas : FF, FG et GF.
- solution: Un seul convient : la probabilité est $1/3$.
- solution: La réponse $1/2$ serait juste si l’on savait que *l’aîné* est une fille.

## pb-con-09

- level: defis
- draw: a = 20 | 40 | 50 | 60 ; k = 1..7 ; d = 10..30
- where: a + d ≤ 95 ; a ≠ d + a*k/10 ; k*10 ≠ d + a*k/10
- let: c = a*k/10 ; b = c + d ; u = a + d
- question: $P(A) = {dec: a/100}$, $P(B) = {dec: b/100}$ et $P(A ∪ B) = {dec: u/100}$. Calculez $P_A(B)$.
- expect: number
- answer: {dec: k/10}
- wrong: {dec: c/100}
- wrong: {c/b}
- wrong: {dec: b/100}
- hint: Il manque $P(A ∩ B)$. Quelle formule relie l’union et l’intersection ?
- solution: On cherche d’abord l’intersection :
- solution: $P(A ∩ B) = P(A) + P(B) - P(A ∪ B)$
- solution: $P(A ∩ B) = {dec: a/100} + {dec: b/100} - {dec: u/100} = {dec: c/100}$
- solution: On divise par $P(A)$ :
- solution: $P_A(B) = {dec: c/100}/{dec: a/100} = {dec: k/10}$

## pb-con-10

- level: defis
- draw: a = 2..8 ; k = 2..8 ; b = 2..9
- where: 10*b > a*k ; 10*a + 10*b - a*k ≤ 95 ; a ≠ b
- question: $P(A) = {dec: a/10}$, $P(B) = {dec: b/10}$ et $P_A(B) = {dec: k/10}$. Calculez $P_B(A)$.
- expect: number
- answer: {a*k/(10*b)}
- wrong: {dec: k/10}
- wrong: {dec: a*k/100}
- wrong: {b*k/(10*a)}
- hint: Calculez d’abord $P(A ∩ B)$, avec $P_A(B)$.
- solution: On calcule l’intersection en partant de $A$ :
- solution: $P(A ∩ B) = P(A) × P_A(B) = {dec: a/10} × {dec: k/10} = {dec: a*k/100}$
- solution: On divise par $P(B)$ :
- solution: $P_B(A) = P(A ∩ B)/P(B) = {dec: a*k/100}/{dec: b/10} = {a*k/(10*b)}$
