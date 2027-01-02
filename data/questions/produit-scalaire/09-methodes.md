---
skill: ps-met
sheet: ps-methodes
---

# Choisir sa méthode

## ps-met-01

- level: bases
- draw: t = 0 | 1 | 2 | 3 ; a = 3..6 ; b = 7..9
- question: {if: t = 0 | On connaît $AB = {a}$, $AC = {b}$ et $angle(BAC) = 60°$. | {if: t = 1 | On connaît les coordonnées des points $A$, $B$ et $C$ dans un repère orthonormé. | {if: t = 2 | On connaît $AB = {a}$, $AC = {b}$ et $BC = {b - 1}$. | Le triangle $ABC$ est rectangle en $B$, avec $AB = {a}$.}}} Quelle est la méthode la plus directe pour calculer $vec(AB) • vec(AC)$ ?
- expect: choice
- answer: {if: t = 0 | $AB × AC × cos(angle(BAC))$ | {if: t = 1 | $xx' + yy'$ | {if: t = 2 | $1/2(AB^2 + AC^2 - BC^2)$ | $AB × AB$, avec le projeté de $C$ sur $(AB)$}}}
- wrong: {if: t = 0 | $xx' + yy'$ | $AB × AC × cos(angle(BAC))$}
- wrong: {if: t = 2 | $xx' + yy'$ | $1/2(AB^2 + AC^2 - BC^2)$}
- wrong: {if: t = 3 | $xx' + yy'$ | $AB × AB$, avec le projeté de $C$ sur $(AB)$}
- hint: Regardez ce qui est donné : des longueurs, un angle, des coordonnées, un angle droit ?
- solution: {if: t = 0 | On connaît deux longueurs et l’angle entre elles : $AB × AC × cos(angle(BAC))$. | {if: t = 1 | Avec des coordonnées, on utilise $xx' + yy'$. | {if: t = 2 | On connaît les trois longueurs : $1/2(AB^2 + AC^2 - BC^2)$. | L’angle droit est en $B$ : le projeté de $C$ sur $(AB)$ est $B$, et $vec(AB) • vec(AC) = AB^2$.}}}

## ps-met-02

- level: bases
- draw: a = 3..9 ; b = 2..9
- where: a ≠ b
- figure: plan: 8 5 | shape: 0,5 8,5 8,0 | right: 8,5 0,5 8,0 | label: 0,5 w A | label: 8,5 e B | label: 8,0 e C | label: 4,5 s {a} | label: 8,5/2 e {b}
- question: Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a^2}
- wrong: {a*b}
- wrong: {b^2}
- wrong: {a^2 + b^2}
- hint: L’angle est droit en $B$ : quel est le projeté de $C$ sur $(AB)$ ?
- solution: L’angle est droit en $B$ : le projeté de $C$ sur $(AB)$ est $B$.
- solution: $vec(AB) • vec(AC) = AB × AB = {a}^2 = {a^2}$

## ps-met-03

- level: bases
- draw: a = 2..9 ; b = 2..9 ; c = 2..6 ; t = 0 | 1
- where: a ≠ b
- question: {if: t = 0 | Dans un triangle $ABC$, $AB = {2*a}$, $AC = {b}$ et $angle(BAC) = 60°$. | Dans un repère orthonormé, $vec(AB)({a} ; {-c})$ et $vec(AC)({b} ; {c})$.} Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {if: t = 0 | {a*b} | {a*b - c^2}}
- wrong: {if: t = 0 | {2*a*b} | {a*b + c^2}}
- wrong: {if: t = 0 | {-a*b} | {a*c - b*c}}
- wrong: {if: t = 0 | 0 | {a*b}}
- hint: {if: t = 0 | On connaît deux longueurs et l’angle. | On connaît les coordonnées.}
- solution: {if: t = 0 | On connaît deux longueurs et l’angle : | On connaît les coordonnées :}
- solution: ${if: t = 0 | {2*a} × {b} × 1/2 = {a*b} | {a} × {b} + ({-c}) × {c} = {a*b - c^2}}$

## ps-met-04

- level: methodes
- draw: a = 2..8 ; t = 0 | 1
- figure: plan: 4 4 | shape: 0,0 4,0 4,4 0,4 | line: 0,4 4,2 | line: {if: t = 0 | 0,4 | 4,4} 2,0 | label: 0,4 sw A | label: 4,4 se B | label: 4,0 ne C | label: 0,0 nw D | point: 4,2 e I | point: 2,0 n J
- question: $ABCD$ est un carré de côté {a}. $I$ est le milieu de $[BC]$, et $J$ celui de $[CD]$. Calculez ${if: t = 0 | vec(AI) • vec(AJ) | vec(AI) • vec(BJ)}$.
- expect: number
- answer: {if: t = 0 | {a^2} | 0}
- wrong: {if: t = 0 | 0 | {a^2}}
- wrong: {if: t = 0 | {a^2/2} | {-a^2/2}}
- wrong: {5*a^2/4}
- hint: Posez un repère d’origine $A$, avec les axes sur les côtés du carré.
- solution: Dans le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$ : $I({a} ; {a/2})$ et $J({a/2} ; {a})$.
- solution: $vec(AI)({a} ; {a/2})$ et ${if: t = 0 | vec(AJ)({a/2} ; {a}) | vec(BJ)({-a/2} ; {a})}$
- solution: ${if: t = 0 | {a} × {a/2} + {a/2} × {a} = {a^2} | {a} × ({-a/2}) + {a/2} × {a} = 0}$
- solution: {if: t = 0 | C’est l’aire du carré. | Les droites $(AI)$ et $(BJ)$ sont perpendiculaires.}

## ps-met-05

- level: methodes
- draw: a = 2..9 ; b = 2..9
- where: a ≠ b
- figure: plan: 8 5 | shape: 0,0 8,0 8,5 0,5 | line: 0,5 8,0 | line: 0,0 8,5 | label: 0,5 sw A | label: 8,5 se B | label: 8,0 ne C | label: 0,0 nw D
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. Calculez $vec(AC) • vec(BD)$.
- expect: number
- answer: {b^2 - a^2}
- wrong: {a^2 - b^2}
- wrong: 0
- wrong: {a^2 + b^2}
- hint: $vec(AC) = vec(AB) + vec(AD)$ et $vec(BD) = vec(AD) - vec(AB)$.
- solution: $vec(AC) = vec(AB) + vec(AD)$ et $vec(BD) = vec(AD) - vec(AB)$. Identité remarquable :
- solution: $(vec(AD) + vec(AB)) • (vec(AD) - vec(AB)) = AD^2 - AB^2$
- solution: ${b^2} - {a^2} = {b^2 - a^2}$

## ps-met-06

- level: methodes
- draw: a = 2..9 ; b = 2..9 ; t = 0 | 1
- where: a ≠ b
- figure: plan: 6 5 | shape: 0,5 6,5 0,0 | line: 0,5 3,2.5 | right: 0,5 6,5 0,0 | label: 0,5 sw A | label: 6,5 e B | label: 0,0 n C | point: 3,2.5 ne M
- question: $ABC$ est rectangle en $A$, avec $AB = {a}$ et $AC = {b}$. $M$ est le milieu de $[BC]$. Calculez ${if: t = 0 | vec(AM) • vec(AB) | vec(AM) • vec(BC)}$.
- expect: number
- answer: {if: t = 0 | {a^2/2} | {(b^2 - a^2)/2}}
- wrong: {if: t = 0 | {a^2} | {b^2 - a^2}}
- wrong: {if: t = 0 | {b^2/2} | {(a^2 - b^2)/2}}
- wrong: {if: t = 0 | {a*b/2} | 0}
- hint: $vec(AM) = 1/2(vec(AB) + vec(AC))${if: t = 0 |  | , et $vec(BC) = vec(AC) - vec(AB)$}.
- solution: $vec(AM) = 1/2(vec(AB) + vec(AC))${if: t = 0 |  | , et $vec(BC) = vec(AC) - vec(AB)$}. De plus, $vec(AB) • vec(AC) = 0$.
- solution: {if: t = 0 | $vec(AM) • vec(AB) = 1/2(AB^2 + vec(AC) • vec(AB)) = 1/2 × {a^2} = {a^2/2}$ | $vec(AM) • vec(BC) = 1/2(AC^2 - AB^2) = 1/2({b^2} - {a^2}) = {(b^2 - a^2)/2}$}

## ps-met-07

- level: defis
- draw: m = 2..4 ; n = 1..3 ; t = 0 | 1
- where: n < m ; gcd(m;n) = 1
- let: a = (1 - t)*(m^2 - n^2) + t*2*m*n ; b = t*(m^2 - n^2) + (1 - t)*2*m*n ; c = m^2 + n^2
- figure: plan: 8 5 | shape: 0,0 8,0 8,5 0,5 | line: 0,5 8,0 | dash: 8,5 5.753,1.404 | right: 5.753,1.404 0,5 8,5 | label: 0,5 sw A | label: 8,5 se B | label: 8,0 ne C | label: 0,0 nw D | label: 5.753,1.404 nw H
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $BC = {b}$, donc $AC = {c}$. $H$ est le projeté de $B$ sur la diagonale $(AC)$. Calculez $AH$. La figure n’est pas à l’échelle.
- expect: number
- answer: {a^2/c}
- wrong: {c/2}
- wrong: {b^2/c}
- wrong: {a*b/c}
- hint: Calculez $vec(AB) • vec(AC)$ de deux façons : en projetant $C$ sur $(AB)$, puis $B$ sur $(AC)$.
- solution: En projetant $C$ sur $(AB)$ : $vec(AB) • vec(AC) = AB^2 = {a^2}$.
- solution: En projetant $B$ sur $(AC)$ : $vec(AB) • vec(AC) = AC × AH = {c} × AH$.
- solution: Donc ${c} × AH = {a^2}$, et $AH = {a^2/c}$.

## ps-met-08

- level: defis
- draw: a = 4..9 ; b = 2..8 ; k = 1..5
- where: a*k/b ≤ b ; k < a ; a ≠ b ; k ≠ a*k/b
- figure: plan: 8 5 | shape: 0,0 8,0 8,5 0,5 | line: 0,0 2,5 | line: 0,5 8,2 | label: 0,5 sw A | label: 8,5 se B | label: 8,0 ne C | label: 0,0 nw D | point: 2,5 s E | point: 8,2 e F
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. $E$ est sur $[AB]$ avec $AE = {k}$, et $F$ est sur $[BC]$. Pour quelle longueur $BF$ les droites $(DE)$ et $(AF)$ sont-elles perpendiculaires ?
- expect: number
- answer: {a*k/b}
- wrong: {k}
- wrong: {b*k/a}
- wrong: {b/2}
- hint: Posez un repère d’origine $A$, et notez $y = BF$.
- solution: Dans le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$, on note $y = BF$ : $vec(DE)({k} ; {-b})$ et $vec(AF)({a} ; y)$.
- solution: Les droites sont perpendiculaires quand $vec(DE) • vec(AF) = 0$ :
- solution: ${k*a} - {b}y = 0$
- solution: $y = {a*k/b}$

## ps-met-09

- level: defis
- draw: a = 3..9 ; b = 3..9 ; c = 3..12
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b
- figure: plan: 9 5 | shape: 0,5 9,5 3,0 | line: 3,0 4.5,5 | label: 0,5 w B | label: 9,5 e C | label: 3,0 n A | point: 4.5,5 s M
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $BC = {c}$. $M$ est le milieu de $[BC]$. Calculez $AM^2$.
- expect: number
- answer: {(2*a^2 + 2*b^2 - c^2)/4}
- wrong: {(a^2 + b^2)/2}
- wrong: {(a^2 + b^2 - c^2)/2}
- wrong: {(2*a^2 + 2*b^2 - c^2)/2}
- hint: $vec(AM) = 1/2(vec(AB) + vec(AC))$. Développez son carré.
- solution: $vec(AM) = 1/2(vec(AB) + vec(AC))$, donc $AM^2 = 1/4(AB^2 + 2 vec(AB) • vec(AC) + AC^2)$.
- solution: Avec les trois côtés, $2 vec(AB) • vec(AC) = AB^2 + AC^2 - BC^2 = {a^2 + b^2 - c^2}$.
- solution: $AM^2 = ({a^2} + ({a^2 + b^2 - c^2}) + {b^2})/4 = {(2*a^2 + 2*b^2 - c^2)/4}$
