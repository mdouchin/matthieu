---
id: ps-aller-plus-loin
level: defis
extra: oui
skills: ps-dem
preview: $a/sin(A) = b/sin(B) = c/sin(C)$
---

# Pour aller plus loin : hauteurs, médianes, sinus

> Sur un dessin, les trois hauteurs d’un triangle semblent se couper au même point. Est-ce un hasard, ou est-ce toujours vrai ?

Le produit scalaire permet de démontrer de célèbres résultats sur les triangles : les trois hauteurs se coupent en un point, les trois médianes aussi. C’est un approfondissement, il n’est pas exigible.

plan: 9 6 | shape: 0,6 9,6 3,0 | dash: 3,0 3,6 | dash: 0,6 4.5,1.5 | dash: 9,6 1.8,2.4 | right: 3,6 3,0 9,6 | point: 3,3 e H | label: 0,6 w A | label: 9,6 e B | label: 3,0 n C

## Les hauteurs

Pour *tous* les points $A$, $B$, $C$ et $H$ du plan, on a l’égalité suivante : $vec(HA) • vec(BC) + vec(HB) • vec(CA) + vec(HC) • vec(AB) = 0$.

- Elle se prouve en développant : on écrit $vec(BC) = vec(HC) - vec(HB)$, et de même pour les autres. Tous les termes s’éliminent.
- Si $H$ est sur deux hauteurs, deux des trois produits sont nuls. Le troisième l’est donc aussi : $H$ est sur la troisième hauteur.

Le point $H$ s’appelle l’*orthocentre* du triangle.

## Les médianes

Le *centre de gravité* $G$ est le point tel que $vec(GA) + vec(GB) + vec(GC) = vec(0)$. Si $I$ est le milieu de $[BC]$, on a $vec(GB) + vec(GC) = 2vec(GI)$, donc $vec(GA) = -2vec(GI)$ : $G$ est sur la médiane $[AI]$, aux deux tiers à partir de $A$. On recommence pour les deux autres.

## La loi des sinus

Dans un triangle, on note $a$, $b$ et $c$ les côtés opposés aux angles $A$, $B$ et $C$. L’aire vaut $1/2 bc × sin(A)$, et aussi $1/2 ac × sin(B)$ et $1/2 ab × sin(C)$. On en tire $a/sin(A) = b/sin(B) = c/sin(C)$.

## Examples

| Exemple | Explication |
|---|---|
| $A = 30°$, $B = 45°$ et $a = 4$ | $b = 4 × sin(45°)/sin(30°) = 4√2$ |
| côtés 6 et 8, angle de $30°$ entre eux | aire $1/2 × 6 × 8 × 1/2 = 12$ |
| $AI = 9$ | $AG = 2/3 × 9 = 6$ |

## Trap

L’orthocentre peut être *en dehors* du triangle, quand un angle est obtus. Le centre de gravité, lui, est toujours à l’intérieur.
