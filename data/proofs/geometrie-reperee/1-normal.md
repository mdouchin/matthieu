---
id: gr-dem-1
level: bases
skill: gr-dem
sheet: gr-normal
---

# Le vecteur normal se lit dans l’équation

## Statement

La droite $d$ a pour équation $ax + by + c = 0$, avec $a$ et $b$ non tous les deux nuls. Montrer que $vec(n)(a ; b)$ est normal à $d$.

## Steps

1. Soient $A(x_A ; y_A)$ et $B(x_B ; y_B)$ deux points distincts de $d$.
2. Leurs coordonnées vérifient l’équation : $ax_A + by_A + c = 0$ et $ax_B + by_B + c = 0$.
3. On soustrait ces deux égalités : $a(x_B - x_A) + b(y_B - y_A) = 0$.
4. On reconnait un produit scalaire : $vec(n) • vec(AB) = 0$.
5. $vec(n)$ est orthogonal à $vec(AB)$, qui dirige $d$ : il est normal à $d$.

## Extra

- Les vecteurs $vec(n)$ et $vec(AB)$ sont donc colinéaires.

## Comment

En soustrayant, $c$ disparait : il ne joue aucun rôle dans la direction de la droite.
