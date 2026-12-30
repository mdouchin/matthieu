---
skill: pb-ind
sheet: independance
---

# Indépendance

## pb-ind-01

- level: bases
- draw: a = 1..9 ; b = 1..9
- where: a ≠ b
- question: $A$ et $B$ sont indépendants, avec $P(A) = {dec: a/10}$ et $P(B) = {dec: b/10}$. Calculez $P(A ∩ B)$.
- expect: number
- answer: {dec: a*b/100}
- wrong: {dec: (a+b)/10}
- wrong: {dec: abs(a-b)/10}
- wrong: {dec: min(a;b)/10}
- solution: $A$ et $B$ sont indépendants : on multiplie leurs probabilités.
- solution: $P(A ∩ B) = P(A) × P(B) = {dec: a/10} × {dec: b/10} = {dec: a*b/100}$

## pb-ind-02

- level: bases
- draw: a = 2..8 ; b = 2..8 ; e = -3 | 0 | 0 | 3
- where: a*b + e > 0 ; a*b + e < 10*min(a;b) ; 10*a + 10*b - a*b - e ≤ 100
- let: c = a*b + e
- question: $P(A) = {dec: a/10}$, $P(B) = {dec: b/10}$ et $P(A ∩ B) = {dec: c/100}$. $A$ et $B$ sont-ils indépendants ?
- expect: choice
- answer: {if: e = 0 | oui | non}
- wrong: {if: e = 0 | non | oui}
- wrong: on ne peut pas savoir
- solution: On compare $P(A ∩ B)$ et le produit $P(A) × P(B)$ :
- solution: $P(A) × P(B) = {dec: a/10} × {dec: b/10} = {dec: a*b/100}$
- solution: Or $P(A ∩ B) = {dec: c/100}$. Les deux nombres sont {if: e = 0 | égaux : $A$ et $B$ sont indépendants | différents : $A$ et $B$ ne sont pas indépendants}.

## pb-ind-03

- level: bases
- question: $A$ et $B$ sont deux événements de probabilités non nulles. Quelle égalité veut dire que $A$ et $B$ sont indépendants ?
- expect: choice
- answer: $P_A(B) = P(B)$
- wrong: $P_A(B) = P_B(A)$
- wrong: $P(A ∩ B) = 0$
- wrong: $P(A) = P(B)$
- solution: Savoir que $A$ est réalisé ne change pas la probabilité de $B$ : $P_A(B) = P(B)$.
- solution: $P(A ∩ B) = 0$ veut dire autre chose : $A$ et $B$ ne peuvent pas se réaliser ensemble.

## pb-ind-04

- level: methodes
- draw: a = 1..9 ; b = 1..9
- where: a ≠ b
- let: u = 10*a + 10*b - a*b
- question: $A$ et $B$ sont indépendants, avec $P(A) = {dec: a/10}$ et $P(B) = {dec: b/10}$. Calculez $P(A ∪ B)$.
- expect: number
- answer: {dec: u/100}
- wrong: {dec: (a+b)/10}
- wrong: {dec: a*b/100}
- wrong: {dec: 1-u/100}
- hint: Calculez d’abord $P(A ∩ B)$.
- solution: $P(A ∩ B) = {dec: a/10} × {dec: b/10} = {dec: a*b/100}$
- solution: $P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = {dec: a/10} + {dec: b/10} - {dec: a*b/100} = {dec: u/100}$

## pb-ind-05

- level: methodes
- draw: p = 2..8 ; q = 2..8 ; e = -2 | 0 | 0 | 2
- where: q + e > 0 ; q + e < 10 ; p ≠ 5
- let: r = q + e
- figure: tree: A {dec: p/10} [B {dec: q/10} ; ~B {dec: 1-q/10}] ; ~A {dec: 1-p/10} [B {dec: r/10} ; ~B {dec: 1-r/10}]
- question: $A$ et $B$ sont-ils indépendants ?
- expect: choice
- answer: {if: e = 0 | oui | non}
- wrong: {if: e = 0 | non | oui}
- wrong: on ne peut pas savoir
- hint: Comparez $P_A(B)$ et $P_~A(B)$.
- solution: On lit $P_A(B) = {dec: q/10}$ et $P_~A(B) = {dec: r/10}$.
- solution: {if: e = 0 | La probabilité de $B$ est la même, que $A$ soit réalisé ou non | La probabilité de $B$ change selon que $A$ est réalisé ou non}.
- solution: $A$ et $B$ {if: e = 0 | sont | ne sont pas} indépendants.

## pb-ind-06

- level: methodes
- draw: f = 3..7 ; d = 2..8 ; e = -4 | 0 | 0 | 4
- where: a > 0 ; b > 0 ; c > 0 ; g > 0 ; f ≠ d
- let: a = f*d + e ; b = 10*f - a ; c = 10*d - a ; g = 100 - a - b - c
- figure: grid: ; $B$ ; $~B$ ; Total | $A$ ; {a} ; {b} ; {10*f} | $~A$ ; {c} ; {g} ; {100 - 10*f} | Total ; {10*d} ; {100 - 10*d} ; 100
- question: On choisit une personne au hasard parmi ces 100. $A$ et $B$ sont-ils indépendants ?
- expect: choice
- answer: {if: e = 0 | oui | non}
- wrong: {if: e = 0 | non | oui}
- wrong: on ne peut pas savoir
- hint: Comparez $P(A ∩ B)$ et $P(A) × P(B)$.
- solution: $P(A) × P(B) = {dec: f/10} × {dec: d/10} = {dec: f*d/100}$
- solution: $P(A ∩ B) = {a}/100 = {dec: a/100}$
- solution: Les deux nombres sont {if: e = 0 | égaux : $A$ et $B$ sont indépendants | différents : $A$ et $B$ ne sont pas indépendants}.

## pb-ind-07

- level: defis
- draw: p = 2..8 ; x = 1..9
- where: p ≠ x ; p + x ≠ 10
- let: u = 10*p + 10*x - p*x
- question: $A$ et $B$ sont indépendants, avec $P(A) = {dec: p/10}$ et $P(A ∪ B) = {dec: u/100}$. Calculez $P(B)$.
- expect: number
- answer: {dec: x/10}
- wrong: {dec: u/100 - p/10}
- wrong: {dec: 1-u/100}
- wrong: {dec: 1-x/10}
- hint: Notez $x = P(B)$, puis écrivez une équation.
- solution: On note $x = P(B)$. Comme $A$ et $B$ sont indépendants, $P(A ∩ B) = {dec: p/10}x$.
- solution: ${dec: p/10} + x - {dec: p/10}x = {dec: u/100}$
- solution: ${dec: 1-p/10}x = {dec: u/100 - p/10}$
- solution: $x = {dec: u/100 - p/10}/{dec: 1-p/10} = {dec: x/10}$

## pb-ind-08

- level: methodes
- draw: a = 1..9 ; b = 1..9
- where: a ≠ b ; a + b ≠ 10
- question: $A$ et $B$ sont indépendants, avec $P(A) = {dec: a/10}$ et $P(B) = {dec: b/10}$. Calculez $P(~A ∩ ~B)$.
- expect: number
- answer: {dec: (10-a)*(10-b)/100}
- wrong: {dec: 1-a*b/100}
- wrong: {dec: a*b/100}
- wrong: {dec: abs(10-a-b)/10}
- hint: Si $A$ et $B$ sont indépendants, leurs contraires le sont aussi.
- solution: Les événements contraires $~A$ et $~B$ sont aussi indépendants :
- solution: $P(~A ∩ ~B) = P(~A) × P(~B) = {dec: 1-a/10} × {dec: 1-b/10} = {dec: (10-a)*(10-b)/100}$
