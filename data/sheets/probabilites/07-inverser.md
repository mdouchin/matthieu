---
id: inverser
level: methodes
skills: pb-inv
preview: $P_B(A) = P(A ∩ B)/P(B)$
---

# Remonter l’arbre

> Un test est positif chez presque tous les malades. Une personne au test positif est-elle presque sûrement malade ? Ce n’est pas la même question, et la réponse peut surprendre.

L’arbre donne $P_A(B)$. Pour trouver $P_B(A)$, dans l’autre sens, on divise *un chemin* par *tous les chemins* qui mènent à $B$ : $P_B(A) = P(A ∩ B)/P(B)$.

tree: A* 0,3 [B* 0,8 ; ~B 0,2] ; ~A 0,7 [B 0,1 ; ~B 0,9]

## La méthode

- On calcule $P(A ∩ B) = 0,3 × 0,8 = 0,24$.
- On calcule $P(B)$ avec la formule des probabilités totales : $0,24 + 0,07 = 0,31$.
- On divise : $P_B(A) = 0,24/0,31 = 24/31$, soit environ 0,77.

Ici, $P(A) = 0,3$, mais $P_B(A)$ est environ 0,77. Savoir que $B$ est réalisé rend $A$ beaucoup plus probable.

- Le mot « sachant » n’est pas toujours écrit : « la pièce a un défaut ; quelle est la probabilité qu’elle vienne de A ? » demande $P_D(A)$.

## Examples

| Exemple | Explication |
|---|---|
| test positif : est-on malade ? | on cherche $P_T(M)$, pas $P_M(T)$ |
| $P_~B(A)$, sur l’arbre | $0,06/0,69 = 2/23$ |

## Trap

Un test positif chez 95 % des malades ne veut pas dire « 95 % de risque d’être malade ». Si la maladie est rare, les fausses alertes sont plus nombreuses que les malades.
