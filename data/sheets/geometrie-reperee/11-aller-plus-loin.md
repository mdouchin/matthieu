---
id: gr-aller-plus-loin
level: defis
extra: oui
skills: gr-prb
preview: curve: x^2/4 + 1 | x: -4..4 | y: -1..5 | points: (0 ; 2)
---

# Pour aller plus loin : la parabole et son foyer

> Une antenne parabolique réfléchit les ondes vers un seul point, son foyer. Toute parabole a un point comme celui-là.

Quels sont les points à égale distance d’une droite et d’un point ? Ce n’est ni une droite, ni un cercle : c’est une *parabole*. C’est un approfondissement, il n’est pas exigible.

frame: -5..5 -1..6 | line: -4,5 -3.75,4.51562 -3.5,4.0625 -3.25,3.64062 -3,3.25 -2.75,2.89062 -2.5,2.5625 -2.25,2.26562 -2,2 -1.75,1.76562 -1.5,1.5625 -1.25,1.39062 -1,1.25 -0.75,1.14062 -0.5,1.0625 -0.25,1.01562 0,1 0.25,1.01562 0.5,1.0625 0.75,1.14062 1,1.25 1.25,1.39062 1.5,1.5625 1.75,1.76562 2,2 2.25,2.26562 2.5,2.5625 2.75,2.89062 3,3.25 3.25,3.64062 3.5,4.0625 3.75,4.51562 4,5 | dash: 0,2 4,5 | dash: 4,5 4,0 | right: 4,0 4,5 5,0 | point: 0,2 w F | point: 4,5 e M | label: 4,0 s H

Ici, $F$ a pour coordonnées $(0 ; 2)$. Pour le point $M(4 ; 5)$, la distance à l’axe des abscisses est $MH = 5$, et $MF = √(4^2 + 3^2) = 5$ aussi.

## Trouver l’équation

Soit $M(x ; y)$, avec $y > 0$. Sa distance à l’axe des abscisses est $y$. On veut $MF = y$, donc $MF^2 = y^2$.

- $x^2 + (y - 2)^2 = y^2$
- $x^2 + y^2 - 4y + 4 = y^2$
- $4y = x^2 + 4$, donc $y = 1/4 x^2 + 1$.

C’est l’équation d’une parabole. Le point $F$ s’appelle son *foyer*. Une antenne satellite a cette forme : les ondes qui arrivent droites se rejoignent toutes au foyer.

## Couper un cercle par une droite horizontale

On remplace $y$ par sa valeur, et on résout l’équation en $x$.

Pour le cercle $(x - 1)^2 + (y - 2)^2 = 25$ et la droite $y = 5$ : $(x - 1)^2 + 9 = 25$, donc $(x - 1)^2 = 16$. On trouve $x = 5$ ou $x = -3$ : les points $(5 ; 5)$ et $(-3 ; 5)$.

## Couper une parabole

- Avec une droite *verticale* $x = k$ : on calcule $y$, et il y a toujours un seul point.
- Avec une droite *horizontale* $y = k$ : on résout $ax^2 + bx + c = k$. Le discriminant donne zéro, un ou deux points.

Pour $y = x^2 - 2x$ et $y = 3$ : $x^2 - 2x - 3 = 0$, donc $x = -1$ ou $x = 3$.

## Examples

| Exemple | Explication |
|---|---|
| $F(0 ; 4)$ et l’axe des abscisses | $x^2 - 8y + 16 = 0$, donc $y = 1/8 x^2 + 2$ |
| $x^2 + y^2 = 25$ et $y = 3$ | $x^2 = 16$, donc $x = 4$ ou $x = -4$ |
| $x^2 + y^2 = 25$ et $x = 6$ | $y^2 = -11$ : aucun point |

## Trap

La distance d’un point à l’axe des abscisses est $y$ seulement si $y$ est positif. Sinon, c’est $-y$ : en général, on écrit $√(y^2)$, ou l’on passe au carré.
