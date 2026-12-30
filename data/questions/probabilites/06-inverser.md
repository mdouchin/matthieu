---
skill: pb-inv
sheet: inverser
---

# Remonter l’arbre

## pb-inv-01

- level: bases
- draw: b = 2..8 ; k = 1..9
- where: b ≠ k
- question: $P(B) = {dec: b/10}$ et $P(A ∩ B) = {dec: b*k/100}$. Calculez $P_B(A)$.
- expect: number
- answer: {dec: k/10}
- wrong: {dec: b*b*k/1000}
- wrong: {dec: 1-k/10}
- wrong: {dec: b/10}
- solution: On sait $B$ : on divise par $P(B)$.
- solution: $P_B(A) = P(A ∩ B)/P(B) = {dec: b*k/100}/{dec: b/10} = {dec: k/10}$

## pb-inv-02

- level: bases
- question: Sur un arbre, on lit $P(A)$, $P_A(B)$ et $P_~A(B)$. On a déjà calculé $P(B)$. Comment obtenir $P_B(A)$ ?
- expect: choice
- answer: $(P(A) × P_A(B))/P(B)$
- wrong: $1 - P_A(B)$
- wrong: $(P(A) × P_A(B))/P(A)$
- wrong: $P_A(B)/P(B)$
- solution: $P_B(A) = P(A ∩ B)/P(B)$, et $P(A ∩ B) = P(A) × P_A(B)$.
- solution: $P_B(A) = (P(A) × P_A(B))/P(B)$

## pb-inv-03

- level: bases
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- let: t = p*q + (10-p)*r ; g = gcd(p*q;t)
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: On a calculé $P(B) = {dec: t/100}$. Donnez $P_B(A)$ sous forme de fraction.
- expect: number
- answer: {p*q/g}/{t/g}
- wrong: {dec: q/10}
- wrong: {dec: p*q/100}
- wrong: {dec: 1-q/10}
- solution: $P(A ∩ B) = {dec: p/10} × {dec: q/10} = {dec: p*q/100}$
- solution: $P_B(A) = P(A ∩ B)/P(B) = {dec: p*q/100}/{dec: t/100} = {p*q/g}/{t/g}$

## pb-inv-04

- level: methodes
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- let: t = p*q + (10-p)*r ; g = gcd(p*q;t)
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Calculez $P_B(A)$. Donnez une fraction.
- expect: number
- answer: {p*q/g}/{t/g}
- wrong: {dec: q/10}
- wrong: {dec: p*q/100}
- wrong: {dec: p/10}
- hint: Calculez d’abord $P(B)$, avec les deux chemins.
- solution: $P(A ∩ B) = {dec: p/10} × {dec: q/10} = {dec: p*q/100}$
- solution: $P(~A ∩ B) = {dec: 1-p/10} × {dec: r/10} = {dec: (10-p)*r/100}$
- solution: $P(B) = {dec: p*q/100} + {dec: (10-p)*r/100} = {dec: t/100}$
- solution: $P_B(A) = P(A ∩ B)/P(B) = {dec: p*q/100}/{dec: t/100} = {p*q/g}/{t/g}$

## pb-inv-05

- level: methodes
- draw: p = 20 | 30 | 40 | 60 | 70 ; q = 5 | 10 | 15 ; r = 2 | 4 | 8
- let: t = p*q + (100-p)*r ; g = gcd(p*q;t)
- question: Une usine a deux machines. La machine A fabrique {p} % des pièces. {q} % des pièces de A ont un défaut, et {r} % des pièces de l’autre machine. Une pièce a un défaut. Quelle est la probabilité qu’elle vienne de A ? Donnez une fraction.
- expect: number
- answer: {p*q/g}/{t/g}
- wrong: {dec: q/100}
- wrong: {dec: p/100}
- wrong: {dec: p*q/10000}
- hint: On sait que la pièce a un défaut : on cherche $P_D(A)$.
- solution: $P(A ∩ D) = {dec: p/100} × {dec: q/100} = {dec: p*q/10000}$
- solution: $P(~A ∩ D) = {dec: 1-p/100} × {dec: r/100} = {dec: (100-p)*r/10000}$
- solution: $P(D) = {dec: p*q/10000} + {dec: (100-p)*r/10000} = {dec: t/10000}$
- solution: $P_D(A) = P(A ∩ D)/P(D) = {dec: p*q/10000}/{dec: t/10000} = {p*q/g}/{t/g}$

## pb-inv-06

- level: defis
- draw: m = 1 | 2 | 5 | 10 ; s = 90 | 95 | 98 ; f = 2 | 5 | 10
- let: k = m*s ; t = k + (100-m)*f ; g = gcd(k;t)
- question: Une maladie touche {m} % d’une population. Un test est positif chez {s} % des malades, et aussi chez {f} % des personnes non malades. Une personne a un test positif. Quelle est la probabilité qu’elle soit malade ? Donnez une fraction.
- expect: number
- answer: {k/g}/{t/g}
- wrong: {dec: s/100}
- wrong: {dec: k/10000}
- wrong: {dec: 1-f/100}
- hint: $M$ : « malade », $T$ : « test positif ». On cherche $P_T(M)$.
- solution: $P(M ∩ T) = {dec: m/100} × {dec: s/100} = {dec: k/10000}$
- solution: $P(~M ∩ T) = {dec: 1-m/100} × {dec: f/100} = {dec: (100-m)*f/10000}$
- solution: $P(T) = {dec: k/10000} + {dec: (100-m)*f/10000} = {dec: t/10000}$
- solution: $P_T(M) = {dec: k/10000}/{dec: t/10000} = {k/g}/{t/g}$
- solution: Cela fait environ {round(100*k/t)} % : bien moins que {s} %, car les personnes non malades sont beaucoup plus nombreuses.

## pb-inv-07

- level: methodes
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- let: u = p*(10-q) ; t = u + (10-p)*(10-r) ; g = gcd(u;t)
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Calculez $P_~B(A)$. Donnez une fraction.
- expect: number
- answer: {u/g}/{t/g}
- wrong: {dec: 1-q/10}
- wrong: {dec: u/100}
- wrong: {dec: p/10}
- hint: On sait $~B$ : on divise par $P(~B)$.
- solution: $P(A ∩ ~B) = {dec: p/10} × {dec: 1-q/10} = {dec: u/100}$
- solution: $P(~B) = {dec: u/100} + {dec: 1-p/10} × {dec: 1-r/10} = {dec: u/100} + {dec: (10-p)*(10-r)/100} = {dec: t/100}$
- solution: $P_~B(A) = P(A ∩ ~B)/P(~B) = {dec: u/100}/{dec: t/100} = {u/g}/{t/g}$

## pb-inv-08

- level: defis
- question: $A$ et $B$ sont deux événements tels que $P(A ∩ B) ≠ 0$. À quelle condition a-t-on $P_A(B) = P_B(A)$ ?
- expect: choice
- answer: $P(A) = P(B)$
- wrong: $A$ et $B$ sont indépendants
- wrong: $P(A) + P(B) = 1$
- wrong: toujours : l’ordre ne compte pas
- solution: $P_A(B) = P(A ∩ B)/P(A)$ et $P_B(A) = P(A ∩ B)/P(B)$.
- solution: Les numérateurs sont égaux et non nuls. Les quotients sont donc égaux seulement si $P(A) = P(B)$.
