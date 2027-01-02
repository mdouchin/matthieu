---
id: ps-normes
level: methodes
skills: ps-nor
preview: $norm(vec(u) + vec(v))^2 = norm(vec(u))^2 + 2 vec(u) • vec(v) + norm(vec(v))^2$
---

# Le produit scalaire, avec des longueurs

> Dans un triangle, on connaît parfois les trois longueurs, mais aucun angle et aucune coordonnée. Peut-on quand même calculer un produit scalaire ?

On développe le carré d’une norme comme une identité remarquable : $norm(vec(u) + vec(v))^2 = norm(vec(u))^2 + 2 vec(u) • vec(v) + norm(vec(v))^2$. Si l’on connaît les trois longueurs, on en tire le produit scalaire.

plan: 9 4 | arrow: 0,4 6,4 | force: 0,4 3,0 | dash: 3,0 9,0 6,4 | arrow: 0,4 9,0 | label: 3,4 s vec u | label: 3/2,2 nw vec v | label: 5,7/4 se somme

La somme $vec(u) + vec(v)$ est une diagonale du parallélogramme. L’autre diagonale est $vec(u) - vec(v)$.

| Développement | Produit scalaire |
|---|---|
| $norm(vec(u) + vec(v))^2 = norm(vec(u))^2 + 2 vec(u) • vec(v) + norm(vec(v))^2$ | $1/2(norm(vec(u) + vec(v))^2 - norm(vec(u))^2 - norm(vec(v))^2)$ |
| $norm(vec(u) - vec(v))^2 = norm(vec(u))^2 - 2 vec(u) • vec(v) + norm(vec(v))^2$ | $1/2(norm(vec(u))^2 + norm(vec(v))^2 - norm(vec(u) - vec(v))^2)$ |

## Dans un triangle

Comme $vec(BC) = vec(AC) - vec(AB)$, les trois côtés suffisent : $vec(AB) • vec(AC) = 1/2(AB^2 + AC^2 - BC^2)$.

On soustrait le côté *opposé* au point de départ $A$. Pour $vec(BA) • vec(BC)$, on soustrait donc $AC^2$.

## Dans un parallélogramme

Dans $ABCD$, la diagonale est $vec(AC) = vec(AB) + vec(AD)$, et l’autre est $vec(DB) = vec(AB) - vec(AD)$. En ajoutant les deux développements, les produits scalaires s’éliminent : $AC^2 + BD^2 = 2(AB^2 + AD^2)$.

## Avec des coefficients

On développe de la même façon : $norm(2vec(u) - 3vec(v))^2 = 4norm(vec(u))^2 - 12 vec(u) • vec(v) + 9norm(vec(v))^2$.

## Examples

| Exemple | Explication |
|---|---|
| normes 3 et 4, $vec(u) • vec(v) = 5$ | $norm(vec(u) + vec(v))^2 = 9 + 10 + 16 = 35$ |
| normes 3 et 4, $norm(vec(u) + vec(v)) = 6$ | $vec(u) • vec(v) = 1/2(36 - 9 - 16) = 11/2$ |
| $AB = 5$, $AC = 6$ et $BC = 7$ | $vec(AB) • vec(AC) = 1/2(25 + 36 - 49) = 6$ |
| parallélogramme, $AB = 4$, $AD = 3$, $AC = 6$ | $BD^2 = 2(16 + 9) - 36 = 14$ |

## Trap

$norm(vec(u) + vec(v))$ n’est pas $norm(vec(u)) + norm(vec(v))$ : le plus court chemin est la ligne droite. On développe le *carré* de la norme, sans oublier le double produit.
