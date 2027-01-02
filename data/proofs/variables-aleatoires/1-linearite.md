---
id: al-dem-1
level: bases
skill: al-dem
sheet: al-linearite
---

# La linéarité de l’espérance

## Statement

$X$ prend les valeurs $x_1$, $x_2$ et $x_3$, avec les probabilités $p_1$, $p_2$ et $p_3$. Montrer que $E(aX + b) = aE(X) + b$.

## Steps

1. $aX + b$ prend les valeurs $ax_1 + b$, $ax_2 + b$ et $ax_3 + b$, avec les mêmes probabilités.
2. Par définition, $E(aX + b) = p_1(ax_1 + b) + p_2(ax_2 + b) + p_3(ax_3 + b)$.
3. On développe, puis on regroupe : $E(aX + b) = a(p_1x_1 + p_2x_2 + p_3x_3) + b(p_1 + p_2 + p_3)$.
4. Or $p_1x_1 + p_2x_2 + p_3x_3 = E(X)$, et $p_1 + p_2 + p_3 = 1$.
5. Donc $E(aX + b) = aE(X) + b$.

## Extra

- Or $p_1 + p_2 + p_3 = 3$, car il y a trois valeurs.

## Comment

Avec plus de trois valeurs, la démonstration est la même. Le nombre $b$ sort seul parce que la somme des probabilités vaut 1.
