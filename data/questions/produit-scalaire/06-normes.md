---
skill: ps-nor
sheet: ps-normes
---

# Avec les normes

## ps-nor-01

- level: bases
- draw: a = 2..7 ; b = 2..7 ; p = -9..9
- where: p ≠ 0 ; a ≠ b ; abs(p) < a*b
- question: On donne $norm(vec(u)) = {a}$, $norm(vec(v)) = {b}$ et $vec(u) • vec(v) = {p}$. Calculez $norm(vec(u) + vec(v))^2$.
- expect: number
- answer: {a^2 + b^2 + 2*p}
- wrong: {a^2 + b^2 + p}
- wrong: {a^2 + b^2}
- wrong: {(a + b)^2}
- hint: Développez comme $(a + b)^2$.
- solution: Identité remarquable : $norm(vec(u) + vec(v))^2 = norm(vec(u))^2 + 2 vec(u) • vec(v) + norm(vec(v))^2$
- solution: ${a^2} + 2 × ({p}) + {b^2} = {a^2 + b^2 + 2*p}$

## ps-nor-02

- level: bases
- draw: a = 2..7 ; b = 2..7 ; p = -9..9
- where: p ≠ 0 ; a ≠ b ; abs(p) < a*b
- question: On donne $norm(vec(u)) = {a}$, $norm(vec(v)) = {b}$ et $vec(u) • vec(v) = {p}$. Calculez $norm(vec(u) - vec(v))^2$.
- expect: number
- answer: {a^2 + b^2 - 2*p}
- wrong: {a^2 + b^2 + 2*p}
- wrong: {a^2 - b^2}
- wrong: {a^2 - b^2 - 2*p}
- hint: Développez comme $(a - b)^2$.
- solution: Identité remarquable : $norm(vec(u) - vec(v))^2 = norm(vec(u))^2 - 2 vec(u) • vec(v) + norm(vec(v))^2$
- solution: ${a^2} - 2 × ({p}) + {b^2} = {a^2 + b^2 - 2*p}$

## ps-nor-03

- level: bases
- draw: a = 3..9 ; b = 3..9 ; c = 3..9
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b ; a ≠ c ; b ≠ c ; a^2 + b^2 ≠ c^2
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $BC = {c}$. Calculez $vec(AB) • vec(AC)$.
- expect: number
- answer: {(a^2 + b^2 - c^2)/2}
- wrong: {a^2 + b^2 - c^2}
- wrong: {(c^2 - a^2 - b^2)/2}
- wrong: {(a^2 + c^2 - b^2)/2}
- hint: $vec(AB) • vec(AC) = 1/2(AB^2 + AC^2 - BC^2)$.
- solution: $vec(AB) • vec(AC) = 1/2(AB^2 + AC^2 - BC^2)$
- solution: $1/2({a^2} + {b^2} - {c^2}) = 1/2 × ({a^2 + b^2 - c^2}) = {(a^2 + b^2 - c^2)/2}$

## ps-nor-04

- level: methodes
- draw: a = 2..8 ; b = 2..8 ; c = 2..12
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b ; a^2 + b^2 ≠ c^2
- question: On donne $norm(vec(u)) = {a}$, $norm(vec(v)) = {b}$ et $norm(vec(u) + vec(v)) = {c}$. Calculez $vec(u) • vec(v)$.
- expect: number
- answer: {(c^2 - a^2 - b^2)/2}
- wrong: {(a^2 + b^2 - c^2)/2}
- wrong: {c^2 - a^2 - b^2}
- wrong: {(c - a - b)/2}
- hint: Développez $norm(vec(u) + vec(v))^2$, puis isolez le produit scalaire.
- solution: $norm(vec(u) + vec(v))^2 = norm(vec(u))^2 + 2 vec(u) • vec(v) + norm(vec(v))^2$
- solution: ${c^2} = {a^2} + 2 vec(u) • vec(v) + {b^2}$
- solution: $2 vec(u) • vec(v) = {c^2 - a^2 - b^2}$
- solution: $vec(u) • vec(v) = {(c^2 - a^2 - b^2)/2}$

## ps-nor-05

- level: methodes
- draw: a = 2..7 ; b = 2..7 ; t = -1 | 1
- where: a ≠ b ; isSquare(a^2 + b^2 + t*a*b) = 0
- question: On donne $norm(vec(u)) = {a}$ et $norm(vec(v)) = {b}$. L’angle entre $vec(u)$ et $vec(v)$ mesure ${if: t > 0 | 60 | 120}°$. Calculez la valeur exacte de $norm(vec(u) + vec(v))$.
- expect: number
- answer: √{a^2 + b^2 + t*a*b}
- wrong: {a^2 + b^2 + t*a*b}
- wrong: √{a^2 + b^2 - t*a*b}
- wrong: {a + b}
- hint: Calculez d’abord $vec(u) • vec(v)$, puis $norm(vec(u) + vec(v))^2$.
- solution: $vec(u) • vec(v) = {a} × {b} × ({t/2}) = {t*a*b/2}$
- solution: $norm(vec(u) + vec(v))^2 = {a^2} + 2 × ({t*a*b/2}) + {b^2} = {a^2 + b^2 + t*a*b}$
- solution: $norm(vec(u) + vec(v)) = √{a^2 + b^2 + t*a*b}$

## ps-nor-06

- level: methodes
- draw: a = 3..8 ; b = 3..8 ; c = 3..13
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b ; a^2 + b^2 ≠ c^2
- figure: plan: 9 4 | shape: 0,4 6,4 9,0 3,0 | line: 0,4 9,0 | label: 0,4 sw A | label: 6,4 se B | label: 9,0 ne C | label: 3,0 nw D
- question: $ABCD$ est un parallélogramme avec $AB = {a}$, $AD = {b}$ et $AC = {c}$. Calculez $vec(AB) • vec(AD)$.
- expect: number
- answer: {(c^2 - a^2 - b^2)/2}
- wrong: {(a^2 + b^2 - c^2)/2}
- wrong: {c^2 - a^2 - b^2}
- wrong: {a*b}
- hint: Dans un parallélogramme, $vec(AC) = vec(AB) + vec(AD)$.
- solution: $vec(AC) = vec(AB) + vec(AD)$, donc $AC^2 = AB^2 + 2 vec(AB) • vec(AD) + AD^2$.
- solution: ${c^2} = {a^2} + 2 vec(AB) • vec(AD) + {b^2}$
- solution: $vec(AB) • vec(AD) = ({c^2} - {a^2} - {b^2})/2 = {(c^2 - a^2 - b^2)/2}$

## ps-nor-07

- level: defis
- draw: a = 3..8 ; b = 3..8 ; c = 3..13
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b ; a^2 + b^2 ≠ c^2
- figure: plan: 9 4 | shape: 0,4 6,4 9,0 3,0 | line: 0,4 9,0 | line: 3,0 6,4 | label: 0,4 sw A | label: 6,4 se B | label: 9,0 ne C | label: 3,0 nw D
- question: $ABCD$ est un parallélogramme avec $AB = {a}$, $AD = {b}$ et $AC = {c}$. Calculez $BD^2$.
- expect: number
- answer: {2*(a^2 + b^2) - c^2}
- wrong: {a^2 + b^2 - c^2}
- wrong: {c^2}
- wrong: {2*(a^2 + b^2) + c^2}
- hint: $vec(AC) = vec(AB) + vec(AD)$ et $vec(DB) = vec(AB) - vec(AD)$. Ajoutez les deux carrés.
- solution: $AC^2 = AB^2 + 2 vec(AB) • vec(AD) + AD^2$ et $BD^2 = AB^2 - 2 vec(AB) • vec(AD) + AD^2$.
- solution: On ajoute : $AC^2 + BD^2 = 2(AB^2 + AD^2)$.
- solution: $BD^2 = 2({a^2} + {b^2}) - {c^2} = {2*(a^2 + b^2) - c^2}$

## ps-nor-08

- level: defis
- draw: n = 2..4 ; m = 2..4 ; p = -6..6 ; a = 2..3 ; b = 2..4
- where: p ≠ 0 ; abs(p) < n*m ; n ≠ m
- question: On donne $norm(vec(u)) = {n}$, $norm(vec(v)) = {m}$ et $vec(u) • vec(v) = {p}$. Calculez $norm({a}vec(u) - {b}vec(v))^2$.
- expect: number
- answer: {a^2*n^2 + b^2*m^2 - 2*a*b*p}
- wrong: {a*n^2 + b*m^2 - 2*p}
- wrong: {a^2*n^2 - b^2*m^2}
- wrong: {a^2*n^2 + b^2*m^2 + 2*a*b*p}
- hint: Développez comme $({a}a - {b}b)^2$ : le double produit contient $2 × {a} × {b}$.
- solution: $norm({a}vec(u) - {b}vec(v))^2 = {a^2}norm(vec(u))^2 - {2*a*b} vec(u) • vec(v) + {b^2}norm(vec(v))^2$
- solution: ${a^2} × {n^2} - {2*a*b} × ({p}) + {b^2} × {m^2} = {a^2*n^2 + b^2*m^2 - 2*a*b*p}$

## ps-nor-09

- level: defis
- draw: a = 3..9 ; b = 3..9 ; c = 3..9
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b ; a ≠ c ; b ≠ c ; a^2 + c^2 ≠ b^2
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $BC = {c}$. Calculez $vec(AB) • vec(BC)$.
- expect: number
- answer: {(b^2 - a^2 - c^2)/2}
- wrong: {(a^2 + c^2 - b^2)/2}
- wrong: {(a^2 + b^2 - c^2)/2}
- wrong: {b^2 - a^2 - c^2}
- hint: $vec(AC) = vec(AB) + vec(BC)$.
- solution: $vec(AC) = vec(AB) + vec(BC)$, donc $AC^2 = AB^2 + 2 vec(AB) • vec(BC) + BC^2$.
- solution: ${b^2} = {a^2} + 2 vec(AB) • vec(BC) + {c^2}$
- solution: $vec(AB) • vec(BC) = ({b^2} - {a^2} - {c^2})/2 = {(b^2 - a^2 - c^2)/2}$
