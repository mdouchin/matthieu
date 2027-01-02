---
id: totales
level: methodes
skills: pb-tot
preview: $P(B) = P(A ∩ B) + P(~A ∩ B)$
---

# Formule des probabilités totales

> On peut arriver en retard en bus, ou en retard à vélo. Pour connaître la probabilité d’être en retard, il faut compter *toutes* les façons de l’être.

Pour trouver $P(B)$, on *additionne tous les chemins* qui mènent à $B$ : $P(B) = P(A ∩ B) + P(~A ∩ B)$.

tree: A* 0,3 [B* 0,8 ; ~B 0,2] ; ~A* 0,7 [B* 0,1 ; ~B 0,9]

$P(B) = 0,3 × 0,8 + 0,7 × 0,1 = 0,24 + 0,07 = 0,31$

## Avec plus de deux cas

Des événements forment une *partition* de l’univers s’ils sont incompatibles deux à deux, et si leur réunion est tout l’univers. Par exemple, trois machines qui fabriquent toutes les pièces d’une usine.

Si $A$, $B$ et $C$ forment une partition, $P(D) = P(A ∩ D) + P(B ∩ D) + P(C ∩ D)$.

- On multiplie le long de chaque chemin, puis on additionne les chemins.
- On vérifie que le résultat est entre la plus petite et la plus grande des probabilités conditionnelles.

## Examples

| Exemple | Explication |
|---|---|
| $P(~B)$, sur l’arbre | $0,3 × 0,2 + 0,7 × 0,9 = 0,06 + 0,63 = 0,69$ |
| vérification | $0,31 + 0,69 = 1$ |

## Trap

$P(B)$ n’est pas $P_A(B) + P_~A(B)$, ni leur moyenne. Chaque nombre doit être multiplié par la probabilité de son point de départ.
