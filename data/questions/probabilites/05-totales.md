---
skill: pb-tot
sheet: totales
---

# Probabilités totales

## pb-tot-01

- level: bases
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- let: t = (p*q + (10-p)*r)/100
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Calculez $P(B)$.
- expect: number
- answer: {dec: t}
- wrong: {dec: p*q/100}
- wrong: {dec: (q+r)/10}
- wrong: {dec: (q+r)/20}
- hint: Deux chemins mènent à $B$.
- solution: On additionne les deux chemins qui mènent à $B$ :
- solution: $P(B) = P(A ∩ B) + P(~A ∩ B)$
- solution: $P(A ∩ B) = {dec: p/10} × {dec: q/10} = {dec: p*q/100}$
- solution: $P(~A ∩ B) = {dec: 1-p/10} × {dec: r/10} = {dec: (10-p)*r/100}$
- solution: $P(B) = {dec: p*q/100} + {dec: (10-p)*r/100} = {dec: t}$

## pb-tot-02

- level: bases
- question: $A$ et $B$ sont deux événements. Quelle égalité donne toujours $P(B)$ ?
- expect: choice
- answer: $P(B) = P(A ∩ B) + P(~A ∩ B)$
- wrong: $P(B) = P_A(B) + P_~A(B)$
- wrong: $P(B) = P(A) × P_A(B)$
- wrong: $P(B) = P(A ∩ B) + P(A ∩ ~B)$
- solution: Quand $B$ se réalise, c’est soit avec $A$, soit avec $~A$.
- solution: On additionne donc $P(A ∩ B)$ et $P(~A ∩ B)$ : ce sont les probabilités totales.

## pb-tot-03

- level: bases
- draw: a = 5..45 ; b = 5..45
- where: a ≠ b
- question: $P(A ∩ B) = {dec: a/100}$ et $P(~A ∩ B) = {dec: b/100}$. Calculez $P(B)$.
- expect: number
- answer: {dec: (a+b)/100}
- wrong: {dec: a*b/10000}
- wrong: {dec: abs(a-b)/100}
- wrong: {dec: 1-(a+b)/100}
- solution: $B$ se réalise soit avec $A$, soit avec $~A$ :
- solution: $P(B) = P(A ∩ B) + P(~A ∩ B) = {dec: a/100} + {dec: b/100} = {dec: (a+b)/100}$

## pb-tot-04

- level: methodes
- draw: p = 20 | 30 | 40 | 60 | 70 ; q = 5 | 10 | 15 ; r = 2 | 4 | 8
- let: t = (p*q + (100-p)*r)/10000
- question: Une usine a deux machines. La machine A fabrique {p} % des pièces. {q} % des pièces de A ont un défaut, et {r} % des pièces de l’autre machine. On prend une pièce au hasard. Quelle est la probabilité qu’elle ait un défaut ?
- expect: number
- answer: {dec: t}
- wrong: {dec: (q+r)/100}
- wrong: {dec: (q+r)/200}
- wrong: {dec: p*q/10000}
- hint: Dessinez l’arbre : la machine d’abord, le défaut ensuite.
- solution: $A$ : « la pièce vient de A » ; $D$ : « elle a un défaut ».
- solution: tree: A {dec: p/100} [D* {dec: q/100} ; ~D {dec: 1-q/100}] ; ~A {dec: 1-p/100} [D* {dec: r/100} ; ~D {dec: 1-r/100}]
- solution: $P(D) = P(A) × P_A(D) + P(~A) × P_~A(D)$
- solution: $P(D) = {dec: p/100} × {dec: q/100} + {dec: 1-p/100} × {dec: r/100} = {dec: p*q/10000} + {dec: (100-p)*r/10000} = {dec: t}$

## pb-tot-05

- level: methodes
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- let: t = (p*(10-q) + (10-p)*(10-r))/100
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: Calculez $P(~B)$.
- expect: number
- answer: {dec: t}
- wrong: {dec: 1-t}
- wrong: {dec: p*(10-q)/100}
- wrong: {dec: (20-q-r)/20}
- solution: On additionne les deux chemins qui mènent à $~B$ :
- solution: $P(~B) = {dec: p/10} × {dec: 1-q/10} + {dec: 1-p/10} × {dec: 1-r/10} = {dec: p*(10-q)/100} + {dec: (10-p)*(10-r)/100} = {dec: t}$

## pb-tot-06

- level: methodes
- draw: a = 2..5 ; b = 2..4 ; q = 1..9 ; r = 1..9 ; s = 1..9
- where: a + b ≤ 8 ; q ≠ r ; r ≠ s ; q ≠ s
- let: c = 10 - a - b ; t = (a*q + b*r + c*s)/100
- figure: tree: A {dec: a/10} [D {dec: q/10} ; ~D {dec: 1-q/10}] ; B {dec: b/10} [D {dec: r/10} ; ~D {dec: 1-r/10}] ; C {dec: c/10} [D {dec: s/10} ; ~D {dec: 1-s/10}]
- question: Les événements $A$, $B$ et $C$ forment une partition de l’univers. Calculez $P(D)$.
- expect: number
- answer: {dec: t}
- wrong: {dec: (q+r+s)/30}
- wrong: {dec: a*q/100}
- wrong: {dec: (a*q + b*r)/100}
- hint: Trois chemins mènent à $D$.
- solution: On additionne les trois chemins qui mènent à $D$ :
- solution: $P(D) = {dec: a/10} × {dec: q/10} + {dec: b/10} × {dec: r/10} + {dec: c/10} × {dec: s/10} = {dec: a*q/100} + {dec: b*r/100} + {dec: c*s/100} = {dec: t}$

## pb-tot-07

- level: defis
- draw: p = 2..8 ; q = 1..9 ; r = 1..9
- where: q ≠ r ; p ≠ 5 ; q ≠ 5 ; r ≠ 5 ; p ≠ q ; p ≠ r ; q + r ≠ 10 ; p + q ≠ 10
- let: t = (p*q + (10-p)*r)/100
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B ? ; ~B]
- question: On sait que $P(B) = {dec: t}$. Quelle probabilité faut-il écrire à la place du point d’interrogation ?
- expect: number
- answer: {dec: r/10}
- wrong: {dec: 1-r/10}
- wrong: {dec: (10-p)*r/100}
- wrong: {dec: 1-q/10}
- hint: Calculez d’abord $P(~A ∩ B)$.
- solution: $P(A ∩ B) = {dec: p/10} × {dec: q/10} = {dec: p*q/100}$
- solution: $P(~A ∩ B) = P(B) - P(A ∩ B) = {dec: t} - {dec: p*q/100} = {dec: (10-p)*r/100}$
- solution: $P_~A(B) = P(~A ∩ B)/P(~A) = {dec: (10-p)*r/100}/{dec: 1-p/10} = {dec: r/10}$

## pb-tot-08

- level: defis
- draw: p = 2..8 ; q = 5..9 ; r = 1..4
- where: p ≠ q ; p ≠ r ; q - r ≥ 2 ; p ≠ 5
- let: t = (p*q + (10-p)*r)/100 ; m = (q-r)/10
- figure: tree: A x [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: On sait que $P(B) = {dec: t}$. Calculez $x = P(A)$.
- expect: number
- answer: {dec: p/10}
- wrong: {dec: 1-p/10}
- wrong: {dec: r/10}
- wrong: {dec: q/10}
- hint: Écrivez $P(~A)$ en fonction de $x$, puis la formule des probabilités totales.
- solution: $P(~A) = 1 - x$, donc :
- solution: ${dec: q/10}x + {dec: r/10}(1 - x) = {dec: t}$
- solution: ${dec: m}x + {dec: r/10} = {dec: t}$
- solution: ${dec: m}x = {dec: t - r/10}$
- solution: $x = {dec: t - r/10}/{dec: m} = {dec: p/10}$
