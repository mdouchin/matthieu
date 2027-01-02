---
id: ps-prb-4
level: methodes
skill: ps-prb
sheet: ps-methodes
draw: a = 2..6
figure: plan: 4 4 | shape: 0,0 4,0 4,4 0,4 | line: 0,0 2,4 | line: 0,4 4,2 | label: 0,4 sw A | label: 4,4 se B | label: 4,0 ne C | label: 0,0 nw D | point: 2,4 s I | point: 4,2 e J | point: 1.6,3.2 ne K
---

# Deux droites dans un carré

$ABCD$ est un carré de côté {2*a}. $I$ est le milieu de $[AB]$, et $J$ celui de $[BC]$. Les droites $(DI)$ et $(AJ)$ se coupent en $K$. On se place dans le repère orthonormé d’origine $A$, avec les axes sur $[AB]$ et $[AD]$.

## Question

- question: Quelles sont les coordonnées de $vec(DI)$ ?
- expect: choice
- answer: $({a} ; {-2*a})$
- wrong: $({a} ; {2*a})$
- wrong: $({-a} ; {2*a})$
- wrong: $({2*a} ; {-a})$
- hint: $D(0 ; {2*a})$ et $I({a} ; 0)$.
- solution: $D(0 ; {2*a})$ et $I({a} ; 0)$, donc $vec(DI)({a} ; {-2*a})$.

## Question

- sheet: ps-orthogonalite
- question: Calculez $vec(DI) • vec(AJ)$.
- expect: number
- answer: 0
- wrong: {4*a^2}
- wrong: {-4*a^2}
- wrong: {2*a^2}
- hint: $J({2*a} ; {a})$.
- solution: $vec(AJ)({2*a} ; {a})$.
- solution: ${a} × {2*a} + ({-2*a}) × {a} = 0$ : les droites $(DI)$ et $(AJ)$ sont perpendiculaires.

## Question

- sheet: ps-coordonnees
- question: Calculez la valeur exacte de $AJ$.
- expect: number
- answer: {a}√5
- wrong: {5*a^2}
- wrong: {3*a}
- wrong: {5*a}
- hint: $AJ = √(x^2 + y^2)$.
- solution: $AJ = √({2*a}^2 + {a}^2) = √{5*a^2} = {a}√5$

## Question

- sheet: ps-projection
- question: $K$ est le projeté de $I$ sur $(AJ)$. En calculant $vec(AI) • vec(AJ)$ de deux façons, trouvez la valeur exacte de $AK$.
- expect: number
- answer: {2*a}/√5
- wrong: {a}/√5
- wrong: {2*a^2}
- wrong: {a/2}√5
- hint: Avec les coordonnées, puis avec le projeté : $vec(AI) • vec(AJ) = AJ × AK$.
- solution: $vec(AI)({a} ; 0)$ et $vec(AJ)({2*a} ; {a})$ : $vec(AI) • vec(AJ) = {2*a^2}$.
- solution: $(DI)$ et $(AJ)$ sont perpendiculaires en $K$ : $K$ est le projeté de $I$ sur $(AJ)$, et $vec(AI) • vec(AJ) = AJ × AK$.
- solution: $AK = {2*a^2}/({a}√5) = {2*a}/√5$
