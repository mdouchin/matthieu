---
id: radian
level: bases
skills: tr-rad
preview: $L = R × x$
---

# Le radian

> Un tour fait 360 degrés : ce nombre est un choix, il ne vient pas du cercle. Pour trouver la longueur d’un arc, il oblige à calculer chaque fois une part du tour. D’où l’idée d’une unité tirée du cercle lui-même.

Le *radian* mesure un angle par la longueur d’un arc. Sur un cercle de rayon 1, un angle mesure 1 radian quand son arc a la *même longueur* que le rayon.

arcs: round 1 | side 1 1 | angle 1 1 rad | ray 1 0 rayon 1 | arc 1 0 1 arc 1

Imaginez une ficelle aussi longue que le rayon, posée sur le cercle. L’angle qu’elle couvre mesure 1 radian, environ 57 degrés. Avec deux ficelles, l’angle mesure 2 radians.

## Pourquoi π ?

Le tour d’un cercle de rayon 1 a pour longueur $2π$. Un demi-tour mesure donc $π$ radians, soit 180 degrés.

arcs: side 1 0 | side 1 1 | side 1 2 | side 1 3 | side 1 π | arc 1 0 1 1 | arc 1 1 2 1 | arc 1 2 3 1 | arc 1 3 π 0,14…

On pose trois ficelles sur le demi-cercle, et il reste un petit morceau : $3 + 0,14 ≈ π$.

| Degrés | Radians |
|---|---|
| 360 | $2π$ |
| 180 | $π$ |
| 90 | $π/2$ |
| 60 | $π/3$ |
| 45 | $π/4$ |
| 30 | $π/6$ |

## Convertir

- Des degrés aux radians, on multiplie par $π/180$.
- Des radians aux degrés, on remplace $π$ par 180.
- Un radian vaut $180/π$ degrés, environ 57 degrés.

## La longueur d’un arc

Un arc de rayon $R$ et d’angle $x$ *en radians* a pour longueur $L = R × x$. On en tire $x = L/R$ et $R = L/x$.

arcs: side 2 0 | side 2 1 | angle 1 x | mark 1 1 | mark 2 2 | arc 1 0 1 x | arc 2 0 1 2x

L’angle $x$ est le même, mais le rayon passe de 1 à 2 : l’arc devient deux fois plus long.

- Le contour d’une part de disque est fait d’un arc et de deux rayons : sa longueur est $2R + R × x$.
- L’aiguille des minutes fait un tour, $2π$ radians, en 60 minutes.

## Une roue qui roule

plan: 9 3 | line: 0,2 9,2 | round: 1,1 1 | round: 7.283,1 1 | point: 1,2 n A | point: 7.283,2 n A | arrow: 1,2.6 7.283,2.6 | label: 4.14,2.6 s un tour : 2πR

La roue roule sans glisser : en un tour, elle avance de la longueur de son contour, $2πR$. Le point $A$ touche de nouveau le sol.

Si elle tourne de $x$ radians, elle avance de $R × x$. Après plusieurs tours, on les ajoute tous : l’angle *dépasse* $2π$. Par exemple, 3 tours mesurent $3 × 2π = 6π$ radians, environ 18,8.

## Examples

| Exemple | Explication |
|---|---|
| 150 degrés | $150 × π/180 = 5π/6$ |
| $3π/4$ radians | $3/4 × 180 = 135$ degrés |
| rayon 6, angle $π/3$ | $L = 6 × π/3 = 2π$ |
| rayon 2, arc de longueur 5 | $x = 5/2$ radians |
| roue de rayon 0,5 m, trajet de 10 m | $x = 10/0,5 = 20$ radians, soit un peu plus de 3 tours |

## Trap

La formule $L = R × x$ n’est vraie qu’en radians. Si l’angle est en degrés, on le convertit d’abord.
