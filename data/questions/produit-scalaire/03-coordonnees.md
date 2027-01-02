---
skill: ps-coo
sheet: ps-coordonnees
---

# Avec les coordonnées

## ps-coo-01

- level: bases
- draw: a = -6..6 ; b = -6..6 ; c = -6..6 ; d = -6..6
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; d ≠ 0 ; a*c + b*d ≠ 0
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$. Calculez $vec(u) • vec(v)$.
- expect: number
- answer: {a*c + b*d}
- wrong: {a*d + b*c}
- wrong: {a*c - b*d}
- wrong: {(a + b)*(c + d)}
- hint: On multiplie les abscisses, on multiplie les ordonnées, et on ajoute.
- solution: $xx' + yy' = {a} × ({c}) + ({b}) × ({d})$
- solution: ${a*c} + {b*d} = {a*c + b*d}$

## ps-coo-02

- level: bases
- draw: m = 2..5 ; n = 1..4 ; s = -1 | 1 ; t = -1 | 1
- where: n < m
- let: a = s*(m^2 - n^2) ; b = t*2*m*n ; c = m^2 + n^2
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$. Calculez $norm(vec(u))$.
- expect: number
- answer: {c}
- wrong: {c^2}
- wrong: {abs(a) + abs(b)}
- wrong: {a + b}
- hint: $norm(vec(u)) = √(x^2 + y^2)$.
- solution: $norm(vec(u)) = √(({a})^2 + ({b})^2) = √({a^2} + {b^2}) = √{c^2} = {c}$

## ps-coo-03

- level: bases
- draw: p = -4..5 ; q = -4..5 ; a = -5..5 ; b = -5..5
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b) ; p ≠ 0 ; q ≠ 0
- question: Dans un repère orthonormé, $A({p} ; {q})$ et $B({p + a} ; {q + b})$. Calculez $AB^2$.
- expect: number
- answer: {a^2 + b^2}
- wrong: {(2*p + a)^2 + (2*q + b)^2}
- wrong: {(a + b)^2}
- wrong: {abs(a) + abs(b)}
- hint: Calculez d’abord les coordonnées du vecteur $vec(AB)$.
- solution: $vec(AB)$ a pour coordonnées $({p + a} - ({p}) ; {q + b} - ({q}))$, soit $({a} ; {b})$.
- solution: $AB^2 = ({a})^2 + ({b})^2 = {a^2 + b^2}$

## ps-coo-04

- level: methodes
- draw: p = -3..3 ; q = -3..3 ; a = -5..5 ; b = -5..5 ; c = -5..5 ; d = -5..5
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; d ≠ 0 ; p ≠ 0 ; q ≠ 0 ; a*d ≠ b*c
- question: Dans un repère orthonormé, $A({p} ; {q})$, $B({p + a} ; {q + b})$ et $C({p + c} ; {q + d})$. Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {a*c + b*d}
- wrong: {(p + a)*(p + c) + (q + b)*(q + d)}
- wrong: {a*(c - a) + b*(d - b)}
- wrong: {a*c - b*d}
- hint: Calculez les coordonnées de $vec(AB)$ et de $vec(AC)$ : arrivée moins départ.
- solution: $vec(AB)({a} ; {b})$ et $vec(AC)({c} ; {d})$.
- solution: ${a} × ({c}) + ({b}) × ({d}) = {a*c + b*d}$

## ps-coo-05

- level: methodes
- draw: x = -6..6 ; a = -5..5 ; b = 2..6 ; c = -5..5
- where: x ≠ 0 ; a ≠ 0 ; c ≠ 0
- let: p = b*x + a*c
- question: Dans un repère orthonormé, $vec(u)(x ; {a})$ et $vec(v)({b} ; {c})$. Pour quelle valeur de $x$ a-t-on $vec(u) • vec(v) = {p}$ ?
- expect: number
- answer: {x}
- wrong: {-x}
- wrong: {p/b}
- wrong: {(p + a*c)/b}
- hint: Écrivez le produit scalaire en fonction de $x$.
- solution: ${b}x + ({a}) × ({c}) = {p}$
- solution: ${b}x + {a*c} = {p}$
- solution: ${b}x = {b*x}$
- solution: $x = {x}$

## ps-coo-06

- level: methodes
- draw: a = -6..6 ; b = -6..6 ; m = 2..4 ; n = -4..4
- where: a ≠ 0 ; b ≠ 0 ; n ≠ 0 ; abs(a) ≠ abs(b) ; m*a + n*b ≠ 0 ; m ≠ n
- question: $(vec(i) ; vec(j))$ est une base orthonormée. On sait que $vec(u) • vec(i) = {a}$ et que $vec(u) • vec(j) = {b}$. Calculez $vec(u) • ({m}vec(i) + {n}vec(j))$.
- expect: number
- answer: {m*a + n*b}
- wrong: {m*b + n*a}
- wrong: {m*a - n*b}
- wrong: {a + b + m + n}
- hint: $vec(u) • vec(i)$ et $vec(u) • vec(j)$ sont les coordonnées de $vec(u)$.
- solution: Les coordonnées de $vec(u)$ sont $vec(u) • vec(i) = {a}$ et $vec(u) • vec(j) = {b}$.
- solution: Le vecteur ${m}vec(i) + {n}vec(j)$ a pour coordonnées $({m} ; {n})$.
- solution: ${a} × {m} + ({b}) × ({n}) = {m*a + n*b}$

## ps-coo-07

- level: defis
- draw: m = 2..4 ; n = 1..3 ; t = -1 | 1
- where: n < m
- let: a = t*(m^2 - n^2) ; b = 2*m*n ; c = m^2 + n^2
- question: Dans un repère orthonormé, $vec(u)(x ; {a})$. Pour quelles valeurs de $x$ a-t-on $norm(vec(u)) = {c}$ ?
- expect: set
- answer: {-b} ; {b}
- wrong: {b}
- wrong: {-c} ; {c}
- wrong: {c - a}
- hint: Écrivez que $norm(vec(u))^2 = {c^2}$.
- solution: $x^2 + ({a})^2 = {c}^2$
- solution: $x^2 = {c^2} - {a^2} = {b^2}$
- solution: $x = {-b}$ ou $x = {b}$

## ps-coo-08

- level: defis
- draw: k = 2..7 ; a = 1..6 ; b = 1..6
- let: p = k^2 - a*b
- where: p ≠ 0
- question: Dans un repère orthonormé, $vec(u)(x ; {a})$ et $vec(v)(x ; {-b})$. Pour quelles valeurs de $x$ a-t-on $vec(u) • vec(v) = {p}$ ?
- expect: set
- answer: {-k} ; {k}
- wrong: {k}
- wrong: {k^2}
- wrong: ∅
- hint: Le produit des abscisses est $x^2$.
- solution: $x × x + {a} × ({-b}) = {p}$
- solution: $x^2 - {a*b} = {p}$
- solution: $x^2 = {k^2}$
- solution: $x = {-k}$ ou $x = {k}$

## ps-coo-09

- level: defis
- draw: m = 2..4 ; n = 1..3 ; a = -6..6 ; b = -6..6
- where: n < m ; a ≠ 0 ; b ≠ 0 ; a ≠ m^2 - n^2 ; b ≠ 2*m*n
- let: c = m^2 - n^2 - a ; d = 2*m*n - b
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$. Calculez $norm(vec(u) + vec(v))$.
- expect: number
- answer: {m^2 + n^2}
- wrong: {(m^2 + n^2)^2}
- wrong: {m^2 - n^2 + 2*m*n}
- wrong: √{a^2 + b^2} + √{c^2 + d^2}
- hint: Calculez d’abord les coordonnées de $vec(u) + vec(v)$.
- solution: $vec(u) + vec(v)$ a pour coordonnées $({a} + ({c}) ; {b} + ({d}))$, soit $({m^2 - n^2} ; {2*m*n})$.
- solution: $norm(vec(u) + vec(v)) = √({(m^2 - n^2)^2} + {(2*m*n)^2}) = √{(m^2 + n^2)^2} = {m^2 + n^2}$
