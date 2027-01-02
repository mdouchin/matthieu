---
skill: gr-rep
sheet: gr-configuration
---

# Choisir un repère

## gr-rep-01

- level: bases
- draw: a = 2..9
- figure: plan: 4 4 | shape: 0,0 4,0 4,4 0,4 | line: 0,4 4,0 | line: 0,0 4,4 | label: 0,4 sw A | label: 4,4 se B | label: 4,0 ne C | label: 0,0 nw D | point: 2,2 n E
- question: $ABCD$ est un carré de côté ${2*a}$, et $E$ est son centre. On prend le repère orthonormé d’origine $A$, avec les axes sur $[AB]$ et $[AD]$. Quelles sont les coordonnées de $E$ ?
- expect: point
- answer: ({a} ; {a})
- wrong: ({2*a} ; {2*a})
- wrong: ({a} ; 0)
- wrong: (0 ; 0)
- hint: $E$ est le milieu de $[AC]$.
- solution: $A(0 ; 0)$ et $C({2*a} ; {2*a})$.
- solution: $E$ est le milieu de $[AC]$ : $E({a} ; {a})$.

## gr-rep-02

- level: bases
- draw: a = 2..6 ; b = 1..5 ; t = 0 | 1
- where: a ≠ b ; a ≠ 2*b ; b ≠ 2*a
- figure: plan: 6 4 | shape: 0,0 6,0 6,4 0,4 | label: 0,4 sw A | label: 6,4 se B | label: 6,0 ne C | label: 0,0 nw D | point: {if: t = 0 | 3,0 n | 6,2 e} I
- question: $ABCD$ est un rectangle avec $AB = {2*a}$ et $AD = {2*b}$. $I$ est le milieu de ${if: t = 0 | [CD] | [BC]}$. Dans le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$, quelles sont les coordonnées de $I$ ?
- expect: point
- answer: {if: t = 0 | ({a} ; {2*b}) | ({2*a} ; {b})}
- wrong: {if: t = 0 | ({2*b} ; {a}) | ({b} ; {2*a})}
- wrong: {if: t = 0 | ({a} ; 0) | (0 ; {b})}
- wrong: ({a} ; {b})
- hint: Écrivez d’abord les coordonnées des deux bouts du segment.
- solution: {if: t = 0 | $C({2*a} ; {2*b})$ et $D(0 ; {2*b})$ | $B({2*a} ; 0)$ et $C({2*a} ; {2*b})$}.
- solution: Le milieu est {if: t = 0 | $I({a} ; {2*b})$ | $I({2*a} ; {b})$}.

## gr-rep-03

- level: bases
- draw: a = 1..6 ; h = 1..9
- where: isSquare(a^2 + h^2) = 0
- figure: plan: 6 4 | shape: 0,4 6,4 3,0 | dash: 3,0 3,4 | right: 3,4 3,0 6,4 | label: 0,4 sw A | label: 6,4 se B | label: 3,0 n C | label: 3,4 s O
- question: $ABC$ est un triangle isocèle en $C$, avec $AB = {2*a}$ et une hauteur $OC = {h}$. On place l’origine en $O$, milieu de $[AB]$. Calculez la valeur exacte de $BC$.
- expect: number
- answer: {root: a^2 + h^2}
- wrong: {root: 4*a^2 + h^2}
- wrong: {a + h}
- wrong: {a^2 + h^2}
- hint: $B({a} ; 0)$ et $C(0 ; {h})$.
- solution: $B({a} ; 0)$ et $C(0 ; {h})$, donc $vec(BC)({-a} ; {h})$.
- solution: $BC^2 = ({-a})^2 + {h}^2 = {a^2 + h^2}$
- solution: $BC = {root: a^2 + h^2}$

## gr-rep-04

- level: methodes
- draw: a = 2..9 ; b = 2..9 ; t = 0 | 1
- where: a ≠ b
- figure: plan: 6 4 | shape: 0,0 6,0 6,4 0,4 | line: {if: t = 0 | 0,4 6,0 | 0,0 6,4} | label: 0,4 sw A | label: 6,4 se B | label: 6,0 ne C | label: 0,0 nw D
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. Dans le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$, donnez une équation de la droite ${if: t = 0 | (AC) | (BD)}$.
- expect: equation
- answer: {if: t = 0 | {b}x - {a}y = 0 | {b}x + {a}y - {a*b} = 0}
- wrong: {if: t = 0 | {a}x - {b}y = 0 | {a}x + {b}y - {a*b} = 0}
- wrong: {if: t = 0 | {b}x + {a}y = 0 | {b}x - {a}y - {a*b} = 0}
- wrong: {if: t = 0 | {a}x + {b}y = 0 | {b}x + {a}y = 0}
- hint: Écrivez les coordonnées des deux points, puis un vecteur normal.
- solution: {if: t = 0 | $A(0 ; 0)$ et $C({a} ; {b})$, donc $vec(AC)({a} ; {b})$ et $vec(n)({b} ; {-a})$ est normal. | $B({a} ; 0)$ et $D(0 ; {b})$, donc $vec(BD)({-a} ; {b})$ et $vec(n)({b} ; {a})$ est normal.}
- solution: {if: t = 0 | La droite passe par l’origine : ${b}x - {a}y = 0$. | Avec $B$ : ${b} × {a} + {a} × 0 + c = 0$, donc $c = {-a*b}$ et ${b}x + {a}y - {a*b} = 0$.}

## gr-rep-05

- level: methodes
- draw: a = 1..6 ; b = 1..6
- where: a ≠ b
- figure: plan: 6 4 | shape: 0,0 6,0 6,4 0,4 | line: 0,4 6,2 | line: 0,0 6,4 | label: 0,4 sw A | label: 6,4 se B | label: 6,0 ne C | label: 0,0 nw D | point: 6,2 e I | point: 4,2.667 n K
- question: $ABCD$ est un rectangle avec $AB = {3*a}$ et $AD = {6*b}$. $I$ est le milieu de $[BC]$. Les droites $(AI)$ et $(BD)$ se coupent en $K$. Dans le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$, quelles sont les coordonnées de $K$ ? La figure n’est pas à l’échelle.
- expect: point
- answer: ({2*a} ; {2*b})
- wrong: ({2*b} ; {2*a})
- wrong: ({3*a/2} ; {3*b})
- wrong: ({3*a} ; {3*b})
- hint: $(AI)$ passe par l’origine et par $I({3*a} ; {3*b})$.
- solution: $I({3*a} ; {3*b})$, donc $(AI)$ a pour équation $y = {b/a}x$.
- solution: $B({3*a} ; 0)$ et $D(0 ; {6*b})$, donc $(BD)$ a pour équation $y = {-2*b/a}x + {6*b}$.
- solution: ${b/a}x = {-2*b/a}x + {6*b}$, donc ${3*b/a}x = {6*b}$ et $x = {2*a}$.
- solution: $y = {b/a} × {2*a} = {2*b}$. Le point est $K({2*a} ; {2*b})$.

## gr-rep-06

- level: methodes
- draw: a = 2..9 ; b = 2..8 ; p = 1..8 ; t = 0 | 1
- where: p < a ; a ≠ b ; (1 - t)*(a*p - b^2) = 0 ; abs(a*p - b^2) ≥ t ; abs(a*p - b^2) < 12
- figure: plan: 6 4 | shape: 0,0 6,0 6,4 0,4 | line: 0,4 6,0 | line: 0,0 2,4 | label: 0,4 sw A | label: 6,4 se B | label: 6,0 ne C | label: 0,0 nw D | point: 2,4 s E
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. $E$ est le point de $[AB]$ tel que $AE = {p}$. Les droites $(DE)$ et $(AC)$ sont-elles perpendiculaires ? La figure n’est pas à l’échelle.
- expect: choice
- answer: {if: a*p = b^2 | oui, car $vec(DE) • vec(AC) = 0$ | non, car $vec(DE) • vec(AC) = {a*p - b^2}$}
- wrong: {if: a*p = b^2 | non, car $vec(DE) • vec(AC) = {a*p + b^2}$ | oui, car $vec(DE) • vec(AC) = 0$}
- wrong: {if: a*p = b^2 | non, car $vec(DE) • vec(AC) = {a*p}$ | non, car $vec(DE) • vec(AC) = {a*p + b^2}$}
- hint: Prenez le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$.
- solution: Dans le repère d’origine $A$ : $D(0 ; {b})$, $E({p} ; 0)$ et $C({a} ; {b})$.
- solution: $vec(DE)({p} ; {-b})$ et $vec(AC)({a} ; {b})$.
- solution: ${p} × {a} + ({-b}) × {b} = {a*p - b^2}$
- solution: {if: a*p = b^2 | Le produit scalaire est nul : elles sont perpendiculaires. | Le produit scalaire n’est pas nul : elles ne sont pas perpendiculaires.}

## gr-rep-07

- level: defis
- draw: m = 1..3 ; n = 1..3
- where: m ≠ n ; gcd(m;n) = 1
- let: k = m^2 + n^2
- figure: plan: 6 3 | shape: 0,0 6,0 6,3 0,3 | line: 0,3 6,0 | dash: 6,3 4.8,0.6 | right: 4.8,0.6 0,3 6,3 | label: 0,3 sw A | label: 6,3 se B | label: 6,0 ne C | label: 0,0 nw D | point: 4.8,0.6 n H
- question: $ABCD$ est un rectangle avec $AB = {m*k}$ et $AD = {n*k}$. $H$ est le projeté de $B$ sur $(AC)$. Dans le repère d’origine $A$, avec les axes sur $[AB]$ et $[AD]$, quelles sont les coordonnées de $H$ ? La figure n’est pas à l’échelle.
- expect: point
- answer: ({m^3} ; {m^2*n})
- wrong: ({m^2*n} ; {m^3})
- wrong: ({m*k/2} ; {n*k/2})
- wrong: ({m} ; {n})
- hint: Écrivez les équations de $(AC)$ et de la perpendiculaire passant par $B$.
- solution: $vec(AC)$ est colinéaire à $({m} ; {n})$ : $(AC)$ a pour équation ${n}x - {m}y = 0$.
- solution: La perpendiculaire passant par $B({m*k} ; 0)$ a pour équation ${m}x + {n}y - {m^2*k} = 0$.
- solution: $y = {n/m}x$, donc ${m}x + {n^2/m}x = {m^2*k}$, soit ${k/m}x = {m^2*k}$ et $x = {m^3}$.
- solution: $y = {n/m} × {m^3} = {m^2*n}$. Le point est $H({m^3} ; {m^2*n})$.

## gr-rep-08

- level: defis
- draw: a = 2..12 ; b = 2..8
- where: b < a ; round(4*b^2/a) = 4*b^2/a
- figure: plan: 6 4 | shape: 0,0 6,0 6,4 0,4 | line: 0,4 6,0 | line: 0,0 2.667,4 | label: 0,4 sw A | label: 6,4 se B | label: 6,0 ne C | label: 0,0 nw D | point: 2.667,4 s M
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. $M$ est un point de $[AB]$, et on note $x = AM$. Pour quelle valeur de $x$ les droites $(DM)$ et $(AC)$ sont-elles perpendiculaires ?
- expect: number
- answer: {b^2/a}
- wrong: {a/2}
- wrong: {a^2/b}
- wrong: {b}
- hint: Dans le repère d’origine $A$, $M(x ; 0)$. Écrivez que le produit scalaire est nul.
- solution: Dans le repère d’origine $A$ : $D(0 ; {b})$, $M(x ; 0)$ et $C({a} ; {b})$.
- solution: $vec(DM)(x ; {-b})$ et $vec(AC)({a} ; {b})$.
- solution: ${a}x - {b} × {b} = 0$
- solution: $x = {b^2/a}$

## gr-rep-09

- level: defis
- draw: m = 1..2 ; n = 2..3 ; k = 1..2
- where: m < n ; k*n^2 < 10
- let: r = k*m^2 ; s = k*n^2 ; a = k*m*n
- figure: plan: 4 5 | shape: 0,0 4,0 4,5 0,5 | line: 0,5 4,4 0,0 | label: 0,5 sw A | label: 4,5 se B | label: 4,0 ne C | label: 0,0 nw D | point: 4,4 e M
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {r + s}$. $M$ est un point de $[BC]$, et on note $x = BM$. Pour quelles valeurs de $x$ l’angle $angle(AMD)$ est-il droit ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {a}
- wrong: {(r + s)/2}
- hint: Dans le repère d’origine $A$, $M({a} ; x)$ et $D(0 ; {r + s})$.
- solution: Dans le repère d’origine $A$ : $M({a} ; x)$ et $D(0 ; {r + s})$.
- solution: $vec(MA)({-a} ; -x)$ et $vec(MD)({-a} ; {r + s} - x)$.
- solution: $vec(MA) • vec(MD) = {a^2} - x({r + s} - x) = x^2 - {r + s}x + {a^2}$
- solution: $Δ = ({r + s})^2 - 4 × {a^2} = {(r - s)^2}$
- solution: L’angle est droit pour $x = {r}$ ou $x = {s}$.
