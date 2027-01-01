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

## pb-arb-12

- level: bases
- draw: p = 20 | 30 | 40 | 60 | 70 ; q = 70 | 80 | 90 ; r = 10 | 20 | 30
- where: p ≠ r ; p ≠ q ; q + r ≠ 100 ; p + q ≠ 100 ; p + r ≠ 100
- question: Au lycée, {p} % des élèves sont internes. {q} % des internes déjeunent à la cantine, et {r} % des autres élèves. $I$ : « l’élève est interne » ; $C$ : « il déjeune à la cantine ». Quel arbre convient ?
- expect: choice
- answer: tree: I {dec: p/100} [C {dec: q/100} ; ~C {dec: 1-q/100}] ; ~I {dec: 1-p/100} [C {dec: r/100} ; ~C {dec: 1-r/100}]
- wrong: tree: I {dec: p/100} [C {dec: r/100} ; ~C {dec: 1-r/100}] ; ~I {dec: 1-p/100} [C {dec: q/100} ; ~C {dec: 1-q/100}]
- wrong: tree: C {dec: p/100} [I {dec: q/100} ; ~I {dec: 1-q/100}] ; ~C {dec: 1-p/100} [I {dec: r/100} ; ~I {dec: 1-r/100}]
- hint: Commencez par ce que l’on connaît pour tous les élèves.
- solution: On connaît la proportion d’internes parmi *tous* les élèves : c’est le premier niveau, avec $P(I) = {dec: p/100}$ et $P(~I) = 1 - {dec: p/100} = {dec: 1-p/100}$.
- solution: « {q} % des internes » : on sait que l’élève est interne, donc $P_I(C) = {dec: q/100}$. Cette branche part de $I$.
- solution: « {r} % des autres élèves » : $P_~I(C) = {dec: r/100}$. Cette branche part de $~I$.
- solution: On complète avec des sommes égales à 1.

## pb-arb-13

- level: bases
- draw: p = 2..8 ; q = 1..9 ; r = 1..9 ; t = 0 | 1 | 2 ; e = -1 | 1
- where: p ≠ 5 ; q ≠ r ; 10 - p + e > 0 ; 10 - p + e < 10 ; 10 - q + e > 0 ; 10 - q + e < 10 ; 10 - r + e > 0 ; 10 - r + e < 10
- let: a = 10 - p + e*max(0;1-t) ; b = 10 - q + e*(1 - abs(t-1)) ; c = 10 - r + e*max(0;t-1)
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: b/10}] ; ~A {dec: a/10} [B {dec: r/10} ; ~B {dec: c/10}]
- question: Un élève s’est trompé dans cet arbre. Où est l’erreur ?
- expect: choice
- answer: {if: t = 0 | dans les deux branches du départ | {if: t = 1 | dans les deux branches qui partent de $A$ | dans les deux branches qui partent de $~A$}}
- wrong: {if: t = 0 | dans les deux branches qui partent de $A$ | dans les deux branches du départ}
- wrong: {if: t = 2 | dans les deux branches qui partent de $A$ | dans les deux branches qui partent de $~A$}
- hint: Vérifiez la somme des branches qui partent de chaque point.
- solution: On additionne les branches qui partent de chaque point :
- solution: Départ : ${dec: p/10} + {dec: a/10}$, soit {dec: (p+a)/10}.
- solution: Depuis $A$ : ${dec: q/10} + {dec: b/10}$, soit {dec: (q+b)/10}.
- solution: Depuis $~A$ : ${dec: r/10} + {dec: c/10}$, soit {dec: (r+c)/10}.
- solution: Chaque somme doit valoir 1. L’erreur est {if: t = 0 | dans les deux branches du départ | {if: t = 1 | dans les deux branches qui partent de $A$ | dans les deux branches qui partent de $~A$}}.

## pb-arb-02

- level: methodes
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
- solution: Premier tirage : {r} rouges sur {n} boules, donc ${r}/{n}$.
- solution: Deuxième tirage : il manque une rouge. Il reste {r-1} rouges sur {n-1} boules, donc ${r-1}/{n-1}$.
- solution: Troisième tirage : il reste {if: r > 3 | {r-2} rouges | 1 rouge} sur {n-2} boules, donc ${r-2}/{n-2}$.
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

## pb-arb-14

- level: defis
- draw: m = 2..5 ; k = 2..6
- where: m ≠ k ; 1 + m + k ≠ 2*k
- let: s = 1 + m + k
- question: D’un même point d’un arbre partent trois branches, vers $A$, $B$ et $C$. $B$ est {m} fois plus probable que $A$, et $C$ est {k} fois plus probable que $A$. Quelle probabilité écrit-on sur la branche de $C$ ?
- expect: number
- answer: {k/s}
- wrong: {1/s}
- wrong: {m/s}
- wrong: {k/(m+k)}
- hint: Notez $x$ la probabilité de $A$. Que vaut la somme des trois branches ?
- solution: On note $x$ la probabilité de $A$. Celle de $B$ est ${m}x$, celle de $C$ est ${k}x$.
- solution: La somme des branches qui partent d’un même point vaut 1 :
- solution: $x + {m}x + {k}x = 1$
- solution: ${s}x = 1$
- solution: $x = 1/{s}$
- solution: Sur la branche de $C$, on écrit ${k}x = {k} × 1/{s} = {k/s}$.

## pb-arb-15

- level: defis
- draw: n = 200 | 300 | 400 ; i = 40 | 50 | 60 | 80 ; c = 20 | 25 | 30 | 35 | 40 | 45 ; d = 50 | 60 | 80 | 90 | 100 | 120 | 140 | 150
- where: c < i ; d < n - i ; d/(n-i) ≠ c/i
- let: t = c + d
- question: Un lycée a {n} élèves, dont {i} internes. {t} élèves déjeunent à la cantine, et parmi eux, {c} sont internes. $I$ : « l’élève est interne » ; $C$ : « il déjeune à la cantine ». On construit un arbre qui commence par $I$ et $~I$. Quelle probabilité écrit-on sur la branche de $~I$ vers $C$ ?
- expect: number
- answer: {d/(n-i)}
- wrong: {t/n}
- wrong: {d/n}
- wrong: {c/i}
- hint: Cette branche porte $P_~I(C)$. Combien d’élèves ne sont pas internes ? Combien d’entre eux déjeunent à la cantine ?
- solution: Cette branche porte $P_~I(C)$ : on ne regarde que les élèves qui ne sont pas internes.
- solution: Ils sont ${n} - {i} = {n-i}$.
- solution: Parmi eux, ${t} - {c} = {d}$ déjeunent à la cantine.
- solution: $P_~I(C) = {d}/{n-i}{if: gcd(d;n-i) > 1 | = {d/(n-i)} | }$

## pb-arb-16

- level: defis
- sheet: intersection
- draw: r = 2..6 ; b = 2..6
- where: r ≠ b
- let: n = r + b
- question: Une urne contient {r} boules rouges et {b} bleues. On tire deux boules, l’une après l’autre, sans remise. Quelle est la probabilité d’obtenir au moins une rouge ?
- expect: number
- answer: {1 - b*(b-1)/(n*(n-1))}
- wrong: {1 - b*b/(n*n)}
- wrong: {b*(b-1)/(n*(n-1))}
- wrong: {r*(r-1)/(n*(n-1))}
- hint: Le contraire de « au moins une rouge » est « deux bleues ».
- solution: Le contraire de « au moins une rouge » est « deux bleues ». On suit ce chemin de l’arbre :
- solution: ${b}/{n} × {b-1}/{n-1} = {b*(b-1)/(n*(n-1))}$
- solution: On passe au contraire :
- solution: $1 - {b*(b-1)/(n*(n-1))} = {1 - b*(b-1)/(n*(n-1))}$

## pb-arb-17

- level: defis
- draw: p = 1..9 ; r = 1..9
- where: r ≠ 5 ; p ≠ r ; 10 - p ≠ r
- let: a = 10 - p
- figure: tree: A {dec: p/10} [B ; ~B] ; ~A [B ; ~B ?]
- question: On sait que $P(~A ∩ B) = {dec: a*r/100}$. Quelle probabilité faut-il écrire à la place du point d’interrogation ?
- expect: number
- answer: {dec: 1 - r/10}
- wrong: {dec: r/10}
- wrong: {dec: a*r/100}
- wrong: {dec: 1 - a*r/100}
- hint: Trouvez $P(~A)$, puis $P_~A(B)$, puis complétez à 1.
- solution: On complète la première branche : $P(~A) = 1 - {dec: p/10} = {dec: a/10}$.
- solution: On trouve la branche de $~A$ vers $B$ :
- solution: $P_~A(B) = P(~A ∩ B)/P(~A) = {dec: a*r/100}/{dec: a/10} = {dec: r/10}$
- solution: La somme des deux branches vaut 1 :
- solution: $P_~A(~B) = 1 - {dec: r/10} = {dec: 1 - r/10}$

## pb-arb-18

- level: bases
- sheet: intersection
- draw: p = 2..6 ; q = 1..3 ; r = 1..9
- where: r ≠ q
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Un élève écrit $P(A ∩ B) = {dec: p/10} + {dec: q/10} = {dec: (p+q)/10}$. Quelle est son erreur ?
- expect: choice
- answer: il a additionné : le long d’un chemin, on multiplie
- wrong: il a suivi un autre chemin que celui de $A$ et $B$
- wrong: il devait ajouter aussi la branche de $~A$ vers $B$
- wrong: aucune, son calcul est juste
- hint: Une intersection peut-elle être plus probable que $A$ ?
- solution: Il a pris les bonnes branches, mais le long d’un chemin, on multiplie :
- solution: $P(A ∩ B) = {dec: p/10} × {dec: q/10} = {dec: p*q/100}$
- solution: On pouvait s’en douter : {dec: (p+q)/10} est plus grand que $P(A)$, ce qui est impossible.

## pb-arb-19

- level: defis
- sheet: intersection
- draw: n = 4..12
- let: t = n*(n-1)/2
- question: Une urne contient $n$ boules, dont 2 rouges. On tire deux boules, l’une après l’autre, sans remise. La probabilité d’obtenir deux rouges est $1/{t}$. Que vaut $n$ ?
- expect: number
- answer: {n}
- wrong: {n+1}
- wrong: {n-1}
- wrong: {2*t}
- hint: Écrivez cette probabilité avec $n$, puis cherchez deux entiers qui se suivent.
- solution: Au premier tirage, il y a 2 rouges sur $n$ boules. Au deuxième, il reste 1 rouge sur $n - 1$ boules :
- solution: $2/n × 1/(n - 1) = 1/{t}$
- solution: $n(n - 1) = {2*t}$
- solution: On cherche deux entiers qui se suivent et dont le produit est {2*t} :
- solution: ${n} × {n-1} = {2*t}$
- solution: Donc $n = {n}$.
