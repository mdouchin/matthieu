---
id: ps-coordonnees
level: bases
skills: ps-coo, ps-lec
preview: $vec(u) • vec(v) = xx' + yy'$
---

# Le produit scalaire, avec les coordonnées

> On connaît souvent des vecteurs par leurs coordonnées, sans leur longueur ni leur angle. Peut-on calculer leur produit scalaire directement ?

Dans un repère orthonormé, si $vec(u)(x ; y)$ et $vec(v)(x' ; y')$, alors $vec(u) • vec(v) = xx' + yy'$. On multiplie les abscisses, on multiplie les ordonnées, et on ajoute.

frame: -1..6 -1..5 | arrow: 0,0 4,1 | force: 0,0 2,4 | label: 4,1 e vec u | label: 2,4 n vec v

Ici, $vec(u)(4 ; 1)$ et $vec(v)(2 ; 4)$ : $vec(u) • vec(v) = 4 × 2 + 1 × 4 = 12$.

## La norme

- $norm(vec(u))^2 = vec(u) • vec(u) = x^2 + y^2$, donc $norm(vec(u)) = √(x^2 + y^2)$.
- C’est le théorème de Pythagore, dans le repère.

## Avec des points

- Le vecteur $vec(AB)$ a pour coordonnées $(x_B - x_A ; y_B - y_A)$ : « arrivée moins départ ».
- On calcule d’abord les coordonnées des deux vecteurs, puis leur produit scalaire.

Exemple avec $A(1 ; 2)$, $B(4 ; 3)$ et $C(3 ; 6)$ : $vec(AB)(3 ; 1)$ et $vec(AC)(2 ; 4)$. Donc $vec(AB) • vec(AC) = 3 × 2 + 1 × 4 = 10$.

## Les vecteurs de la base

Les vecteurs $vec(i)$ et $vec(j)$ de la base sont orthogonaux et de norme 1. Les coordonnées de $vec(u)$ sont elles-mêmes des produits scalaires : $x = vec(u) • vec(i)$ et $y = vec(u) • vec(j)$.

## Examples

| Exemple | Explication |
|---|---|
| $vec(u)(2 ; -3)$ et $vec(v)(5 ; 4)$ | $2 × 5 + (-3) × 4 = -2$ |
| $vec(u)(-3 ; 4)$ | $norm(vec(u)) = √(9 + 16) = 5$ |
| $vec(u)(x ; 2)$ et $vec(v)(3 ; 1)$, produit 11 | $3x + 2 = 11$, donc $x = 3$ |
| $norm(vec(u)) = 5$ avec $vec(u)(x ; 3)$ | $x^2 + 9 = 25$, donc $x = 4$ ou $x = -4$ |

## Trap

On multiplie les coordonnées *de même rang* : $x$ avec $x'$, et $y$ avec $y'$. Et cette formule n’est vraie que dans un repère *orthonormé*.
