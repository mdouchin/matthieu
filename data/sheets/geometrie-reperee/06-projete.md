---
id: gr-projete
level: methodes
skills: gr-prj
preview: frame: -1..5 -1..5 | line: -1,1/2 5,7/2 | dash: 1,4 2,2 | right: 2,2 1,4 4,3 | point: 1,4 n A | point: 2,2 s H
---

# Le projeté orthogonal d’un point sur une droite

> Vous êtes dans un champ, et une route droite passe au loin. Vers quel point de la route aller pour marcher le moins possible ?

Le *projeté orthogonal* de $A$ sur une droite $d$ est le point $H$ de $d$ tel que $(AH)$ soit perpendiculaire à $d$. C’est le point de la droite le plus proche de $A$.

frame: -2..6 -1..5 | line: -2,0 6,4 | dash: 1,4 2,2 | dash: 1,4 4,3 | right: 2,2 1,4 4,3 | point: 1,4 n A | point: 2,2 s H | point: 4,3 s M | label: 6,4 n d

Ici, le chemin de $A$ à $H$ est plus court que celui de $A$ à $M$, et que tout autre chemin vers la droite.

## La méthode

On cherche $H$ comme l’intersection de deux droites. Exemple avec $A(1 ; 4)$ et $d$ d’équation $x - 2y + 2 = 0$.

- On écrit la perpendiculaire à $d$ qui passe par $A$. Un vecteur normal à $d$ est $(1 ; -2)$, donc elle s’écrit $2x + y + c = 0$.
- Elle passe par $A$ : $2 + 4 + c = 0$, donc $c = -6$.
- On résout le système $x - 2y + 2 = 0$ et $2x + y - 6 = 0$.
- $y = 6 - 2x$, donc $x - 2(6 - 2x) + 2 = 0$, soit $5x - 10 = 0$ et $x = 2$. Puis $y = 2$.

Le projeté est $H(2 ; 2)$.

## Une autre méthode, avec un nombre t

Le vecteur $vec(AH)$ est colinéaire au vecteur normal : $vec(AH) = t vec(n)$. Donc $H(1 + t ; 4 - 2t)$.

On écrit que $H$ est sur $d$ : $1 + t - 2(4 - 2t) + 2 = 0$, soit $5t - 5 = 0$ et $t = 1$. On retrouve $H(2 ; 2)$. Cette méthode est souvent plus rapide.

## La distance d’un point à une droite

C’est la longueur $AH$. On la calcule avec $AH = √((x_H - x_A)^2 + (y_H - y_A)^2)$.

Ici, $vec(AH)(1 ; -2)$, donc $AH = √(1 + 4) = √5$.

## Des cas simples

- Sur l’axe des abscisses, le projeté de $(3 ; 5)$ est $(3 ; 0)$.
- Sur la droite verticale $x = 2$, le projeté de $(7 ; 4)$ est $(2 ; 4)$.

## Le symétrique

Le symétrique $A'$ de $A$ par rapport à $d$ est de l’autre côté, à la même distance : $H$ est le milieu de $[AA']$. Donc $vec(AA') = 2vec(AH)$.

## Examples

| Exemple | Explication |
|---|---|
| $A(4 ; 0)$ et $x - y = 0$ | perpendiculaire $x + y - 4 = 0$, donc $H(2 ; 2)$ |
| $A(1 ; 4)$ et $H(2 ; 2)$ | $A'(1 + 2 × 1 ; 4 + 2 × (-2))$, soit $A'(3 ; 0)$ |
| $A(0 ; 0)$ et $H(3 ; 4)$ | distance $√(9 + 16) = 5$ |

## Trap

$H$ doit vérifier *deux* conditions : être sur $d$, et donner un vecteur $vec(AH)$ normal à $d$. Vérifiez les deux à la fin.
