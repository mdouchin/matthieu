---
skill: gr-equ
sheet: gr-equation
---

# Trouver une équation

## gr-equ-01

- level: bases
- draw: a = -6..6 ; b = -6..6 ; p = -5..5 ; q = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; a*p + b*q ≠ 0 ; abs(a) ≠ abs(b)
- question: La droite $d$ passe par $A({p} ; {q})$ et a pour vecteur normal $vec(n)({a} ; {b})$. Donnez une équation cartésienne de $d$.
- expect: equation
- answer: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {a}x + {b}y + {a*p + b*q} = 0
- wrong: {-b}x + {a}y + {b*p - a*q} = 0
- wrong: {a}x + {b}y = 0
- hint: Le vecteur normal donne $a$ et $b$. Le point donne $c$.
- solution: $vec(n)({a} ; {b})$ est normal : l’équation s’écrit ${a}x + {b}y + c = 0$.
- solution: $A$ est sur $d$ : ${a} × ({p}) + ({b}) × ({q}) + c = 0$, donc $c = {-a*p - b*q}$.
- solution: ${a}x + {b}y + {-a*p - b*q} = 0$

## gr-equ-02

- level: bases
- draw: a = 1..7 ; b = -7..7
- where: b ≠ 0 ; abs(b) ≠ a
- question: La droite $d$ passe par l’origine et a pour vecteur normal $vec(n)({a} ; {b})$. Donnez une équation cartésienne de $d$.
- expect: equation
- answer: {a}x + {b}y = 0
- wrong: {-b}x + {a}y = 0
- wrong: {a}x + {b}y + 1 = 0
- wrong: {b}x + {a}y = 0
- hint: L’origine a pour coordonnées $(0 ; 0)$.
- solution: $vec(n)({a} ; {b})$ est normal : l’équation s’écrit ${a}x + {b}y + c = 0$.
- solution: L’origine $(0 ; 0)$ est sur $d$, donc $c = 0$.
- solution: ${a}x + {b}y = 0$

## gr-equ-03

- level: bases
- draw: p = -7..7 ; q = -7..7 ; t = 0 | 1
- where: p ≠ 0 ; q ≠ 0 ; p ≠ q
- question: La droite $d$ passe par $A({p} ; {q})$ et a pour vecteur normal $vec(n){if: t = 0 | (1 ; 0) | (0 ; 1)}$. Quelle est son équation ?
- expect: choice
- answer: {if: t = 0 | $x = {p}$ | $y = {q}$}
- wrong: {if: t = 0 | $y = {q}$ | $x = {p}$}
- wrong: {if: t = 0 | $x = {q}$ | $y = {p}$}
- wrong: $x + y = {p + q}$
- hint: La droite est perpendiculaire à $vec(n)$.
- solution: L’équation s’écrit {if: t = 0 | $x + c = 0$ | $y + c = 0$}.
- solution: Avec $A$, on trouve {if: t = 0 | $c = {-p}$ : la droite verticale $x = {p}$ | $c = {-q}$ : la droite horizontale $y = {q}$}.

## gr-equ-04

- level: methodes
- draw: u = -5..5 ; v = -5..5 ; p = -4..4 ; q = -4..4
- where: u ≠ 0 ; v ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(u) ≠ abs(v) ; v*p - u*q ≠ 0
- question: La droite $d$ passe par $A({p} ; {q})$ et est dirigée par $vec(u)({u} ; {v})$. Donnez une équation cartésienne de $d$.
- expect: equation
- answer: {-v}x + {u}y + {v*p - u*q} = 0
- wrong: {u}x + {v}y + {-u*p - v*q} = 0
- wrong: {v}x + {u}y + {-v*p - u*q} = 0
- wrong: {-v}x + {u}y + {u*q - v*p} = 0
- hint: Trouvez d’abord un vecteur normal.
- solution: $vec(n)({-v} ; {u})$ est orthogonal à $vec(u)$ : il est normal à $d$.
- solution: L’équation s’écrit ${-v}x + {u}y + c = 0$.
- solution: $A$ est sur $d$ : ${-v} × ({p}) + ({u}) × ({q}) + c = 0$, donc $c = {v*p - u*q}$.
- solution: ${-v}x + {u}y + {v*p - u*q} = 0$

## gr-equ-05

- level: methodes
- draw: p = -4..4 ; q = -4..4 ; a = -5..5 ; b = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(a) ≠ abs(b) ; b*p - a*q ≠ 0
- question: Donnez une équation cartésienne de la droite $(AB)$, avec $A({p} ; {q})$ et $B({p + a} ; {q + b})$.
- expect: equation
- answer: {-b}x + {a}y + {b*p - a*q} = 0
- wrong: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {b}x + {a}y + {-b*p - a*q} = 0
- wrong: {-b}x + {a}y + {a*q - b*p} = 0
- hint: $vec(AB)$ dirige la droite. Trouvez un vecteur normal.
- solution: $vec(AB)({a} ; {b})$ dirige la droite, donc $vec(n)({-b} ; {a})$ lui est normal.
- solution: L’équation s’écrit ${-b}x + {a}y + c = 0$.
- solution: $A$ est sur la droite : ${-b} × ({p}) + ({a}) × ({q}) + c = 0$, donc $c = {b*p - a*q}$.
- solution: ${-b}x + {a}y + {b*p - a*q} = 0$

## gr-equ-06

- level: methodes
- draw: p = -4..4 ; q = -4..4 ; a = -5..5 ; b = -5..5 ; g = -4..4 ; h = -4..4
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; g ≠ 0 ; h ≠ 0 ; abs(a) ≠ abs(b) ; b*(p - g) - a*(q - h) ≠ 0 ; a*g + b*h ≠ 0
- question: On donne $A({g} ; {h})$, $B({p} ; {q})$ et $C({p + a} ; {q + b})$. Donnez une équation de la hauteur issue de $A$ dans le triangle $ABC$.
- expect: equation
- answer: {a}x + {b}y + {-a*g - b*h} = 0
- wrong: {-b}x + {a}y + {b*g - a*h} = 0
- wrong: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {a}x + {b}y + {a*g + b*h} = 0
- hint: La hauteur est perpendiculaire à $(BC)$ : $vec(BC)$ lui est normal.
- solution: La hauteur passe par $A$ et est perpendiculaire à $(BC)$ : $vec(BC)({a} ; {b})$ est normal.
- solution: L’équation s’écrit ${a}x + {b}y + c = 0$.
- solution: $A$ est sur la hauteur : ${a} × ({g}) + ({b}) × ({h}) + c = 0$, donc $c = {-a*g - b*h}$.
- solution: ${a}x + {b}y + {-a*g - b*h} = 0$

## gr-equ-07

- level: defis
- draw: p = -4..4 ; q = -4..4 ; a = -4..4 ; b = -4..4
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(a) ≠ abs(b) ; a*(p + a) + b*(q + b) ≠ 0 ; a*p + b*q ≠ 0
- question: Donnez une équation de la médiatrice de $[AB]$, avec $A({p} ; {q})$ et $B({p + 2*a} ; {q + 2*b})$.
- expect: equation
- answer: {a}x + {b}y + {-a*(p + a) - b*(q + b)} = 0
- wrong: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {-b}x + {a}y + {b*(p + a) - a*(q + b)} = 0
- wrong: {a}x + {b}y + {a*(p + a) + b*(q + b)} = 0
- hint: Elle passe par le milieu de $[AB]$, et $vec(AB)$ lui est normal.
- solution: Le milieu de $[AB]$ est $I({p + a} ; {q + b})$.
- solution: $vec(AB)({2*a} ; {2*b})$ est normal à la médiatrice, donc $vec(n)({a} ; {b})$ aussi.
- solution: L’équation s’écrit ${a}x + {b}y + c = 0$, avec ${a} × ({p + a}) + ({b}) × ({q + b}) + c = 0$.
- solution: $c = {-a*(p + a) - b*(q + b)}$
- solution: ${a}x + {b}y + {-a*(p + a) - b*(q + b)} = 0$

## gr-equ-08

- level: defis
- draw: p = -3..3 ; q = -3..3 ; a = -4..4 ; b = -4..4 ; c = -4..4 ; d = -4..4
- where: a*d - b*c ≠ 0 ; a + c ≠ 0 ; b + d ≠ 0 ; abs(a + c) ≠ abs(b + d) ; p ≠ 0 ; q ≠ 0 ; round((a + c)/2) = (a + c)/2 ; round((b + d)/2) = (b + d)/2 ; a ≠ c ; b ≠ d ; (b + d)*p - (a + c)*q ≠ 0
- let: m = (a + c)/2 ; n = (b + d)/2
- question: On donne $A({p} ; {q})$, $B({p + a} ; {q + b})$ et $C({p + c} ; {q + d})$. Donnez une équation de la médiane issue de $A$ dans le triangle $ABC$.
- expect: equation
- answer: {-n}x + {m}y + {n*p - m*q} = 0
- wrong: {c - a}x + {d - b}y + {-(c - a)*p - (d - b)*q} = 0
- wrong: {m}x + {n}y + {-m*p - n*q} = 0
- wrong: {-n}x + {m}y + {m*q - n*p} = 0
- hint: La médiane passe par $A$ et par le milieu de $[BC]$.
- solution: Le milieu de $[BC]$ est $I({p + m} ; {q + n})$.
- solution: $vec(AI)({m} ; {n})$ dirige la médiane, donc $vec(n)({-n} ; {m})$ lui est normal.
- solution: $A$ est sur la médiane : ${-n} × ({p}) + ({m}) × ({q}) + c = 0$, donc $c = {n*p - m*q}$.
- solution: ${-n}x + {m}y + {n*p - m*q} = 0$

## gr-equ-09

- level: defis
- draw: a = 1..4 ; b = 1..4 ; k = 2..5 ; s = -1 | 1
- where: a ≠ b
- question: Le vecteur $vec(n)({a} ; {s*b})$ est normal à la droite $d$. Elle coupe l’axe des abscisses au point d’abscisse ${k*b}$. Quelle est l’ordonnée de son point sur l’axe vertical ?
- expect: number
- answer: {s*a*k}
- wrong: {-s*a*k}
- wrong: {a*b*k}
- wrong: {s*b*k}
- hint: Trouvez d’abord l’équation de $d$, avec le point $({k*b} ; 0)$.
- solution: L’équation s’écrit ${a}x + {s*b}y + c = 0$, et $({k*b} ; 0)$ est sur $d$.
- solution: ${a} × {k*b} + c = 0$, donc $c = {-a*b*k}$.
- solution: Sur l’axe vertical, $x = 0$ : ${s*b}y = {a*b*k}$.
- solution: $y = {s*a*k}$
