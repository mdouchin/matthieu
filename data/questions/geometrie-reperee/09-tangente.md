---
skill: gr-tan
sheet: gr-tangente
---

# Diamètre et tangente

## gr-tan-01

- level: bases
- draw: a = -5..5 ; b = -5..5 ; p = -5..5 ; q = -5..5
- where: p ≠ 0 ; q ≠ 0 ; a ≠ 0 ; b ≠ 0 ; a ≠ b
- question: On donne $A({a - p} ; {b - q})$ et $B({a + p} ; {b + q})$. Quel est le centre du cercle de diamètre $[AB]$ ?
- expect: point
- answer: ({a} ; {b})
- wrong: ({2*a} ; {2*b})
- wrong: ({p} ; {q})
- wrong: ({b} ; {a})
- hint: C’est le milieu de $[AB]$.
- solution: Le centre est le milieu de $[AB]$.
- solution: $x = ({a - p} + ({a + p}))/2 = {a}$
- solution: $y = ({b - q} + ({b + q}))/2 = {b}$. Le centre est $({a} ; {b})$.

## gr-tan-02

- level: bases
- draw: a = -4..4 ; b = -4..4 ; p = -5..5 ; q = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q) ; a*q - b*p ≠ 0 ; a + p ≠ 0 ; b + q ≠ 0
- question: Un cercle a pour centre $Ω({a} ; {b})$. Le point $A({a + p} ; {b + q})$ est sur ce cercle. Quel vecteur est normal à la tangente en $A$ ?
- expect: choice
- answer: $vec(n)({p} ; {q})$
- wrong: $vec(n)({-q} ; {p})$
- wrong: $vec(n)({a + p} ; {b + q})$
- wrong: $vec(n)({a} ; {b})$
- hint: La tangente est perpendiculaire au rayon.
- solution: La tangente en $A$ est perpendiculaire à $(ΩA)$ : $vec(ΩA)$ lui est normal.
- solution: $vec(ΩA)({a + p} - ({a}) ; {b + q} - ({b}))$, soit $({p} ; {q})$.

## gr-tan-03

- level: bases
- draw: a = -5..5 ; b = -5..5 ; r = 2..5 ; t = -1 | 0 | 1
- where: a ≠ 0 ; b ≠ 0
- question: Un cercle a pour centre $Ω({a} ; {b})$ et pour rayon ${r}$. En combien de points coupe-t-il la droite d’équation $y = {b + r + t}$ ?
- expect: choice
- answer: {if: t < 0 | deux points | {if: t = 0 | un seul point | aucun point}}
- wrong: {if: t < 0 | un seul point | deux points}
- wrong: {if: t > 0 | un seul point | aucun point}
- hint: Comparez la distance du centre à la droite avec le rayon.
- solution: La droite est horizontale : sa distance au centre est $|{b + r + t} - ({b})| = {r + t}$.
- solution: {if: t < 0 | ${r + t} < {r}$ : elle coupe le cercle en deux points. | {if: t = 0 | C’est le rayon : la droite est tangente, avec un seul point commun. | ${r + t} > {r}$ : elle ne coupe pas le cercle.}}

## gr-tan-04

- level: methodes
- draw: a = -4..4 ; b = -4..4 ; p = -4..4 ; q = -4..4
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(a) ≠ abs(b)
- question: Donnez une équation du cercle de diamètre $[AB]$, avec $A({a - p} ; {b - q})$ et $B({a + p} ; {b + q})$.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {p^2 + q^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {4*p^2 + 4*q^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {p^2 + q^2}
- wrong: (x - {2*a})^2 + (y - {2*b})^2 = {p^2 + q^2}
- hint: Le centre est le milieu $Ω$ de $[AB]$, et $r^2 = ΩA^2$.
- solution: Le centre est le milieu de $[AB]$ : $Ω({a} ; {b})$.
- solution: $vec(ΩA)({-p} ; {-q})$, donc $r^2 = ({-p})^2 + ({-q})^2 = {p^2 + q^2}$.
- solution: $(x - {a})^2 + (y - {b})^2 = {p^2 + q^2}$

## gr-tan-05

- level: methodes
- draw: a = -4..4 ; b = -4..4 ; p = -4..4 ; q = -4..4
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q) ; p*(a + p) + q*(b + q) ≠ 0 ; a + p ≠ 0 ; b + q ≠ 0 ; a*p + b*q ≠ 0
- question: Le cercle de centre $Ω({a} ; {b})$ passe par $A({a + p} ; {b + q})$. Donnez une équation de sa tangente en $A$.
- expect: equation
- answer: {p}x + {q}y + {-p*(a + p) - q*(b + q)} = 0
- wrong: {p}x + {q}y + {-p*a - q*b} = 0
- wrong: {-q}x + {p}y + {q*(a + p) - p*(b + q)} = 0
- wrong: {p}x + {q}y + {p*(a + p) + q*(b + q)} = 0
- hint: Elle passe par $A$, et $vec(ΩA)$ lui est normal.
- solution: $vec(ΩA)({p} ; {q})$ est normal à la tangente : ${p}x + {q}y + c = 0$.
- solution: $A$ est sur la tangente : ${p} × ({a + p}) + ({q}) × ({b + q}) + c = 0$.
- solution: $c = {-p*(a + p) - q*(b + q)}$
- solution: ${p}x + {q}y + {-p*(a + p) - q*(b + q)} = 0$

## gr-tan-06

- level: methodes
- draw: p = -6..6 ; q = -6..6
- where: p ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q)
- question: Le point $A({p} ; {q})$ est sur le cercle d’équation $x^2 + y^2 = {p^2 + q^2}$. Donnez une équation de la tangente en $A$.
- expect: equation
- answer: {p}x + {q}y + {-p^2 - q^2} = 0
- wrong: {-q}x + {p}y = 0
- wrong: {p}x + {q}y = 0
- wrong: {p}x + {q}y + {p^2 + q^2} = 0
- hint: Le centre est l’origine : $vec(OA)({p} ; {q})$ est normal à la tangente.
- solution: Le centre est l’origine $O$, et $vec(OA)({p} ; {q})$ est normal à la tangente.
- solution: L’équation s’écrit ${p}x + {q}y + c = 0$, avec ${p} × ({p}) + ({q}) × ({q}) + c = 0$.
- solution: $c = {-p^2 - q^2}$
- solution: ${p}x + {q}y + {-p^2 - q^2} = 0$

## gr-tan-07

- level: defis
- draw: a = 3 | 4 ; s = -1 | 1 ; p = -4..4 ; q = -4..4 ; t = 1..3
- where: p ≠ 0 ; q ≠ 0 ; a*(p - a*t) + (7 - a)*s*(q - (7 - a)*s*t) ≠ 0
- let: b = (7 - a)*s ; c = 0 - a*p - b*q
- question: Un cercle de centre $Ω({p + a*t} ; {q + b*t})$ est tangent à la droite d’équation ${a}x + {b}y + {c} = 0$. Quel est son rayon ?
- expect: number
- answer: {5*t}
- wrong: {25*t}
- wrong: {7*t}
- wrong: {25*t^2}
- hint: Le rayon est la distance de $Ω$ à la droite. Cherchez le projeté de $Ω$.
- solution: Le rayon est la distance $ΩH$, où $H$ est le projeté de $Ω$ : $vec(ΩH) = t vec(n)$ avec $vec(n)({a} ; {b})$.
- solution: ${a}({p + a*t} + {a}t) + ({b})({q + b*t} + ({b})t) + ({c}) = 0$
- solution: $25t + {25*t} = 0$, donc $t = {-t}$ et $vec(ΩH)({-a*t} ; {-b*t})$.
- solution: $r = √(({-a*t})^2 + ({-b*t})^2) = √{25*t^2} = {5*t}$

## gr-tan-08

- level: defis
- draw: r = -6..6 ; s = -6..6 ; p = 1..4
- where: r < s ; r + s ≠ 0 ; r ≠ 0 ; s ≠ 0 ; round(r*s/p) = r*s/p ; r*s/p ≠ p
- question: On donne $A(0 ; {p})$ et $B({r + s} ; {r*s/p})$. Le cercle de diamètre $[AB]$ coupe l’axe des abscisses en deux points. Quelles sont leurs abscisses ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: 0 ; {r + s}
- wrong: {(r + s)/2}
- hint: $M(x ; 0)$ est sur ce cercle quand $vec(MA) • vec(MB) = 0$.
- solution: $M(x ; 0)$ est sur le cercle quand $vec(MA) • vec(MB) = 0$.
- solution: $vec(MA)(-x ; {p})$ et $vec(MB)({r + s} - x ; {r*s/p})$.
- solution: $-x({r + s} - x) + {p} × ({r*s/p}) = 0$
- solution: $x^2 - {r + s}x + {r*s} = 0$
- solution: $Δ = ({r + s})^2 - 4 × ({r*s}) = {(r - s)^2}$
- solution: $x = {r}$ ou $x = {s}$

## gr-tan-09

- level: defis
- draw: r = -5..5 ; s = -5..5 ; a = -3..3 ; b = 1..4
- where: r < s ; r ≠ 0 ; s ≠ 0 ; r + s ≠ 0 ; round((r + s)/2) = (r + s)/2 ; a ≠ 0
- let: m = (r + s)/2 ; h = (s - r)/2 ; k = 2*h^2
- question: La droite d’équation $y = x + {a}$ coupe le cercle de centre $Ω({m} ; {m + a})$ et de rayon $√{k}$ en deux points. Quelles sont leurs abscisses ?
- expect: set
- answer: {r} ; {s}
- wrong: {-s} ; {-r}
- wrong: {m - k} ; {m + k}
- wrong: {m}
- hint: Remplacez $y$ par $x + {a}$ dans l’équation du cercle.
- solution: Le cercle a pour équation $(x - {m})^2 + (y - {m + a})^2 = {k}$.
- solution: Avec $y = x + {a}$ : $(x - {m})^2 + (x - {m})^2 = {k}$.
- solution: $2(x - {m})^2 = {k}$, donc $(x - {m})^2 = {h^2}$.
- solution: $x - {m} = {-h}$ ou $x - {m} = {h}$
- solution: $x = {r}$ ou $x = {s}$
