---
skill: ps-ang
sheet: ps-definition
---

# Avec les normes et l’angle

## ps-ang-01

- level: bases
- draw: a = 2..9 ; b = 2..9 ; t = -1 | 1
- question: On donne $norm(vec(u)) = {a}$ et $norm(vec(v)) = {b}$. L’angle entre $vec(u)$ et $vec(v)$ mesure ${if: t > 0 | 60 | 120}°$. Calculez $vec(u) • vec(v)$.
- expect: number
- answer: {t*a*b/2}
- wrong: {-t*a*b/2}
- wrong: {a*b}
- wrong: {t*(a + b)/2}
- hint: $cos({if: t > 0 | 60 | 120}°) = {t/2}$.
- solution: $vec(u) • vec(v) = norm(vec(u)) × norm(vec(v)) × cos({if: t > 0 | 60 | 120}°)$
- solution: ${a} × {b} × ({t/2}) = {t*a*b/2}$

## ps-ang-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; t = -1 | 1
- question: $vec(u)$ et $vec(v)$ sont colinéaires et de {if: t > 0 | même sens | sens contraires}. On donne $norm(vec(u)) = {a}$ et $norm(vec(v)) = {b}$. Calculez $vec(u) • vec(v)$.
- expect: number
- answer: {t*a*b}
- wrong: {-t*a*b}
- wrong: 0
- wrong: {t*(a + b)}
- hint: Quel angle forment ces deux vecteurs ?
- solution: Les vecteurs sont de {if: t > 0 | même sens : l’angle est nul, et $cos(0°) = 1$ | sens contraires : l’angle est plat, et $cos(180°) = -1$}.
- solution: ${a} × {b} × ({t}) = {t*a*b}$

## ps-ang-03

- level: bases
- draw: g = 20 | 35 | 50 | 70 | 90 | 100 | 125 | 140 | 160
- question: Deux vecteurs non nuls forment un angle de ${g}°$. Quel est le signe de leur produit scalaire ?
- expect: choice
- answer: {if: g < 90 | positif | {if: g = 90 | il est nul | négatif}}
- wrong: {if: g < 90 | négatif | {if: g = 90 | positif | il est nul}}
- wrong: {if: g < 90 | il est nul | {if: g = 90 | négatif | positif}}
- hint: Les normes sont positives : le signe est celui du cosinus.
- solution: Les normes sont positives : le signe est celui de $cos({g}°)$.
- solution: L’angle est {if: g < 90 | aigu : son cosinus est positif, et le produit scalaire aussi | {if: g = 90 | droit : son cosinus est nul, et le produit scalaire aussi | obtus : son cosinus est négatif, et le produit scalaire aussi}}.

## ps-ang-04

- level: methodes
- draw: a = 2..9 ; b = 2..9 ; g = 30 | 45 | 135 | 150
- let: t = sign(90 - g)
- question: On donne $norm(vec(u)) = {a}$ et $norm(vec(v)) = {b}$. L’angle entre $vec(u)$ et $vec(v)$ mesure ${g}°$. Calculez la valeur exacte de $vec(u) • vec(v)$.
- expect: number
- answer: {if: abs(g - 90) = 60 | {t*a*b/2}√3 | {t*a*b/2}√2}
- wrong: {if: abs(g - 90) = 60 | {-t*a*b/2}√3 | {-t*a*b/2}√2}
- wrong: {if: abs(g - 90) = 60 | {t*a*b}√3 | {t*a*b}√2}
- wrong: {t*a*b/2}
- hint: $cos({g}°) = {if: abs(g - 90) = 60 | {if: t > 0 | √3/2 | -√3/2} | {if: t > 0 | √2/2 | -√2/2}}$.
- solution: $cos({g}°) = {if: abs(g - 90) = 60 | {if: t > 0 | √3/2 | -√3/2} | {if: t > 0 | √2/2 | -√2/2}}$
- solution: ${a} × {b} × ({if: abs(g - 90) = 60 | {if: t > 0 | √3/2 | -√3/2} | {if: t > 0 | √2/2 | -√2/2}}) = {if: abs(g - 90) = 60 | {t*a*b/2}√3 | {t*a*b/2}√2}$

## ps-ang-05

- level: methodes
- draw: a = 2..9 ; t = 0 | 1
- figure: plan: 4 3.46 | shape: 0,3.46 4,3.46 2,0 | label: 0,3.46 w A | label: 4,3.46 e B | label: 2,0 n C | label: 2,3.46 s {a}
- question: $ABC$ est un triangle équilatéral de côté {a}. Calculez ${if: t = 0 | vec(AB) • vec(AC) | vec(AB) • vec(BC)}$.
- expect: number
- answer: {if: t = 0 | {a^2/2} | {-a^2/2}}
- wrong: {if: t = 0 | {-a^2/2} | {a^2/2}}
- wrong: {a^2}
- wrong: 0
- hint: {if: t = 0 | Chaque angle d’un triangle équilatéral mesure $60°$. | Les deux vecteurs ne partent pas du même point : remplacez $vec(AB)$ par $-vec(BA)$.}
- solution: {if: t = 0 | Les deux vecteurs partent de $A$, et l’angle mesure $60°$ : | On les fait partir du même point : $vec(AB) • vec(BC) = -vec(BA) • vec(BC)$. L’angle en $B$ mesure $60°$ :}
- solution: ${if: t = 0 | {a} × {a} × 1/2 = {a^2/2} | -({a} × {a} × 1/2) = {-a^2/2}}$

## ps-ang-06

- level: methodes
- draw: a = 2..9 ; t = 0 | 1 | 2
- figure: plan: 4 4 | shape: 0,0 4,0 4,4 0,4 | line: 0,4 4,0 | label: 0,4 sw A | label: 4,4 se B | label: 4,0 ne C | label: 0,0 nw D
- question: $ABCD$ est un carré de côté {a}. Calculez ${if: t = 0 | vec(AC) • vec(AD) | {if: t = 1 | vec(CA) • vec(CB) | vec(AC) • vec(BA)}}$.
- expect: number
- answer: {if: t = 2 | {-a^2} | {a^2}}
- wrong: {if: t = 2 | {a^2} | {-a^2}}
- wrong: {2*a^2}
- wrong: {if: t = 2 | 0 | {a^2/2}}
- hint: La diagonale mesure ${a}√2$, et fait un angle de $45°$ avec les côtés.
- solution: La diagonale mesure ${a}√2$, et fait un angle de $45°$ avec les côtés.
- solution: {if: t = 2 | $vec(BA) = -vec(AB)$, donc $vec(AC) • vec(BA) = -vec(AC) • vec(AB)$ : | Les deux vecteurs partent du même point :}
- solution: ${if: t = 2 | -({a}√2 × {a} × √2/2) = {-a^2} | {a}√2 × {a} × √2/2 = {a^2}}$

## ps-ang-07

- level: defis
- draw: a = 2..9 ; b = 2..9 ; t = -1 | 1
- where: a ≠ b
- let: p = t*a*b
- question: On sait que $vec(u) • vec(v) = {p}$ et que $norm(vec(u)) = {a}$. L’angle entre $vec(u)$ et $vec(v)$ mesure ${if: t > 0 | 60 | 120}°$. Calculez $norm(vec(v))$.
- expect: number
- answer: {2*b}
- wrong: {b}
- wrong: {-2*b}
- wrong: {b/2}
- hint: Écrivez la définition du produit scalaire, puis isolez $norm(vec(v))$.
- solution: ${a} × norm(vec(v)) × ({t/2}) = {p}$
- solution: ${t*a/2} × norm(vec(v)) = {p}$
- solution: $norm(vec(v)) = {2*b}$

## ps-ang-08

- level: defis
- draw: f = 20..90 ; d = 5 | 10 | 20 ; g = 60 | 120 | 90
- question: Une personne tire un traineau sur {d} m de sol plat. La corde exerce une force de {f} newtons, et fait un angle de ${g}°$ avec le déplacement. {if: g = 60 | Elle le tire vers l’avant. | {if: g = 90 | Elle est donc verticale. | Elle le retient donc.}} Calculez le travail de cette force, en joules.
- expect: number
- answer: {if: g = 60 | {f*d/2} | {if: g = 90 | 0 | {-f*d/2}}}
- wrong: {f*d}
- wrong: {if: g = 60 | {-f*d/2} | {if: g = 90 | {f*d/2} | {f*d/2}}}
- wrong: {if: g = 90 | {-f*d} | 0}
- hint: Le travail est un produit scalaire : $W = F × d × cos({g}°)$.
- solution: $W = F × d × cos({g}°)$
- solution: ${f} × {d} × {if: g = 60 | 1/2 = {f*d/2} | {if: g = 90 | 0 = 0 | (-1/2) = {-f*d/2}}}$
- solution: {if: g = 60 | Le travail est positif : la force aide au déplacement. | {if: g = 90 | Une force perpendiculaire au déplacement ne travaille pas. | Le travail est négatif : la force freine le déplacement.}}

## ps-ang-09

- level: defis
- draw: a = 2..9 ; t = 0 | 1 | 2
- figure: plan: 8 6.93 | shape: 8,3.465 6,0 2,0 0,3.465 2,6.93 6,6.93 | point: 4,3.465 s O | label: 8,3.465 e A | label: 6,0 n B | label: 2,0 n C | label: 0,3.465 w D | label: 2,6.93 s E | label: 6,6.93 s F
- question: $ABCDEF$ est un hexagone régulier de centre $O$, dont les côtés mesurent {a}. Calculez ${if: t = 0 | vec(OA) • vec(OC) | {if: t = 1 | vec(OA) • vec(OD) | vec(OA) • vec(OB)}}$.
- expect: number
- answer: {if: t = 0 | {-a^2/2} | {if: t = 1 | {-a^2} | {a^2/2}}}
- wrong: {if: t = 0 | {a^2/2} | {if: t = 1 | {a^2} | {-a^2/2}}}
- wrong: 0
- wrong: {if: t = 1 | {-a^2/2} | {a^2}}
- hint: L’hexagone est formé de six triangles équilatéraux : $OA = {a}$, et chaque angle au centre mesure $60°$.
- solution: L’hexagone est formé de six triangles équilatéraux : tous les rayons mesurent {a}.
- solution: {if: t = 0 | De $A$ à $C$, on tourne de deux fois $60°$, soit $120°$. | {if: t = 1 | $A$ et $D$ sont opposés : l’angle mesure $180°$. | De $A$ à $B$, on tourne de $60°$.}}
- solution: ${a} × {a} × {if: t = 0 | (-1/2) = {-a^2/2} | {if: t = 1 | (-1) = {-a^2} | 1/2 = {a^2/2}}}$
