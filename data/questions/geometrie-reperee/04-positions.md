---
skill: gr-pos
sheet: gr-positions
---

# Parallèles, perpendiculaires

## gr-pos-01

- level: bases
- draw: a = -5..5 ; b = -5..5 ; k = -3 | -2 | 2 | 3 ; t = 0 | 1 | 2 ; c = 1..9 ; d = 1..9
- where: a ≠ 0 ; b ≠ 0 ; abs(a) ≠ abs(b) ; abs(k*c) ≠ d
- let: p = a*k*(1 - t)*(2 - t)/2 - b*k*t*(2 - t) + a*k*t*(t - 1)/2 ; q = b*k*(1 - t)*(2 - t)/2 + a*k*t*(2 - t) - b*k*t*(t - 1)/2
- question: Les droites $d$ et $d'$ ont pour équations ${a}x + {b}y + {c} = 0$ et ${p}x + {q}y + {d} = 0$. Que peut-on dire d’elles ?
- expect: choice
- answer: {if: t = 0 | elles sont parallèles | {if: t = 1 | elles sont perpendiculaires | elles se coupent, sans être perpendiculaires}}
- wrong: {if: t = 0 | elles sont perpendiculaires | elles sont parallèles}
- wrong: {if: t = 2 | elles sont perpendiculaires | elles se coupent, sans être perpendiculaires}
- hint: Comparez les vecteurs normaux $({a} ; {b})$ et $({p} ; {q})$.
- solution: Les vecteurs normaux sont $vec(n)({a} ; {b})$ et $vec(n')({p} ; {q})$.
- solution: Sont-ils colinéaires ? ${a} × ({q}) - ({b}) × ({p}) = {a*q - b*p}$
- solution: Sont-ils orthogonaux ? ${a} × ({p}) + ({b}) × ({q}) = {a*p + b*q}$
- solution: {if: t = 0 | Ils sont colinéaires : les droites sont parallèles. | {if: t = 1 | Ils sont orthogonaux : les droites sont perpendiculaires. | Ni l’un ni l’autre : les droites se coupent, sans angle droit.}}

## gr-pos-02

- level: bases
- draw: a = 2..7 ; b = -7..7 ; p = -4..4 ; q = -4..4 ; c = 1..9
- where: b ≠ 0 ; abs(b) ≠ a ; p ≠ 0 ; q ≠ 0 ; a*p + b*q ≠ 0 ; a*p + b*q + c ≠ 0
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Donnez une équation de la parallèle à $d$ passant par $A({p} ; {q})$.
- expect: equation
- answer: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {a}x + {b}y + {a*p + b*q} = 0
- wrong: {-b}x + {a}y + {b*p - a*q} = 0
- wrong: {a}x + {b}y + {c} = 0
- hint: Une parallèle a le même vecteur normal : seul $c$ change.
- solution: Même vecteur normal : ${a}x + {b}y + c = 0$.
- solution: Avec $A$ : ${a} × ({p}) + ({b}) × ({q}) + c = 0$, donc $c = {-a*p - b*q}$.
- solution: ${a}x + {b}y + {-a*p - b*q} = 0$

## gr-pos-03

- level: bases
- draw: m = 2..6 ; s = -1 | 1 ; p = -6..6 ; q = 1..6
- where: p ≠ 0
- question: Quelle droite est perpendiculaire à celle d’équation $y = {s*m}x + {p}$ ?
- expect: choice
- answer: $y = {-s/m}x + {q}$
- wrong: $y = {s/m}x + {q}$
- wrong: $y = {-s*m}x + {q}$
- wrong: $y = {s*m}x + {q}$
- hint: Le produit des deux pentes doit valoir $-1$.
- solution: Deux droites sont perpendiculaires quand le produit de leurs pentes vaut $-1$.
- solution: ${s*m} × ({-s/m}) = -1$

## gr-pos-04

- level: methodes
- draw: a = 1..6 ; b = -6..6 ; p = -4..4 ; q = -4..4 ; c = 1..9
- where: b ≠ 0 ; abs(b) ≠ a ; p ≠ 0 ; q ≠ 0 ; b*p - a*q ≠ 0
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Donnez une équation de la perpendiculaire à $d$ passant par $A({p} ; {q})$.
- expect: equation
- answer: {-b}x + {a}y + {b*p - a*q} = 0
- wrong: {a}x + {b}y + {-a*p - b*q} = 0
- wrong: {b}x + {a}y + {-b*p - a*q} = 0
- wrong: {-b}x + {a}y + {a*q - b*p} = 0
- hint: Le vecteur normal de $d$ dirige la perpendiculaire.
- solution: $({a} ; {b})$ est normal à $d$ : il dirige la perpendiculaire.
- solution: $({-b} ; {a})$ est donc normal à la perpendiculaire : ${-b}x + {a}y + c = 0$.
- solution: Avec $A$ : ${-b} × ({p}) + {a} × ({q}) + c = 0$, donc $c = {b*p - a*q}$.
- solution: ${-b}x + {a}y + {b*p - a*q} = 0$

## gr-pos-05

- level: methodes
- draw: a = 1..6 ; b = 1..6 ; k = -3..3 ; c = 1..9 ; d = 1..9
- where: k ≠ 0 ; abs(k) ≠ 1 ; a ≠ b
- question: Les droites d’équations ${a}x + {b}y + {c} = 0$ et ${b*k}x + my + {d} = 0$ sont perpendiculaires. Que vaut $m$ ?
- expect: number
- answer: {-a*k}
- wrong: {a*k}
- wrong: {-a}
- wrong: {b^2*k/a}
- hint: Le produit scalaire des vecteurs normaux est nul.
- solution: ${a} × ({b*k}) + {b} × m = 0$
- solution: ${b}m = {-a*b*k}$
- solution: $m = {-a*k}$

## gr-pos-06

- level: methodes
- draw: a = 1..6 ; b = 1..6 ; k = -4..4 ; c = 1..9 ; d = 1..9
- where: k ≠ 0 ; abs(k) ≠ 1 ; a ≠ b ; abs(k)*c ≠ d
- question: Les droites d’équations ${a}x + {b}y + {c} = 0$ et ${a*k}x + my + {d} = 0$ sont parallèles. Que vaut $m$ ?
- expect: number
- answer: {b*k}
- wrong: {-b*k}
- wrong: {b}
- wrong: {-a^2*k/b}
- hint: Les vecteurs normaux sont colinéaires.
- solution: $({a} ; {b})$ et $({a*k} ; m)$ sont colinéaires : ${a} × m - {b} × ({a*k}) = 0$.
- solution: ${a}m = {a*b*k}$
- solution: $m = {b*k}$

## gr-pos-07

- level: defis
- draw: k = 2..6 ; c = 1..9 ; d = 1..9 ; p = 1..4
- where: c ≠ d
- question: Pour quelles valeurs de $m$ les droites d’équations $mx + {p}y + {c} = 0$ et $mx - {k^2/p}y + {d} = 0$ sont-elles perpendiculaires ?
- expect: set
- answer: {-k} ; {k}
- wrong: {k}
- wrong: {k^2}
- wrong: ∅
- hint: Le produit scalaire des vecteurs normaux est une expression en $m^2$.
- solution: $m × m + {p} × ({-k^2/p}) = 0$
- solution: $m^2 = {k^2}$
- solution: $m = {-k}$ ou $m = {k}$

## gr-pos-08

- level: defis
- draw: r = -5..5 ; s = -5..5 ; c = 1..9 ; d = 1..9
- where: r < s ; r ≠ 0 ; s ≠ 0 ; r + s ≠ 0 ; c ≠ d
- question: Pour quelles valeurs de $m$ les droites d’équations $mx + y + {c} = 0$ et ${-r*s}x + (m - {r + s})y + {d} = 0$ sont-elles parallèles ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: 0 ; {r + s}
- wrong: {r + s}
- hint: Écrivez que $(m ; 1)$ et $({-r*s} ; m - {r + s})$ sont colinéaires.
- solution: $m(m - {r + s}) - 1 × ({-r*s}) = 0$
- solution: $m^2 - {r + s}m + {r*s} = 0$
- solution: $Δ = ({r + s})^2 - 4 × ({r*s}) = {(r - s)^2}$
- solution: $m = {r}$ ou $m = {s}$

## gr-pos-09

- level: defis
- draw: p = -3..3 ; q = -3..3 ; a = 1..4 ; b = 1..4 ; k = 1 | 2
- where: a ≠ b ; p ≠ 0 ; q ≠ 0
- question: On donne $A({p} ; {q})$, $B({p + a} ; {q + b})$ et $C({p + a - b*k} ; {q + b + a*k})$. $ABCD$ est un rectangle. Quelles sont les coordonnées de $D$ ?
- expect: point
- answer: ({p - b*k} ; {q + a*k})
- wrong: ({p + b*k} ; {q - a*k})
- wrong: ({p + 2*a - b*k} ; {q + 2*b + a*k})
- wrong: ({-b*k} ; {a*k})
- hint: Dans le rectangle $ABCD$, $vec(AD) = vec(BC)$.
- solution: $vec(BC)({-b*k} ; {a*k})$, et $vec(AD) = vec(BC)$.
- solution: $x_D = {p} + ({-b*k}) = {p - b*k}$
- solution: $y_D = {q} + {a*k} = {q + a*k}$
- solution: L’angle en $B$ est bien droit : $vec(AB) • vec(BC) = {a} × ({-b*k}) + {b} × {a*k} = 0$.
