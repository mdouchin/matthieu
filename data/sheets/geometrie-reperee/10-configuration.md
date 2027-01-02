---
id: gr-configuration
level: methodes
skills: gr-rep
preview: frame: -1..5 -1..5 | shape: 0,0 4,0 4,4 0,4 | line: 0,0 4,2 | line: 2,0 0,4 | label: 0,0 sw A
---

# Choisir un repère pour étudier une figure

> Certaines questions de géométrie demandent une astuce difficile à trouver. Avec des coordonnées, un calcul peut la remplacer. Encore faut-il bien placer le repère.

Un problème de géométrie sans coordonnées devient souvent un simple calcul si l’on choisit un bon repère. On place l’origine sur un angle droit, et les axes le long des côtés.

frame: -1..11 -1..6 | shape: 0,0 10,0 10,5 0,5 | line: 0,0 10,5 | dash: 10,0 8,4 | right: 8,4 0,0 10,0 | label: 0,0 nw A | label: 10,0 s B | label: 10,5 n C | label: 0,5 w D | point: 8,4 n H

Ici, $ABCD$ est un rectangle avec $AB = 10$ et $AD = 5$. L’origine est $A$, et les axes suivent $[AB]$ et $[AD]$. Tous les sommets ont alors des coordonnées simples : $B(10 ; 0)$, $C(10 ; 5)$ et $D(0 ; 5)$.

## La méthode

- On choisit un repère *orthonormé*, avec beaucoup de zéros.
- On écrit les coordonnées de chaque point de l’énoncé.
- On traduit la question : perpendiculaire, aligné, milieu, distance.
- On calcule, puis on revient à la figure pour conclure.

## Traduire la question

| On veut montrer | On calcule |
|---|---|
| deux droites perpendiculaires | un produit scalaire nul |
| trois points alignés | $xy' - yx' = 0$ avec $vec(AB)$ et $vec(AC)$ |
| un point sur une droite | ses coordonnées vérifient l’équation |
| un point sur un cercle | la distance au centre est $r$ |

## Un exemple complet

Dans le rectangle ci-dessus, $H$ est le projeté de $B$ sur la diagonale $(AC)$. Où est-il ?

- $vec(AC)(10 ; 5)$ est colinéaire à $(2 ; 1)$. La droite $(AC)$ a pour équation $x - 2y = 0$.
- La perpendiculaire passant par $B$ a pour vecteur normal $(2 ; 1)$ : $2x + y - 20 = 0$.
- On résout : $x = 2y$, donc $4y + y = 20$ et $y = 4$. Puis $x = 8$ : $H(8 ; 4)$.
- Donc $BH = √((8 - 10)^2 + 4^2) = √20 = 2√5$.

## Sans angle droit dans la figure

- Dans un triangle, on place l’origine au pied d’une hauteur : le côté est sur un axe, et le sommet sur l’autre.
- Dans un triangle isocèle ou équilatéral, on prend le milieu de la base.
- Dans un cercle, on prend le centre : l’équation devient $x^2 + y^2 = r^2$.

## Examples

| Exemple | Explication |
|---|---|
| carré de côté 4, centre du carré | milieu de $[AC]$ : $(2 ; 2)$ |
| carré de côté 4, diagonales | $vec(AC)(4 ; 4)$ et $vec(BD)(-4 ; 4)$ : $-16 + 16 = 0$, perpendiculaires |
| triangle équilatéral de côté 2 | $A(-1 ; 0)$, $B(1 ; 0)$ et $C(0 ; √3)$ |

## Trap

Le repère doit être *orthonormé* : des axes perpendiculaires, et la même unité sur les deux. Sinon, ni le produit scalaire ni les distances ne se calculent ainsi.
