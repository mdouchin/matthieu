---
skill: ps-lon
sheet: ps-al-kashi
---

# Formule d’Al-Kashi

## ps-lon-01

- level: bases
- draw: a = 2..9 ; b = 2..9 ; t = -1 | 1
- where: a ≠ b
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $angle(BAC) = {if: t > 0 | 60 | 120}°$. Calculez $BC^2$.
- expect: number
- answer: {a^2 + b^2 - t*a*b}
- wrong: {a^2 + b^2 + t*a*b}
- wrong: {a^2 + b^2}
- wrong: {a^2 + b^2 - 2*t*a*b}
- hint: $BC^2 = AB^2 + AC^2 - 2 × AB × AC × cos(angle(BAC))$.
- solution: Formule d’Al-Kashi, avec $cos({if: t > 0 | 60 | 120}°) = {t/2}$ :
- solution: $BC^2 = {a^2} + {b^2} - 2 × {a} × {b} × ({t/2}) = {a^2 + b^2 - t*a*b}$

## ps-lon-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; g = 30 | 45 | 135 | 150
- where: a ≠ b
- let: t = sign(90 - g) ; n = (abs(g - 90) - 45)/15 + 2
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $angle(BAC) = {g}°$. Calculez la valeur exacte de $BC^2$.
- expect: number
- answer: {a^2 + b^2} {if: t > 0 | - | +} {a*b}√{n}
- wrong: {a^2 + b^2} {if: t > 0 | + | -} {a*b}√{n}
- wrong: {a^2 + b^2} {if: t > 0 | - | +} {2*a*b}√{n}
- wrong: {a^2 + b^2}
- hint: $cos({g}°) = {if: t > 0 |  | -}√{n}/2$.
- solution: Formule d’Al-Kashi, avec $cos({g}°) = {if: t > 0 |  | -}√{n}/2$ :
- solution: $BC^2 = {a^2} + {b^2} - 2 × {a} × {b} × ({if: t > 0 |  | -}√{n}/2) = {a^2 + b^2} {if: t > 0 | - | +} {a*b}√{n}$

## ps-lon-03

- level: bases
- draw: t = 0 | 1 | 2
- question: Quelle égalité est vraie dans tout triangle $ABC$ ?
- expect: choice
- answer: ${if: t = 0 | AB^2 = CA^2 + CB^2 - 2 CA × CB × cos(angle(ACB)) | {if: t = 1 | AC^2 = BA^2 + BC^2 - 2 BA × BC × cos(angle(ABC)) | BC^2 = AB^2 + AC^2 - 2 AB × AC × cos(angle(BAC))}}$
- wrong: ${if: t = 0 | AB^2 = CA^2 + CB^2 - 2 CA × CB × cos(angle(ABC)) | {if: t = 1 | AC^2 = BA^2 + BC^2 - 2 BA × BC × cos(angle(BAC)) | BC^2 = AB^2 + AC^2 - 2 AB × AC × cos(angle(ABC))}}$
- wrong: ${if: t = 0 | AB^2 = CA^2 + CB^2 + 2 CA × CB × cos(angle(ACB)) | {if: t = 1 | AC^2 = BA^2 + BC^2 + 2 BA × BC × cos(angle(ABC)) | BC^2 = AB^2 + AC^2 + 2 AB × AC × cos(angle(BAC))}}$
- wrong: ${if: t = 0 | AB^2 = CA^2 + CB^2 - CA × CB × cos(angle(ACB)) | {if: t = 1 | AC^2 = BA^2 + BC^2 - BA × BC × cos(angle(ABC)) | BC^2 = AB^2 + AC^2 - AB × AC × cos(angle(BAC))}}$
- hint: L’angle est opposé au côté que l’on calcule.
- solution: L’angle est opposé au côté calculé : pour {if: t = 0 | $AB$, c’est l’angle de sommet $C$ | {if: t = 1 | $AC$, c’est l’angle de sommet $B$ | $BC$, c’est l’angle de sommet $A$}}.
- solution: On soustrait *deux fois* le produit des deux autres côtés par le cosinus.

## ps-lon-04

- level: methodes
- draw: a = 3..9 ; b = 3..9 ; c = 3..9
- where: a < b + c ; b < a + c ; c < a + b ; a ≠ b ; a ≠ c ; b ≠ c ; a^2 + b^2 ≠ c^2
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $BC = {c}$. Calculez la valeur exacte de $cos(angle(BAC))$.
- expect: number
- answer: {(a^2 + b^2 - c^2)/(2*a*b)}
- wrong: {(a^2 + b^2 - c^2)/(a*b)}
- wrong: {(c^2 - a^2 - b^2)/(2*a*b)}
- wrong: {(a^2 + c^2 - b^2)/(2*a*c)}
- hint: Isolez le cosinus dans la formule d’Al-Kashi.
- solution: $cos(angle(BAC)) = (AB^2 + AC^2 - BC^2)/(2 × AB × AC)$
- solution: $({a^2} + {b^2} - {c^2})/(2 × {a} × {b}) = ({a^2 + b^2 - c^2})/{2*a*b}{if: gcd(a^2 + b^2 - c^2;2*a*b) = 1 |  | = {(a^2 + b^2 - c^2)/(2*a*b)}}$

## ps-lon-05

- level: methodes
- draw: i = 1..4 ; k = 1..4
- let: p = 1 - abs(sign(i - 2)) ; q = 1 - abs(sign(i - 3)) ; r = 1 - abs(sign(i - 4)) ; a = k*(3 + 2*p + 4*r) ; b = k*(8 - 3*q) ; c = k*(7 + 6*r)
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $BC = {c}$. Combien mesure l’angle $angle(BAC)$, en degrés ?
- expect: number
- answer: {if: i < 3 | 60 | 120}
- wrong: {if: i < 3 | 120 | 60}
- wrong: {if: i < 3 | 30 | 150}
- wrong: 90
- hint: Calculez $cos(angle(BAC))$ avec la formule d’Al-Kashi.
- solution: $cos(angle(BAC)) = ({a^2} + {b^2} - {c^2})/(2 × {a} × {b}) = ({a^2 + b^2 - c^2})/{2*a*b} = {(a^2 + b^2 - c^2)/(2*a*b)}$
- solution: L’angle dont le cosinus vaut ${(a^2 + b^2 - c^2)/(2*a*b)}$ mesure ${if: i < 3 | 60 | 120}°$.

## ps-lon-06

- level: methodes
- draw: i = 1..4 ; k = 1..5
- let: p = 1 - abs(sign(i - 2)) ; q = 1 - abs(sign(i - 3)) ; r = 1 - abs(sign(i - 4)) ; a = k*(3 + 2*p + 4*r) ; b = k*(8 - 3*q) ; c = k*(7 + 6*r)
- question: Dans un triangle $ABC$, $AB = {a}$, $AC = {b}$ et $angle(BAC) = {if: i < 3 | 60 | 120}°$. Calculez $BC$.
- expect: number
- answer: {c}
- wrong: {c^2}
- wrong: {a + b}
- wrong: √{a^2 + b^2}
- hint: La formule d’Al-Kashi donne $BC^2$.
- solution: $BC^2 = {a^2} + {b^2} - 2 × {a} × {b} × ({if: i < 3 | 1/2 | -1/2}) = {c^2}$
- solution: $BC = √{c^2} = {c}$

## ps-lon-07

- level: defis
- draw: i = 0 | 1 ; k = 1..4
- let: b = k*(8 + 7*i) ; c = k*(7 + 6*i) ; r = k*(3 + 4*i) ; s = k*(5 + 3*i)
- question: Dans un triangle $ABC$, $AC = {b}$, $BC = {c}$ et $angle(BAC) = 60°$. Quelles sont les valeurs possibles de $AB$ ?
- expect: set
- answer: {r} ; {s}
- wrong: {r}
- wrong: {b - c}
- wrong: {-s} ; {-r}
- hint: Notez $AB = x$, et écrivez la formule d’Al-Kashi pour $BC^2$.
- solution: On note $AB = x$ : $BC^2 = x^2 + AC^2 - 2 × x × AC × 1/2$.
- solution: ${c^2} = x^2 + {b^2} - {b}x$
- solution: $x^2 - {b}x + {b^2 - c^2} = 0$
- solution: $Δ = {b}^2 - 4 × {b^2 - c^2} = {(s - r)^2}$
- solution: $x = ({b} - {s - r})/2 = {r}$ ou $x = ({b} + {s - r})/2 = {s}$

## ps-lon-08

- level: defis
- draw: a = 3..9 ; b = 2..8 ; t = -1 | 1
- where: b < a
- figure: plan: 9 4 | shape: 0,4 6,4 9,0 3,0 | line: 0,4 9,0 | angle: 0,4 6,4 3,0 | label: 0,4 sw A | label: 6,4 se B | label: 9,0 ne C | label: 3,0 nw D
- question: $ABCD$ est un parallélogramme avec $AB = {a}$, $AD = {b}$ et $angle(BAD) = {if: t > 0 | 60 | 120}°$. La figure n’est pas à l’échelle. Calculez $AC^2$.
- expect: number
- answer: {a^2 + b^2 + t*a*b}
- wrong: {a^2 + b^2 - t*a*b}
- wrong: {a^2 + b^2}
- wrong: {a^2 + b^2 + 2*t*a*b}
- hint: Dans le triangle $ABC$, l’angle en $B$ mesure $180°$ moins l’angle en $A$.
- solution: $BC = AD = {b}$, et l’angle $angle(ABC)$ mesure $180° - {if: t > 0 | 60 | 120}° = {if: t > 0 | 120 | 60}°$.
- solution: Formule d’Al-Kashi dans le triangle $ABC$ :
- solution: $AC^2 = {a^2} + {b^2} - 2 × {a} × {b} × ({-t/2}) = {a^2 + b^2 + t*a*b}$

## ps-lon-09

- level: defis
- draw: i = 1..4 ; h = 1..3 ; k = 2..5
- let: p = 1 - abs(sign(i - 2)) ; q = 1 - abs(sign(i - 3)) ; r = 1 - abs(sign(i - 4)) ; a = k*(3 + 2*p + 4*r) ; b = k*(8 - 3*q) ; c = k*(7 + 6*r)
- question: Deux bateaux quittent un port en même temps, dans des directions qui forment un angle de ${if: i < 3 | 60 | 120}°$. L’un avance à {a} km/h, l’autre à {b} km/h. Quelle distance les sépare après {h} h, en km ?
- expect: number
- answer: {c*h}
- wrong: {(a + b)*h}
- wrong: {c^2*h^2}
- wrong: {if: h = 1 | {b - a} | {c}}
- hint: Calculez les deux distances parcourues, puis utilisez la formule d’Al-Kashi.
- solution: Après {h} h, les bateaux sont à {a*h} km et à {b*h} km du port.
- solution: $d^2 = {a*h}^2 + {b*h}^2 - 2 × {a*h} × {b*h} × ({if: i < 3 | 1/2 | -1/2}) = {(c*h)^2}$
- solution: $d = √{(c*h)^2} = {c*h}$
