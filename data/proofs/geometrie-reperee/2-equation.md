---
id: gr-dem-2
level: bases
skill: gr-dem
sheet: gr-equation
---

# Un point, un vecteur normal, une équation

## Statement

Une droite $d$ passe par $A(x_A ; y_A)$ et a pour vecteur normal $vec(n)(a ; b)$. Montrer qu’elle a une équation de la forme $ax + by + c = 0$.

## Steps

1. Soit $M(x ; y)$ un point du plan.
2. $M$ est sur $d$ si et seulement si $vec(AM)$ et $vec(n)$ sont orthogonaux, c’est-à-dire $vec(AM) • vec(n) = 0$.
3. Avec les coordonnées, cela s’écrit $a(x - x_A) + b(y - y_A) = 0$.
4. On développe : $ax + by - ax_A - by_A = 0$.
5. On pose $c = -ax_A - by_A$ : l’équation est $ax + by + c = 0$.

## Extra

- $M$ est sur $d$ si et seulement si $vec(AM)$ et $vec(n)$ sont colinéaires.

## Comment

L’expression « si et seulement si » compte : elle dit que tous les points de $d$ conviennent, et eux seuls.
