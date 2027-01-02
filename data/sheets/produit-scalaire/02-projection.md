---
id: ps-projection
level: bases
skills: ps-pro
preview: $vec(AB) • vec(AC) = AB × AH$
---

# Le produit scalaire, avec un projeté

> On ne connaît pas toujours l’angle entre deux vecteurs. Avec un angle droit bien placé, des longueurs suffisent.

On projette $C$ sur la droite $(AB)$ : le point $H$ est le pied de la perpendiculaire. Si $H$ est du même côté que $B$, alors $vec(AB) • vec(AC) = AB × AH$. S’il est de l’autre côté de $A$, c’est $-AB × AH$.

plan: 9 5 | arrow: 0,5 8,5 | arrow: 0,5 5,0 | dash: 5,0 5,5 | right: 5,5 5,0 0,5 | label: 0,5 s A | label: 8,5 s B | label: 5,0 n C | label: 5,5 s H

Ici, $H$ et $B$ sont du même côté de $A$ : le produit scalaire est positif.

plan: 9 5 | arrow: 4,5 9,5 | arrow: 4,5 0,0 | dash: 0,0 0,5 4,5 | right: 0,5 0,0 4,5 | label: 4,5 s A | label: 9,5 s B | label: 0,0 n C | label: 0,5 s H

Ici, $H$ et $B$ sont de part et d’autre de $A$ : il est négatif.

Seule compte l’*ombre* de $vec(AC)$ sur la droite $(AB)$. La hauteur $CH$ n’a aucun effet.

## La méthode

- On choisit le vecteur sur lequel on projette : le plus pratique est un côté de la figure.
- On abaisse la perpendiculaire pour trouver $H$. Dans un rectangle ou un triangle rectangle, $H$ est souvent un sommet.
- On multiplie les deux longueurs, puis on regarde le sens.

Dans un rectangle $ABCD$, le projeté de $C$ sur $(AB)$ est $B$ : $vec(AB) • vec(AC) = AB × AB = AB^2$.

Dans un triangle isocèle en $A$, le projeté de $A$ sur $(BC)$ est le milieu de $[BC]$.

## Retrouver une longueur

Si l’on connaît le produit scalaire et $AB$, on trouve $AH$ avec une division : $AH = (vec(AB) • vec(AC))/(AB)$ si le résultat est positif.

## Deux points à projeter

Pour $vec(AB) • vec(CD)$, on projette $C$ en $K$ et $D$ en $L$ sur la droite $(AB)$. On a $vec(AB) • vec(CD) = vec(AB) • vec(KL)$, c’est-à-dire $AB × KL$ si $vec(KL)$ a le sens de $vec(AB)$, et $-AB × KL$ sinon.

## Examples

| Exemple | Explication |
|---|---|
| $AB = 6$, $AH = 4$, même côté | $vec(AB) • vec(AC) = 6 × 4 = 24$ |
| $AB = 6$, $AH = 2$, côté opposé | $vec(AB) • vec(AC) = -6 × 2 = -12$ |
| rectangle avec $AB = 5$ et $AD = 3$ | $vec(AB) • vec(AC) = 5^2 = 25$ |
| $vec(AB) • vec(AC) = 20$ et $AB = 5$ | $AH = 20/5 = 4$ |

## Trap

On multiplie $AB$ par $AH$, pas par $AC$. Et on n’oublie pas le signe moins quand $H$ et $B$ sont de part et d’autre de $A$.
