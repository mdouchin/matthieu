---
skill: ps-pro
sheet: ps-projection
---

# Avec un projeté

## ps-pro-01

- level: bases
- draw: a = 5..9 ; h = 2..4
- figure: plan: 9 5 | line: 0,5 9,5 | line: 0,5 4,0 | dash: 4,0 4,5 | right: 4,5 4,0 9,5 | label: 0,5 s A | label: 9,5 s B | label: 4,0 n C | label: 4,5 s H
- question: $H$ est le projeté de $C$ sur la droite $(AB)$. On donne $AB = {a}$ et $AH = {h}$. Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a*h}
- wrong: {-a*h}
- wrong: {a + h}
- wrong: {a*(a - h)}
- hint: $H$ et $B$ sont du même côté de $A$.
- solution: $H$ et $B$ sont du même côté de $A$ : le produit scalaire est positif.
- solution: $AB × AH = {a} × {h} = {a*h}$

## ps-pro-02

- level: bases
- draw: a = 3..9 ; h = 2..6
- where: a ≠ h
- figure: plan: 9 5 | line: 4,5 9,5 | line: 4,5 0,0 | dash: 0,0 0,5 4,5 | right: 0,5 0,0 9,5 | label: 4,5 s A | label: 9,5 s B | label: 0,0 n C | label: 0,5 s H
- question: $H$ est le projeté de $C$ sur la droite $(AB)$. On donne $AB = {a}$ et $AH = {h}$. Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {-a*h}
- wrong: {a*h}
- wrong: {a*(a + h)}
- wrong: 0
- hint: $H$ et $B$ sont de part et d’autre de $A$.
- solution: $H$ et $B$ sont de part et d’autre de $A$ : le produit scalaire est négatif.
- solution: $-AB × AH = -{a} × {h} = {-a*h}$

## ps-pro-03

- level: bases
- draw: a = 5..9 ; b = 2..4
- figure: plan: 8 4 | shape: 0,0 8,0 8,4 0,4 | line: 0,4 8,0 | label: 0,4 sw A | label: 8,4 se B | label: 8,0 ne C | label: 0,0 nw D | label: 4,4 s {a} | label: 0,2 w {b}
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a^2}
- wrong: {a*b}
- wrong: {b^2}
- wrong: {a^2 + b^2}
- hint: Quel est le projeté de $C$ sur la droite $(AB)$ ?
- solution: L’angle en $B$ est droit : le projeté de $C$ sur $(AB)$ est $B$.
- solution: $vec(AB) • vec(AC) = AB × AB = {a}^2 = {a^2}$

## ps-pro-04

- level: methodes
- draw: a = 5..9 ; b = 2..4 ; t = 0 | 1
- figure: plan: 8 4 | shape: 0,0 8,0 8,4 0,4 | line: 0,4 8,0 | label: 0,4 sw A | label: 8,4 se B | label: 8,0 ne C | label: 0,0 nw D | label: 4,4 s {a} | label: 0,2 w {b}
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. Calculez ${if: t = 0 | vec(CA) • vec(CB) | vec(AC) • vec(CB)}$.
- expect: number
- answer: {if: t = 0 | {b^2} | {-b^2}}
- wrong: {if: t = 0 | {-b^2} | {b^2}}
- wrong: {a^2}
- wrong: {a*b}
- hint: {if: t = 0 | Les vecteurs partent de $C$ : projetez $A$ sur la droite $(CB)$. | Les vecteurs ne partent pas du même point : $vec(AC) = -vec(CA)$.}
- solution: {if: t = 0 | L’angle en $B$ est droit : le projeté de $A$ sur $(CB)$ est $B$. | $vec(AC) • vec(CB) = -vec(CA) • vec(CB)$. L’angle en $B$ est droit : le projeté de $A$ sur $(CB)$ est $B$.}
- solution: ${if: t = 0 | vec(CA) • vec(CB) = CB × CB = {b}^2 = {b^2} | -CB × CB = -{b}^2 = {-b^2}}$

## ps-pro-05

- level: methodes
- draw: a = 2..9 ; h = 2..9
- where: a ≠ h
- question: $H$ est le projeté de $C$ sur la droite $(AB)$, du même côté de $A$ que $B$. On sait que $AB = {a}$ et que $vec(AB) • vec(AC) = {a*h}$. Calculez $AH$.
- expect: number
- answer: {h}
- wrong: {a*h - a}
- wrong: {a^2*h}
- wrong: {a*h/2}
- hint: $vec(AB) • vec(AC) = AB × AH$.
- solution: $AB × AH = {a*h}$
- solution: ${a} × AH = {a*h}$
- solution: $AH = {a*h}/{a} = {h}$

## ps-pro-06

- level: methodes
- draw: b = 2..6 ; c = 7..9
- figure: plan: 6 6 | shape: 0,6 6,6 3,0 | dash: 3,0 3,6 | label: 0,6 w B | label: 6,6 e C | label: 3,0 n A | label: 3,6 s I | label: 3/2,3 w {c}
- question: $ABC$ est un triangle isocèle en $A$, avec $AB = AC = {c}$ et $BC = {2*b}$. $I$ est le milieu de $[BC]$. Calculez $vec(BC) • vec(BA)$.
- expect: number
- answer: {2*b^2}
- wrong: {2*b*c}
- wrong: {4*b^2}
- wrong: {b*c}
- hint: Quel est le projeté de $A$ sur la droite $(BC)$ ?
- solution: Le triangle est isocèle en $A$ : le projeté de $A$ sur $(BC)$ est le milieu $I$.
- solution: $vec(BC) • vec(BA) = BC × BI = {2*b} × {b} = {2*b^2}$
- solution: La longueur {c} ne sert pas.

## ps-pro-07

- level: defis
- draw: a = 5..9 ; c = 2..4 ; h = 2..6
- where: h ≠ c
- figure: plan: 8 5 | shape: 0,0 3,0 8,5 0,5 | right: 0,5 0,0 8,5 | right: 0,0 0,5 3,0 | label: 0,5 sw A | label: 8,5 se B | label: 3,0 ne C | label: 0,0 nw D | label: 4,5 s {a} | label: 3/2,0 n {c} | label: 0,5/2 w {h}
- question: $ABCD$ est un trapèze rectangle en $A$ et en $D$. Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a*c}
- wrong: {a*h}
- wrong: {a^2}
- wrong: {a*c + h^2}
- hint: Projetez $C$ sur la droite $(AB)$ : à quelle distance de $A$ tombe-t-il ?
- solution: Soit $H$ le projeté de $C$ sur $(AB)$. Le quadrilatère $AHCD$ est un rectangle, donc $AH = DC = {c}$.
- solution: $vec(AB) • vec(AC) = AB × AH = {a} × {c} = {a*c}$

## ps-pro-08

- level: defis
- draw: a = 6..9 ; k = 1..5 ; m = 1..5
- where: k ≠ m ; k < a ; m < a
- question: Sur une droite $(AB)$ avec $AB = {a}$, le projeté de $C$ est $K$ et celui de $D$ est $L$. $K$ et $L$ sont sur le segment $[AB]$, avec $AK = {k}$ et $AL = {m}$. Calculez $vec(AB) • vec(CD)$.
- expect: number
- answer: {a*(m - k)}
- wrong: {a*(k - m)}
- wrong: {a*(m + k)}
- wrong: {a*m}
- hint: $vec(AB) • vec(CD) = vec(AB) • vec(KL)$. Dans quel sens va $vec(KL)$ ?
- solution: On projette $C$ et $D$ : $vec(AB) • vec(CD) = vec(AB) • vec(KL)$.
- solution: $KL = {abs(m - k)}$. Comme $AL$ est plus {if: m > k | grand | petit} que $AK$, le vecteur $vec(KL)$ est {if: m > k | de même sens que | de sens contraire à} $vec(AB)$.
- solution: ${if: m > k |  | -}{a} × {abs(m - k)} = {a*(m - k)}$

## ps-pro-09

- level: defis
- draw: a = 2..9 ; t = 0 | 1
- figure: plan: 4 4 | shape: 0,0 4,0 4,4 0,4 | line: 0,4 2,0 | label: 0,4 sw A | label: 4,4 se B | label: 4,0 ne C | label: 0,0 nw D | point: 2,0 n I
- question: $ABCD$ est un carré de côté {a}, et $I$ est le milieu de $[CD]$. Calculez ${if: t = 0 | vec(AB) • vec(AI) | vec(AD) • vec(AI)}$.
- expect: number
- answer: {if: t = 0 | {a^2/2} | {a^2}}
- wrong: {if: t = 0 | {a^2} | {a^2/2}}
- wrong: 0
- wrong: {a^2/4}
- hint: {if: t = 0 | Projetez $I$ sur la droite $(AB)$. | Projetez $I$ sur la droite $(AD)$.}
- solution: {if: t = 0 | Le projeté de $I$ sur $(AB)$ est le milieu de $[AB]$, à la distance ${a/2}$ de $A$. | L’angle en $D$ est droit : le projeté de $I$ sur $(AD)$ est $D$.}
- solution: ${if: t = 0 | {a} × {a/2} = {a^2/2} | {a} × {a} = {a^2}}$
