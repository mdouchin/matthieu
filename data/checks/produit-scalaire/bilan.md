---
level: bases
---

# Bilan de départ

## bi-ps-01

- about: Coordonnées d’un vecteur
- draw: p = -4..5 ; q = -4..5 ; a = -5..5 ; b = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(a) ≠ abs(b)
- question: Dans un repère, $A({p} ; {q})$ et $B({p + a} ; {q + b})$. Quelles sont les coordonnées du vecteur $vec(AB)$ ?
- expect: choice
- answer: $({a} ; {b})$
- wrong: $({-a} ; {-b})$
- wrong: $({2*p + a} ; {2*q + b})$
- wrong: $({b} ; {a})$
- solution: On calcule « arrivée moins départ » :
- solution: $({p + a} - ({p}) ; {q + b} - ({q})) = ({a} ; {b})$

## bi-ps-02

- about: Relation de Chasles
- draw: t = 0 | 1 | 2
- question: Simplifiez ${if: t = 0 | vec(AB) + vec(BC) | {if: t = 1 | vec(AC) - vec(AB) | vec(CA) + vec(AB)}}$.
- expect: choice
- answer: ${if: t = 0 | vec(AC) | {if: t = 1 | vec(BC) | vec(CB)}}$
- wrong: ${if: t = 0 | vec(CA) | {if: t = 1 | vec(CB) | vec(BC)}}$
- wrong: ${if: t = 0 | vec(BA) | {if: t = 1 | vec(BA) | vec(AC)}}$
- wrong: $vec(0)$
- solution: {if: t = 1 | $vec(AC) - vec(AB) = vec(AC) + vec(BA) = vec(BA) + vec(AC)$ | Le point d’arrivée du premier vecteur est le départ du second :}
- solution: Relation de Chasles : on obtient ${if: t = 0 | vec(AC) | {if: t = 1 | vec(BC) | vec(CB)}}$.

## bi-ps-03

- about: Théorème de Pythagore
- draw: a = 2..7 ; b = 2..7
- where: a ≠ b ; isSquare(a^2 + b^2) = 0
- question: Un triangle est rectangle en $A$, avec $AB = {a}$ et $AC = {b}$. Calculez la valeur exacte de $BC$.
- expect: number
- answer: √{a^2 + b^2}
- wrong: {a^2 + b^2}
- wrong: {a + b}
- wrong: √{a + b}
- solution: $BC^2 = AB^2 + AC^2 = {a^2} + {b^2} = {a^2 + b^2}$
- solution: $BC = √{a^2 + b^2}$

## bi-ps-04

- about: Cosinus dans un triangle rectangle
- draw: m = 2..4 ; n = 1..3
- where: n < m ; gcd(m;n) = 1 ; m + n ≠ 4
- question: Un triangle $ABC$ est rectangle en $B$, avec $AB = {2*m*n}$, $BC = {m^2 - n^2}$ et $AC = {m^2 + n^2}$. Calculez $cos(angle(BAC))$.
- expect: number
- answer: {2*m*n/(m^2 + n^2)}
- wrong: {(m^2 - n^2)/(m^2 + n^2)}
- wrong: {(m^2 - n^2)/(2*m*n)}
- wrong: {(m^2 + n^2)/(2*m*n)}
- solution: Cosinus : côté adjacent divisé par hypoténuse.
- solution: $cos(angle(BAC)) = AB/(AC) = {2*m*n}/{m^2 + n^2}$

## bi-ps-05

- about: Cosinus remarquables
- sheet: valeurs-remarquables
- draw: t = 0 | 1 | 2
- question: Que vaut $cos({if: t = 0 | 60 | {if: t = 1 | 45 | 30}}°)$ ?
- expect: number
- answer: {if: t = 0 | 1/2 | {if: t = 1 | √2/2 | √3/2}}
- wrong: {if: t = 0 | √3/2 | {if: t = 1 | 1/2 | 1/2}}
- wrong: {if: t = 2 | √2/2 | 1}
- wrong: 0
- solution: $cos(30°) = √3/2$, $cos(45°) = √2/2$ et $cos(60°) = 1/2$.

## bi-ps-06

- about: Identités remarquables
- sheet: identites
- draw: a = 2..9 ; t = -1 | 1
- question: Développez $(x {if: t > 0 | + | -} {a})^2$.
- expect: expanded
- answer: x^2 + {2*t*a}x + {a^2}
- wrong: x^2 + {a^2}
- wrong: x^2 + {t*a}x + {a^2}
- wrong: x^2 - {a^2}
- solution: $(a {if: t > 0 | + | -} b)^2 = a^2 {if: t > 0 | + | -} 2ab + b^2$, avec $a = x$ et $b = {a}$ :
- solution: $x^2 + {2*t*a}x + {a^2}$
