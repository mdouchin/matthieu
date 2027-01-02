---
id: gr-intersection
level: methodes
skills: gr-sec
preview: frame: -1..5 -1..5 | line: -1,0 4,5 | line: 1,5 4,-1 | point: 2,3 e I
---

# Le point d’intersection de deux droites

> Deux routes droites se croisent : à quel endroit exactement ? Un dessin donne une réponse approchée. Un calcul donne la réponse exacte.

Le point d’intersection est sur les deux droites : ses coordonnées vérifient les deux équations à la fois. On résout donc un *système*.

frame: -2..6 -1..6 | line: -2,-1 5,6 | line: 1/2,6 4,-1 | point: 2,3 e I | label: 4,5 w d | label: 3,1 e d'

Ici, $d$ a pour équation $x - y + 1 = 0$, et $d'$ a pour équation $2x + y - 7 = 0$. Elles se coupent en $I(2 ; 3)$. On vérifie : $2 - 3 + 1 = 0$ et $2 × 2 + 3 - 7 = 0$.

## Par substitution

On isole une lettre dans une équation, puis on remplace dans l’autre.

- $x - y + 1 = 0$ donne $y = x + 1$.
- On remplace $y$ dans $2x + y - 7 = 0$ : $2x + (x + 1) - 7 = 0$.
- $3x - 6 = 0$, donc $x = 2$.
- $y = x + 1 = 3$. Le point est $I(2 ; 3)$.

## Par combinaison

On multiplie les équations pour qu’une lettre s’élimine quand on les ajoute.

Pour $2x + 3y = 12$ et $3x - 2y = 5$, on multiplie la première par 2 et la seconde par 3 : $4x + 6y = 24$ et $9x - 6y = 15$. On ajoute : $13x = 39$, donc $x = 3$. Puis $6 + 3y = 12$, donc $y = 2$.

## Avec un axe

- Sur l’axe des abscisses, $y = 0$.
- Sur l’axe des ordonnées, $x = 0$.

La droite $2x + y - 7 = 0$ coupe l’axe des abscisses quand $2x = 7$ : en $(7/2 ; 0)$.

## Combien de points ?

On regarde d’abord les vecteurs normaux.

- S’ils ne sont pas colinéaires, il y a *un seul* point d’intersection.
- S’ils sont colinéaires, les droites sont parallèles : aucun point, ou tous si elles sont confondues.

## Examples

| Exemple | Explication |
|---|---|
| $y = 2x$ et $x + y - 6 = 0$ | $x + 2x = 6$, donc $x = 2$ et $y = 4$ |
| $x = 3$ et $2x - y + 1 = 0$ | $6 - y + 1 = 0$, donc $y = 7$ : $(3 ; 7)$ |
| $x + y = 5$ et $x - y = 1$ | on ajoute : $2x = 6$, donc $x = 3$ et $y = 2$ |

## Trap

Quand on remplace, on garde des parenthèses : $2x - (x + 1)$ vaut $2x - x - 1$. Et on vérifie le point dans les *deux* équations.
