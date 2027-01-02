---
id: ps-orthogonalite
level: bases
skills: ps-ort
preview: $vec(u) • vec(v) = 0$
---

# Vecteurs orthogonaux

> Comment prouver qu’un angle est droit, sans équerre ? Le cosinus d’un angle droit est nul : le produit scalaire l’est donc aussi. Voilà le signal que l’on cherche.

Deux vecteurs sont *orthogonaux* si et seulement si leur produit scalaire est *nul* : $vec(u) • vec(v) = 0$. C’est l’outil le plus rapide pour prouver un angle droit.

frame: -3..5 -1..5 | arrow: 0,0 4,2 | force: 0,0 -2,4 | right: 0,0 4,2 -2,4 | label: 4,2 n vec u | label: -2,4 e vec v

Ici, $vec(u)(4 ; 2)$ et $vec(v)(-2 ; 4)$ : $4 × (-2) + 2 × 4 = 0$. Les deux vecteurs sont orthogonaux.

## Prouver un angle droit

- On choisit les deux vecteurs : pour un triangle rectangle en $A$, ce sont $vec(AB)$ et $vec(AC)$.
- On calcule leur produit scalaire.
- S’il est nul, l’angle est droit. Sinon, il ne l’est pas.
- Pour deux droites perpendiculaires, on prend un vecteur sur chacune : $(AB)$ et $(CD)$ sont perpendiculaires si $vec(AB) • vec(CD) = 0$.

## Trouver un vecteur orthogonal

Le vecteur $(-b ; a)$ est toujours orthogonal à $(a ; b)$ : on échange les coordonnées, et on change *un* signe. En effet, $a × (-b) + b × a = 0$.

## Trouver une coordonnée

On écrit que le produit scalaire est nul, et on résout l’équation. Avec $vec(u)(x ; 3)$ et $vec(v)(2 ; -4)$ : $2x - 12 = 0$, donc $x = 6$.

L’équation peut être du second degré. Avec $vec(u)(x ; 2)$ et $vec(v)(x ; -8)$ : $x^2 - 16 = 0$, donc $x = 4$ ou $x = -4$. Si les racines ne se voient pas, on calcule $Δ$.

## Examples

| Exemple | Explication |
|---|---|
| $(3 ; -2)$ et $(4 ; 6)$ | $12 - 12 = 0$ : orthogonaux |
| $(3 ; -2)$ et $(2 ; 4)$ | $6 - 8 = -2$ : non orthogonaux |
| $A(0 ; 1)$, $B(2 ; 2)$, $C(-1 ; 3)$ | $vec(AB)(2 ; 1)$ et $vec(AC)(-1 ; 2)$ : produit nul, triangle rectangle en $A$ |
| $vec(u)(x ; 1)$ et $vec(v)(x - 5 ; 6)$ | $x^2 - 5x + 6 = 0$ : $x = 2$ ou $x = 3$ |

## Trap

$vec(BA) • vec(BC) = 0$ prouve un angle droit en $B$, pas en $A$ : c’est la lettre *commune*, au départ des deux vecteurs.
