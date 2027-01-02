---
level: bases
---

# Formules à connaître

## fo-ps-01

- sheet: ps-definition
- question: $θ$ est l’angle entre $vec(u)$ et $vec(v)$. Que vaut $vec(u) • vec(v)$ ?
- answer: $norm(vec(u)) × norm(vec(v)) × cos(θ)$
- wrong: $norm(vec(u)) × norm(vec(v)) × sin(θ)$
- wrong: $norm(vec(u)) + norm(vec(v)) + cos(θ)$
- wrong: $norm(vec(u)) × norm(vec(v))$
- note: $θ$ est l’angle entre les deux vecteurs, quand ils partent du même point.

## fo-ps-02

- sheet: ps-definition
- question: Que vaut $vec(u) • vec(u)$ ?
- answer: $norm(vec(u))^2$
- wrong: $norm(vec(u))$
- wrong: $2norm(vec(u))$
- wrong: $0$
- note: L’angle est nul, et son cosinus vaut 1.

## fo-ps-03

- sheet: ps-projection
- question: $H$ est le projeté de $C$ sur $(AB)$, du même côté de $A$ que $B$. Que vaut $vec(AB) • vec(AC)$ ?
- answer: $AB × AH$
- wrong: $-AB × AH$
- wrong: $AB × AC$
- wrong: $AB × CH$
- note: Si $H$ est de l’autre côté de $A$, c’est $-AB × AH$.

## fo-ps-04

- sheet: ps-coordonnees
- question: Dans un repère orthonormé, $vec(u)(x ; y)$ et $vec(v)(x' ; y')$. Que vaut $vec(u) • vec(v)$ ?
- answer: $xx' + yy'$
- wrong: $xy' + yx'$
- wrong: $xx' - yy'$
- wrong: $xy + x'y'$
- note: Dans un repère orthonormé, avec $vec(u)(x ; y)$ et $vec(v)(x' ; y')$.

## fo-ps-05

- sheet: ps-coordonnees
- name: Norme du vecteur de coordonnées (x ; y)
- left: norm(vec(u))
- answer: √(x^2 + y^2)
- gap: √(x^2 + …)
- fill: y^2
- wrong: x^2 + y^2
- wrong: x + y
- wrong: √(x + y)
- note: Dans un repère orthonormé, avec $vec(u)(x ; y)$.

## fo-ps-06

- sheet: ps-regles
- question: Développez $vec(u) • (vec(v) + vec(w))$.
- answer: $vec(u) • vec(v) + vec(u) • vec(w)$
- wrong: $vec(u) • vec(v) + vec(w)$
- wrong: $vec(u) • vec(v) × vec(u) • vec(w)$
- wrong: $vec(u) • vec(v) - vec(u) • vec(w)$
- note: Comme pour des nombres.

## fo-ps-07

- sheet: ps-regles
- question: Sortez le nombre $k$ de $(k vec(u)) • vec(v)$.
- answer: $k × (vec(u) • vec(v))$
- wrong: $k^2 × (vec(u) • vec(v))$
- wrong: $k + vec(u) • vec(v)$
- wrong: $vec(u) • vec(v)$
- note: On peut aussi placer $k$ devant $vec(v)$.

## fo-ps-08

- sheet: ps-orthogonalite
- question: Quand deux vecteurs $vec(u)$ et $vec(v)$ sont-ils orthogonaux ?
- answer: quand $vec(u) • vec(v) = 0$
- wrong: quand $vec(u) • vec(v) = 1$
- wrong: quand $vec(u) • vec(v) = -1$
- wrong: quand $norm(vec(u)) = norm(vec(v))$
- note: C’est une équivalence : on s’en sert dans les deux sens.

## fo-ps-09

- sheet: ps-normes
- question: Développez $norm(vec(u) + vec(v))^2$.
- answer: $norm(vec(u))^2 + 2 vec(u) • vec(v) + norm(vec(v))^2$
- wrong: $norm(vec(u))^2 + norm(vec(v))^2$
- wrong: $norm(vec(u))^2 + vec(u) • vec(v) + norm(vec(v))^2$
- wrong: $norm(vec(u))^2 - 2 vec(u) • vec(v) + norm(vec(v))^2$
- note: C’est l’identité remarquable $(a + b)^2$.

## fo-ps-10

- sheet: ps-normes
- question: Exprimez $vec(AB) • vec(AC)$ avec les trois côtés du triangle $ABC$.
- answer: $1/2(AB^2 + AC^2 - BC^2)$
- wrong: $AB^2 + AC^2 - BC^2$
- wrong: $1/2(AB^2 + AC^2 + BC^2)$
- wrong: $1/2(BC^2 - AB^2 - AC^2)$
- note: On soustrait le côté opposé à $A$.

## fo-ps-11

- sheet: ps-al-kashi
- name: Formule d’Al-Kashi, avec l’angle α opposé au côté a
- left: a^2
- answer: b^2 + c^2 - 2bc × cos(α)
- gap: b^2 + c^2 - …
- fill: 2bc × cos(α)
- wrong: b^2 + c^2 + 2bc × cos(α)
- wrong: b^2 + c^2 - bc × cos(α)
- wrong: b^2 + c^2 - 2bc × sin(α)
- mistake: b^2 + c^2 + 2bc × cos(α)
- why: il s’est trompé de signe
- other: il a oublié le 2
- other: il a pris le mauvais angle
- note: Si $α$ est droit, on retrouve le théorème de Pythagore.

## fo-ps-12

- sheet: ps-angle
- question: Comment calcule-t-on le cosinus de l’angle $θ$ entre $vec(u)$ et $vec(v)$ ?
- answer: $(vec(u) • vec(v))/(norm(vec(u)) × norm(vec(v)))$
- wrong: $(norm(vec(u)) × norm(vec(v)))/(vec(u) • vec(v))$
- wrong: $(vec(u) • vec(v))/(norm(vec(u)) + norm(vec(v)))$
- wrong: $vec(u) • vec(v) × norm(vec(u)) × norm(vec(v))$
- note: Un cosinus est toujours compris entre $-1$ et 1 : cela permet de vérifier.

## fo-ps-13

- sheet: ps-cercle
- question: $I$ est le milieu de $[AB]$. Que vaut $vec(MA) • vec(MB)$ ?
- answer: $MI^2 - AB^2/4$
- wrong: $MI^2 - AB^2$
- wrong: $MI^2 + AB^2/4$
- wrong: $MI × AB$
- note: $AB/2$ est le rayon du cercle de diamètre $[AB]$.

## fo-ps-14

- sheet: ps-cercle
- question: Quel est l’ensemble des points $M$ tels que $vec(MA) • vec(MB) = 0$ ?
- answer: le cercle de diamètre $[AB]$
- wrong: la médiatrice de $[AB]$
- wrong: la droite $(AB)$
- wrong: le cercle de centre $A$ passant par $B$
- note: L’angle $angle(AMB)$ est droit.
