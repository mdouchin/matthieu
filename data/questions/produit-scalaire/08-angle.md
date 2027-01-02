---
skill: ps-agl
sheet: ps-angle
---

# Calculer un angle

## ps-agl-01

- level: bases
- draw: a = 2..9 ; b = 2..9 ; p = -40..40
- where: p ≠ 0 ; abs(p) < a*b ; abs(p) ≠ a ; abs(p) ≠ b
- question: On donne $norm(vec(u)) = {a}$, $norm(vec(v)) = {b}$ et $vec(u) • vec(v) = {p}$. On note $θ$ l’angle entre $vec(u)$ et $vec(v)$. Calculez la valeur exacte de $cos(θ)$.
- expect: number
- answer: {p/(a*b)}
- wrong: {p*a*b}
- wrong: {-p/(a*b)}
- wrong: {p/(a + b)}
- hint: $vec(u) • vec(v) = norm(vec(u)) × norm(vec(v)) × cos(θ)$.
- solution: $cos(θ) = (vec(u) • vec(v))/(norm(vec(u)) × norm(vec(v)))$
- solution: $({p})/({a} × {b}) = {p/(a*b)}$

## ps-agl-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; g = 0 | 60 | 90 | 120 | 180
- let: p = a*b*round(cos(g*π/180);1)
- question: On donne $norm(vec(u)) = {a}$, $norm(vec(v)) = {b}$ et $vec(u) • vec(v) = {p}$. Combien mesure l’angle entre $vec(u)$ et $vec(v)$, en degrés ?
- expect: number
- answer: {g}
- wrong: {180 - g + 180*(1 - abs(sign(g - 90)))}
- wrong: 45
- wrong: {if: g = 60 | 30 | {if: g = 120 | 150 | 270}}
- hint: Calculez d’abord le cosinus de cet angle.
- solution: $cos(θ) = ({p})/({a} × {b}) = {p/(a*b)}$
- solution: Entre $0°$ et $180°$, un seul angle a ce cosinus : $θ = {g}°$.

## ps-agl-03

- level: bases
- draw: a = 3..9 ; b = 3..9 ; p = -20..20
- where: abs(p) < a*b
- question: Deux vecteurs non nuls vérifient $vec(u) • vec(v) = {p}$. Que peut-on dire de l’angle entre $vec(u)$ et $vec(v)$ ?
- expect: choice
- answer: {if: p > 0 | il est aigu, ou nul | {if: p = 0 | il est droit | il est obtus, ou plat}}
- wrong: {if: p > 0 | il est obtus, ou plat | {if: p = 0 | il est nul | il est aigu, ou nul}}
- wrong: {if: p = 0 | il est plat | il est droit}
- hint: Le signe du produit scalaire est celui du cosinus.
- solution: Les normes sont positives : $cos(θ)$ est {if: p > 0 | positif | {if: p = 0 | nul | négatif}}, comme le produit scalaire.
- solution: L’angle est {if: p > 0 | plus petit que $90°$ | {if: p = 0 | égal à $90°$ | plus grand que $90°$}}.

## ps-agl-04

- level: methodes
- draw: i = 0 | 1 ; j = 0 | 1 ; s = -1 | 1 ; t = -1 | 1 ; k = 1..3
- let: a = k*(3 + i) ; b = k*s*(4 - i) ; c = 5 + 7*j ; d = t*(12 - 7*j) ; n = a*c + b*d
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$. On note $θ$ l’angle entre ces vecteurs. Calculez la valeur exacte de $cos(θ)$.
- expect: number
- answer: {n/(65*k)}
- wrong: {-n/(65*k)}
- wrong: {n/(5*k + 13)}
- wrong: {(a*d + b*c)/(65*k)}
- hint: Calculez le produit scalaire et les deux normes : ce sont des entiers.
- solution: $vec(u) • vec(v) = {a} × {c} + ({b}) × ({d}) = {n}$
- solution: $norm(vec(u)) = √({a^2} + {b^2}) = {5*k}$ et $norm(vec(v)) = √({c^2} + {d^2}) = 13$
- solution: $cos(θ) = ({n})/({5*k} × 13) = {n/(65*k)}$

## ps-agl-05

- level: methodes
- draw: a = 1..5 ; b = 1..5 ; t = -1 | 1
- where: a ≠ b
- let: c = t*(a - b) ; d = t*(a + b) ; n = a^2 + b^2
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$ et $vec(v)({c} ; {d})$. Combien mesure l’angle entre ces vecteurs, en degrés ?
- expect: number
- answer: {if: t > 0 | 45 | 135}
- wrong: {if: t > 0 | 135 | 45}
- wrong: {if: t > 0 | 60 | 120}
- wrong: {if: t > 0 | 30 | 150}
- hint: $norm(vec(v))^2$ est le double de $norm(vec(u))^2$.
- solution: $vec(u) • vec(v) = {a} × ({c}) + {b} × ({d}) = {t*n}$
- solution: $norm(vec(u)) = √{n}$ et $norm(vec(v)) = √{2*n}$, donc $norm(vec(u)) × norm(vec(v)) = {n}√2$.
- solution: $cos(θ) = {if: t > 0 | 1/√2 = √2/2 | -1/√2 = -√2/2}$, donc $θ = {if: t > 0 | 45 | 135}°$.

## ps-agl-06

- level: methodes
- draw: p = -3..3 ; q = -3..3 ; a = 1..4 ; b = 1..4 ; t = -1 | 0 | 1
- where: a ≠ b ; p ≠ 0 ; q ≠ 0
- let: c = t*(a - b) - (1 - abs(t))*b ; d = t*(a + b) + (1 - abs(t))*a ; n = a^2 + b^2
- question: Dans un repère orthonormé, $A({p} ; {q})$, $B({p + a} ; {q + b})$ et $C({p + c} ; {q + d})$. Combien mesure l’angle $angle(BAC)$, en degrés ?
- expect: number
- answer: {if: t > 0 | 45 | {if: t = 0 | 90 | 135}}
- wrong: {if: t > 0 | 135 | {if: t = 0 | 45 | 45}}
- wrong: {if: t > 0 | 90 | {if: t = 0 | 60 | 90}}
- wrong: {if: t = 0 | 120 | 60}
- hint: Calculez les coordonnées de $vec(AB)$ et de $vec(AC)$, puis leur produit scalaire.
- solution: $vec(AB)({a} ; {b})$ et $vec(AC)({c} ; {d})$.
- solution: $vec(AB) • vec(AC) = {a} × ({c}) + {b} × ({d}) = {a*c + b*d}$
- solution: {if: t = 0 | Le produit scalaire est nul : l’angle est droit. | $AB = √{n}$ et $AC = √{2*n}$, donc $AB × AC = {n}√2$, et $cos(angle(BAC)) = {if: t > 0 | 1/√2 = √2/2 | -1/√2 = -√2/2}$.}
- solution: L’angle mesure ${if: t > 0 | 45 | {if: t = 0 | 90 | 135}}°$.

## ps-agl-07

- level: defis
- draw: k = 1..4 ; m = 2..9 ; i = 0 | 1 ; t = -1 | 1
- let: a = t*k*(4 - i) ; b = k*(3 + i)
- question: Dans un repère orthonormé, $vec(u)({a} ; {b})$ et $vec(v)({m} ; 0)$. On donne $cos(37°) ≈ 0,8$ et $cos(53°) ≈ 0,6$. Combien mesure environ l’angle entre ces vecteurs, en degrés ?
- expect: number
- answer: {if: t > 0 | {37 + 16*i} | {143 - 16*i}}
- wrong: {if: t > 0 | {53 - 16*i} | {127 + 16*i}}
- wrong: {if: t > 0 | {143 - 16*i} | {37 + 16*i}}
- wrong: 90
- hint: {if: t > 0 | Calculez $cos(θ)$, puis comparez avec les valeurs données. | Le cosinus est négatif : l’angle est $180°$ moins un angle aigu.}
- solution: $vec(u) • vec(v) = {a*m}$, $norm(vec(u)) = {5*k}$ et $norm(vec(v)) = {m}$.
- solution: $cos(θ) = ({a*m})/({5*k} × {m}) = {dec: a/(5*k)}$
- solution: {if: t > 0 | On reconnaît $cos({37 + 16*i}°)$ : l’angle mesure environ ${37 + 16*i}°$. | $cos(180° - θ) = -cos(θ) = {dec: -a/(5*k)}$, donc $180° - θ ≈ {37 + 16*i}°$, et $θ ≈ {143 - 16*i}°$.}

## ps-agl-08

- level: defis
- draw: a = 2..9 ; t = 0 | 1 | 2
- question: On sait que $norm(vec(u)) = norm(vec(v)) = {a}$ et que $norm(vec(u) + vec(v)) = {if: t = 0 | {a} | {if: t = 1 | {a}√2 | {a}√3}}$. Combien mesure l’angle entre $vec(u)$ et $vec(v)$, en degrés ?
- expect: number
- answer: {if: t = 0 | 120 | {if: t = 1 | 90 | 60}}
- wrong: {if: t = 0 | 60 | {if: t = 1 | 45 | 120}}
- wrong: {if: t = 0 | 0 | {if: t = 1 | 180 | 30}}
- wrong: {if: t = 0 | 150 | {if: t = 1 | 120 | 90}}
- hint: Développez $norm(vec(u) + vec(v))^2$ pour trouver $vec(u) • vec(v)$.
- solution: $norm(vec(u) + vec(v))^2 = {a^2} + 2 vec(u) • vec(v) + {a^2}$
- solution: ${(t + 1)*a^2} = {2*a^2} + 2 vec(u) • vec(v)$, donc $vec(u) • vec(v) = {(t - 1)*a^2/2}$.
- solution: $cos(θ) = ({(t - 1)*a^2/2})/{a^2} = {(t - 1)/2}$, donc $θ = {if: t = 0 | 120 | {if: t = 1 | 90 | 60}}°$.

## ps-agl-09

- level: defis
- draw: a = 2..7 ; b = 1..6
- where: b < a ; gcd(a;b) = 1
- figure: plan: 8 5 | shape: 0,0 8,0 8,5 0,5 | line: 0,5 8,0 | line: 0,0 8,5 | label: 0,5 sw A | label: 8,5 se B | label: 8,0 ne C | label: 0,0 nw D | label: 4,5 s {a} | label: 0,5/2 w {b}
- question: $ABCD$ est un rectangle avec $AB = {a}$ et $AD = {b}$. On note $θ$ l’angle entre $vec(AC)$ et $vec(BD)$. Calculez la valeur exacte de $cos(θ)$.
- expect: number
- answer: {(b^2 - a^2)/(a^2 + b^2)}
- wrong: {(a^2 - b^2)/(a^2 + b^2)}
- wrong: {2*a*b/(a^2 + b^2)}
- wrong: 0
- hint: Dans le repère d’origine $A$, on a $vec(AC)({a} ; {b})$ et $vec(BD)({-a} ; {b})$.
- solution: On prend un repère orthonormé d’origine $A$, avec les axes sur les côtés : $vec(AC)({a} ; {b})$ et $vec(BD)({-a} ; {b})$.
- solution: $vec(AC) • vec(BD) = {-a^2} + {b^2} = {b^2 - a^2}$
- solution: Les diagonales ont la même longueur : $AC × BD = AC^2 = {a^2} + {b^2} = {a^2 + b^2}$.
- solution: $cos(θ) = {(b^2 - a^2)/(a^2 + b^2)}$
