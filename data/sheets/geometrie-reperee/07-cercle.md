---
id: gr-cercle
level: bases
skills: gr-cer, gr-lec
preview: $(x - a)^2 + (y - b)^2 = r^2$
---

# L’équation d’un cercle

> Avec un compas, tous les points tracés sont à la même distance de la pointe. Or une distance se calcule avec des coordonnées : on peut donc traduire ce geste par une équation.

Un cercle est l’ensemble des points à la même distance de son centre. Le cercle de centre $Ω(a ; b)$ et de rayon $r$ a pour équation $(x - a)^2 + (y - b)^2 = r^2$.

frame: -1..8 -1..6 | round: 4,3 5/2 | line: 4,3 6,9/2 | dash: 4,3 6,3 6,9/2 | right: 6,3 4,3 6,9/2 | point: 4,3 w Ω | point: 6,9/2 ne M | label: 5,15/4 n r | label: 5,3 s x - a | label: 29/4,15/4 c y - b

Entre $Ω$ et $M(x ; y)$, on avance de $x - a$ et on monte de $y - b$. C’est un triangle rectangle : le théorème de Pythagore donne l’équation.

## Écrire l’équation

On remplace $a$, $b$ et $r$. Pour le centre $(3 ; -2)$ et le rayon 5 : $(x - 3)^2 + (y - (-2))^2 = 5^2$, soit $(x - 3)^2 + (y + 2)^2 = 25$.

## Lire le centre et le rayon

Dans $(x + 1)^2 + (y - 4)^2 = 9$ :

- $x + 1 = x - (-1)$, donc l’abscisse du centre est $-1$ ;
- $y - 4$ donne l’ordonnée 4 ;
- $r^2 = 9$, donc $r = 3$.

Le centre est $(-1 ; 4)$, et le rayon est 3.

## Un point est-il sur le cercle ?

On calcule $(x - a)^2 + (y - b)^2$ avec les coordonnées du point, et on compare avec $r^2$.

| Résultat | Position du point |
|---|---|
| égal à $r^2$ | sur le cercle |
| plus petit que $r^2$ | à l’intérieur |
| plus grand que $r^2$ | à l’extérieur |

## Avec le centre et un point

Le rayon est la distance du centre au point. Centre $Ω(1 ; 2)$, passant par $A(4 ; 6)$ : $r^2 = (4 - 1)^2 + (6 - 2)^2 = 9 + 16 = 25$. L’équation est $(x - 1)^2 + (y - 2)^2 = 25$. Le calcul de $r$ est inutile : $r^2$ suffit.

## Avec un axe

Sur l’axe des abscisses, $y = 0$. Pour $(x - 1)^2 + (y - 2)^2 = 13$ : $(x - 1)^2 + 4 = 13$, donc $(x - 1)^2 = 9$. Ainsi $x - 1 = 3$ ou $x - 1 = -3$ : $x = 4$ ou $x = -2$.

Si l’on trouve un carré égal à un nombre négatif, le cercle ne coupe pas l’axe.

## Examples

| Exemple | Explication |
|---|---|
| centre $(0 ; 0)$, rayon 2 | $x^2 + y^2 = 4$ |
| centre $(-3 ; 1)$, rayon $√5$ | $(x + 3)^2 + (y - 1)^2 = 5$ |
| $(x - 2)^2 + y^2 = 7$ | centre $(2 ; 0)$, rayon $√7$ |
| $A(5 ; 3)$ et $(x - 2)^2 + (y + 1)^2 = 25$ | $3^2 + 4^2 = 25$ : $A$ est sur le cercle |

## Trap

Le signe change : $(x + 1)^2$ donne l’abscisse $-1$. Et le nombre de droite est $r^2$, pas $r$ : avec 9, le rayon est 3.
