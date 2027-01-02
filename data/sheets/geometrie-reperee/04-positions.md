---
id: gr-positions
level: methodes
skills: gr-pos
preview: $vec(n) • vec(n') = 0$
---

# Droites parallèles, droites perpendiculaires

> Sur un dessin, deux droites semblent parallèles, ou perpendiculaires. Comment en être sûr, avec leurs équations seulement ?

Pour comparer deux droites, on compare leurs vecteurs normaux. S’ils sont colinéaires, les droites sont parallèles. S’ils sont orthogonaux, les droites sont perpendiculaires.

frame: -3..6 -2..5 | line: -3,-1/2 6,4 | line: -2,-2 6,2 | force: 0,1 -1,3 | force: 2,0 1,2 | label: -1,3 w vec n | label: 1,2 w vec n' | label: 5,7/2 n d | label: 5,3/2 s d'

Ici, les deux vecteurs normaux ont la même direction : $d$ et $d'$ sont *parallèles*.

frame: -3..6 -2..5 | line: -3,-1/2 6,4 | line: 1/2,5 4,-2 | force: 2,2 1,4 | arrow: 2,2 4,3 | right: 2,2 1,4 4,3 | label: 1,4 w vec n | label: 4,3 se vec n' | label: 5,7/2 n d | label: 7/2,-1 e d'

Ici, les deux vecteurs normaux font un angle droit : $d$ et $d'$ sont *perpendiculaires*.

## Les deux tests

On note $vec(n)(a ; b)$ et $vec(n')(a' ; b')$.

| Calcul | Conclusion |
|---|---|
| $ab' - ba' = 0$ | parallèles |
| $aa' + bb' = 0$ | perpendiculaires |
| aucun des deux | sécantes, sans angle droit |

Deux droites parallèles peuvent être *confondues* : leurs équations sont alors égales, à un facteur près.

## Écrire l’équation d’une parallèle

Une parallèle a le même vecteur normal : on garde $a$ et $b$, et on cherche le nouveau $c$.

La parallèle à $2x - 5y + 1 = 0$ passant par $A(3 ; 1)$ s’écrit $2x - 5y + c = 0$. Avec $A$ : $6 - 5 + c = 0$, donc $c = -1$. C’est $2x - 5y - 1 = 0$.

## Écrire l’équation d’une perpendiculaire

Le vecteur normal de $d$ *dirige* la perpendiculaire. On échange donc $a$ et $b$, et on change un signe.

La perpendiculaire à $2x - 5y + 1 = 0$ passant par $A(3 ; 1)$ s’écrit $5x + 2y + c = 0$. Avec $A$ : $15 + 2 + c = 0$, donc $c = -17$. C’est $5x + 2y - 17 = 0$.

## Avec des équations réduites

Pour $y = mx + p$ et $y = m'x + p'$ :

- parallèles si $m = m'$ ;
- perpendiculaires si $mm' = -1$.

En effet, les vecteurs normaux sont $(m ; -1)$ et $(m' ; -1)$ : leur produit scalaire vaut $mm' + 1$.

## Examples

| Exemple | Explication |
|---|---|
| $2x - y + 3 = 0$ et $4x - 2y + 1 = 0$ | $2 × (-2) - (-1) × 4 = 0$ : parallèles |
| $3x + 2y = 0$ et $4x - 6y + 5 = 0$ | $3 × 4 + 2 × (-6) = 0$ : perpendiculaires |
| $y = 2x + 1$ et $y = -1/2 x + 4$ | $2 × (-1/2) = -1$ : perpendiculaires |

## Trap

Pour une parallèle, seul $c$ change. Pour une perpendiculaire, échanger $a$ et $b$ ne suffit pas : il faut aussi changer *un* signe.
