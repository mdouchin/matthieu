---
id: intersection
level: bases
skills: pb-arb
preview: $P(A ∩ B) = P(A) × P_A(B)$
---

# Probabilité d’une intersection

> Dans un lycée, 30 % des élèves viennent à vélo, et 80 % d’entre eux portent un casque. Quelle part des élèves vient à vélo *avec* un casque ? On prend 80 % de 30 %.

La probabilité d’un chemin est le *produit* des probabilités de ses branches : $P(A ∩ B) = P(A) × P_A(B)$.

tree: A* 0,3 [B* 0,8 ; ~B 0,2] ; ~A 0,7 [B 0,1 ; ~B 0,9]

Le chemin en gras donne $P(A ∩ B) = 0,3 × 0,8 = 0,24$.

- Avec trois niveaux, on multiplie les trois probabilités du chemin.
- La somme de tous les chemins de l’arbre vaut 1.
- En partant de $B$, on a aussi $P(A ∩ B) = P(B) × P_B(A)$.
- Une intersection n’est jamais plus probable que chacun des deux événements.

## Examples

| Exemple | Explication |
|---|---|
| $P(~A ∩ B)$ | $0,7 × 0,1 = 0,07$ |
| deux rouges sans remise, parmi 3 rouges et 2 bleues | $3/5 × 2/4 = 3/10$ |

## Trap

Le long d’un chemin, on multiplie, on n’additionne pas. Et on n’écrit pas $P(A) × P(B)$, sauf si $A$ et $B$ sont indépendants.
