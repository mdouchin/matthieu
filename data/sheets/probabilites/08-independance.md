---
id: independance
level: methodes
skills: pb-ind
preview: $P(A ∩ B) = P(A) × P(B)$
---

# Événements indépendants

> Obtenir pile au premier lancer ne change rien au second. Mais si le ciel est gris, la pluie devient plus probable. Comment savoir, par le calcul, si une information change une probabilité ?

$A$ et $B$ sont indépendants si $P(A ∩ B) = P(A) × P(B)$. Autrement dit : savoir que l’un est réalisé *ne change pas* la probabilité de l’autre, $P_A(B) = P(B)$.

plan: 1 1 | shape: 0,0 1,0 1,1 0,1 | zone: 0,0 0.4,0 0.4,1 0,1 | zone: 0,0 1,0 1,1/2 0,1/2 | label: 0.2,0 n 0,4 | label: 0,1/4 w 0,5 | label: 0.2,1/4 c 0,2 | label: 0.2,3/4 c A | label: 0.7,1/4 c B

Le carré a pour aire 1. La bande $A$ a pour aire 0,4, et la bande $B$ 0,5. Leur partie commune a pour aire $0,4 × 0,5 = 0,2$ : c’est $P(A ∩ B)$.

| Pour prouver l’indépendance | On compare |
|---|---|
| avec des probabilités | $P(A ∩ B)$ et $P(A) × P(B)$ |
| avec un arbre | $P_A(B)$ et $P_~A(B)$ |
| avec un tableau | les proportions dans chaque ligne |

- Si l’énoncé dit que $A$ et $B$ sont indépendants, on a le droit de multiplier.
- Si $A$ et $B$ sont indépendants, alors $~A$ et $B$ le sont aussi, et $~A$ et $~B$ également.
- L’égalité doit être exacte : 0,24 et 0,25 ne suffisent pas.

## Examples

| Exemple | Explication |
|---|---|
| $P(A) = 0,5$, $P(B) = 0,4$, $P(A ∩ B) = 0,2$ | indépendants : $0,5 × 0,4 = 0,2$ |
| $P(A) = 0,5$, $P(B) = 0,4$, $P(A ∩ B) = 0,1$ | pas indépendants : $0,2 ≠ 0,1$ |
| un dé : « pair » et « multiple de 3 » | indépendants : $1/2 × 1/3 = 1/6$ |

## Trap

Indépendants ne veut pas dire incompatibles. Deux événements incompatibles, de probabilités non nulles, ne sont *jamais* indépendants.
