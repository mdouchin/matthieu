---
skill: ps-mab
sheet: ps-cercle
---

# Ensembles de points

## ps-mab-01

- level: bases
- draw: r = 1..6 ; d = 1..9
- where: r ≠ d
- question: $I$ est le milieu de $[AB]$, avec $AB = {2*r}$. Un point $M$ vérifie $MI = {d}$. Calculez $vec(MA) • vec(MB)$.
- expect: number
- answer: {d^2 - r^2}
- wrong: {d^2 - 4*r^2}
- wrong: {d^2 + r^2}
- wrong: {r^2 - d^2}
- hint: $vec(MA) • vec(MB) = MI^2 - AB^2/4$.
- solution: $vec(MA) • vec(MB) = MI^2 - AB^2/4$
- solution: ${d}^2 - {2*r}^2/4 = {d^2} - {r^2} = {d^2 - r^2}$

## ps-mab-02

- level: bases
- draw: r = 2..9
- question: $A$ et $B$ sont deux points tels que $AB = {2*r}$. Quel est l’ensemble des points $M$ tels que $vec(MA) • vec(MB) = 0$ ?
- expect: choice
- answer: le cercle de diamètre $[AB]$
- wrong: la médiatrice de $[AB]$
- wrong: le cercle de centre $A$ et de rayon {2*r}
- wrong: le milieu de $[AB]$, seulement
- hint: L’angle $angle(AMB)$ est droit.
- solution: Soit $I$ le milieu de $[AB]$ : $vec(MA) • vec(MB) = MI^2 - AB^2/4$.
- solution: Ce nombre est nul quand $MI = AB/2 = {r}$ : c’est le cercle de centre $I$ et de rayon {r}, donc de diamètre $[AB]$.

## ps-mab-03

- level: bases
- draw: m = 2..4 ; n = 1..3 ; k = 1..2
- where: n < m
- let: a = k*(m^2 - n^2) ; b = 2*k*m*n ; c = k*(m^2 + n^2)
- figure: plan: 10 6 | round: 5,3 3 | line: 2,3 8,3 | line: 2,3 6.5,0.4 8,3 | label: 2,3 w A | label: 8,3 e B | point: 6.5,0.4 ne M
- question: $M$ est un point du cercle de diamètre $[AB]$. On donne $MA = {b}$ et $MB = {a}$. Calculez $AB$.
- expect: number
- answer: {c}
- wrong: {a + b}
- wrong: {c^2}
- wrong: {c/2}
- hint: Que peut-on dire de l’angle $angle(AMB)$ ?
- solution: $M$ est sur le cercle de diamètre $[AB]$ : $vec(MA) • vec(MB) = 0$, donc le triangle $AMB$ est rectangle en $M$.
- solution: Théorème de Pythagore : $AB^2 = {b}^2 + {a}^2 = {c^2}$.
- solution: $AB = {c}$

## ps-mab-04

- level: methodes
- draw: r = 1..5 ; d = 1..8
- where: r ≠ d
- question: $I$ est le milieu de $[AB]$, avec $AB = {2*r}$. Les points $M$ tels que $vec(MA) • vec(MB) = {d^2 - r^2}$ forment un cercle de centre $I$. Quel est son rayon ?
- expect: number
- answer: {d}
- wrong: {d^2}
- wrong: {r}
- wrong: √{abs(d^2 - r^2)}
- hint: Écrivez $MI^2$ en fonction du produit scalaire.
- solution: $MI^2 - AB^2/4 = {d^2 - r^2}$
- solution: $MI^2 = {d^2 - r^2} + {r^2} = {d^2}$
- solution: $MI = {d}$ : c’est le rayon du cercle.

## ps-mab-05

- level: methodes
- draw: r = 2..5 ; t = 0 | 1 | 2 ; j = 1..4
- let: k = t*(t - 1)/2 - r^2 - j*(1 - t)*(2 - t)/2
- question: $I$ est le milieu de $[AB]$, avec $AB = {2*r}$. Quel est l’ensemble des points $M$ tels que $vec(MA) • vec(MB) = {k}$ ?
- expect: choice
- answer: {if: t = 0 | aucun point | {if: t = 1 | le point $I$ seulement | le cercle de centre $I$ et de rayon 1}}
- wrong: {if: t = 0 | le point $I$ seulement | aucun point}
- wrong: {if: t = 2 | le point $I$ seulement | le cercle de centre $I$ et de rayon 1}
- wrong: le cercle de diamètre $[AB]$
- hint: Calculez $MI^2$.
- solution: $MI^2 = {k} + AB^2/4 = {k} + {r^2} = {k + r^2}$
- solution: {if: t = 0 | Un carré n’est jamais négatif : aucun point ne convient. | {if: t = 1 | $MI = 0$ : seul le point $I$ convient. | $MI = 1$ : c’est le cercle de centre $I$ et de rayon 1.}}

## ps-mab-06

- level: methodes
- draw: p = -20..20
- question: On sait que $vec(MA) • vec(MB) = {p}$. Où est le point $M$ ?
- expect: choice
- answer: {if: p > 0 | à l’extérieur du cercle de diamètre $[AB]$ | {if: p = 0 | sur le cercle de diamètre $[AB]$ | à l’intérieur du cercle de diamètre $[AB]$}}
- wrong: {if: p > 0 | à l’intérieur du cercle de diamètre $[AB]$ | {if: p = 0 | à l’intérieur du cercle de diamètre $[AB]$ | à l’extérieur du cercle de diamètre $[AB]$}}
- wrong: {if: p = 0 | à l’extérieur du cercle de diamètre $[AB]$ | sur le cercle de diamètre $[AB]$}
- hint: $vec(MA) • vec(MB) = MI^2 - AB^2/4$ : comparez $MI$ avec le rayon.
- solution: $MI^2 - AB^2/4 = {p}$, donc $MI^2$ est {if: p > 0 | plus grand que | {if: p = 0 | égal à | plus petit que}} $AB^2/4$.
- solution: $MI$ est {if: p > 0 | plus grand que | {if: p = 0 | égal à | plus petit que}} le rayon $AB/2$ : $M$ est {if: p > 0 | à l’extérieur du cercle | {if: p = 0 | sur le cercle | à l’intérieur du cercle}}.

## ps-mab-07

- level: defis
- draw: r = 2..9
- question: $A$ et $B$ sont deux points tels que $AB = {2*r}$. Quand $M$ se déplace dans tout le plan, quelle est la plus petite valeur de $vec(MA) • vec(MB)$ ?
- expect: number
- answer: {-r^2}
- wrong: 0
- wrong: {-4*r^2}
- wrong: {-r}
- hint: $vec(MA) • vec(MB) = MI^2 - AB^2/4$. Quelle est la plus petite valeur de $MI^2$ ?
- solution: $vec(MA) • vec(MB) = MI^2 - {2*r}^2/4 = MI^2 - {r^2}$
- solution: $MI^2$ est minimal quand $M$ est en $I$ : il vaut alors 0.
- solution: La plus petite valeur est ${-r^2}$.

## ps-mab-08

- level: defis
- draw: r = -5..5 ; s = -5..5 ; a = 1..3
- where: r < s ; r ≠ 0 ; s ≠ 0 ; r + s ≠ 0 ; round(r*s/a) = r*s/a
- let: b = r + s ; c = r*s
- question: Dans un repère orthonormé, $A(0 ; {a})$, $B({b} ; {c/a})$ et $M(x ; 0)$. Pour quelles valeurs de $x$ le triangle $AMB$ est-il rectangle en $M$ ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: 0 ; {b}
- wrong: {c}
- hint: Calculez $vec(MA) • vec(MB)$ en fonction de $x$.
- solution: $vec(MA)(-x ; {a})$ et $vec(MB)({b} - x ; {c/a})$.
- solution: $-x({b} - x) + {a} × ({c/a}) = x^2 - {b}x + {c}$
- solution: $Δ = ({b})^2 - 4 × ({c}) = {(r - s)^2}$
- solution: $x = ({b} - {s - r})/2 = {r}$ ou $x = ({b} + {s - r})/2 = {s}$

## ps-mab-09

- level: defis
- draw: a = 2..8 ; h = 1..9
- where: a ≠ h
- question: $A$ et $B$ sont deux points tels que $AB = {a}$. Les points $M$ tels que $vec(AM) • vec(AB) = {a*h}$ forment une droite perpendiculaire à $(AB)$, qui la coupe en $H$. Calculez $AH$.
- expect: number
- answer: {h}
- wrong: {a*h}
- wrong: {a*h/2}
- wrong: {a + h}
- hint: $H$ est le projeté de $M$ sur $(AB)$.
- solution: $H$ est le projeté de $M$ sur $(AB)$, donc $vec(AM) • vec(AB) = AB × AH$.
- solution: ${a} × AH = {a*h}$
- solution: $AH = {h}$
