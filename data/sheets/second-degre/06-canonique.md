---
id: canonique
level: methodes
skills: sd-can
preview: $a(x - α)^2 + β$
---

# La forme canonique

> Dans $x^2 - 6x + 5$, la lettre $x$ apparaît deux fois : difficile de voir la plus petite valeur. Si elle n’apparaissait qu’une fois, tout serait plus simple.

Dans la forme canonique $a(x - α)^2 + β$, la lettre $x$ n’est écrite qu’une fois. Le sommet de la parabole est $(α ; β)$, avec $α = -b/(2a)$ et $β = f(α)$.

plan: 10 10 | zone: 0,0 7,0 7,7 0,7 | zone: 7,0 10,0 10,7 7,7 | zone: 0,7 7,7 7,10 0,10 | gap: 7,7 10,7 10,10 7,10 | label: 7/2,7/2 c x² | label: 17/2,7/2 c 3x | label: 7/2,17/2 c 3x | label: 17/2,17/2 c 9 | label: 7/2,0 n x | label: 17/2,0 n 3 | label: 0,7/2 w x | label: 0,17/2 w 3

La partie colorée a pour aire $x^2 + 6x$. Il manque le coin, d’aire 9, pour faire un carré de côté $x + 3$ : $x^2 + 6x = (x + 3)^2 - 9$.

## Compléter le carré

- L’identité $(x + p)^2 = x^2 + 2px + p^2$ donne $x^2 + 2px = (x + p)^2 - p^2$.
- $p$ est la *moitié* du coefficient de $x$.
- On remplace dans l’expression, puis on réduit.

| étape | avec $x^2 + 6x + 2$ |
|---|---|
| la moitié de 6 | $p = 3$ |
| le début du carré | $x^2 + 6x = (x + 3)^2 - 9$ |
| on ajoute $c$ | $(x + 3)^2 - 9 + 2$ |
| on réduit | $(x + 3)^2 - 7$ |

## Quand a n’est pas égal à 1

- On met $a$ en facteur dans les deux premiers termes : $2x^2 - 12x + 5 = 2(x^2 - 6x) + 5$.
- On complète le carré dans la parenthèse : $2((x - 3)^2 - 9) + 5$.
- On développe et on réduit : $2(x - 3)^2 - 13$.

## Avec le sommet et un point

- Le sommet donne $α$ et $β$ ; les coordonnées de l’autre point donnent $a$.
- Sommet $(1 ; 2)$ et point $(3 ; 10)$ : $a(3 - 1)^2 + 2 = 10$, donc $a = 2$.

## Examples

| Exemple | Explication |
|---|---|
| $x^2 - 4x + 7 = (x - 2)^2 + 3$ | la moitié de $-4$ est $-2$, et $7 - 4 = 3$ |
| $x^2 + x = (x + 1/2)^2 - 1/4$ | la moitié de 1 est $1/2$ |
| $-x^2 + 2x + 3 = -(x - 1)^2 + 4$ | $-(x^2 - 2x) + 3$, puis $-((x - 1)^2 - 1) + 3$ |

## Trap

$(x + 3)^2 - 7$ a pour sommet $(-3 ; -7)$ : on lit $x - α$, donc $α = -3$.
