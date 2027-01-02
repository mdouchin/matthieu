---
id: gr-tangente
level: methodes
skills: gr-tan
preview: frame: -1..6 -1..6 | round: 2,2 2.236 | line: 2,2 3,4 | line: 0,11/2 6,5/2 | right: 3,4 2,2 5,3 | point: 2,2 s Ω | point: 3,4 n A
---

# Cercle de diamètre [AB], tangente à un cercle

> Un cercle cache des angles droits : entre un rayon et la tangente, ou face à un diamètre. Et un angle droit se traduit par un calcul simple.

Deux situations où un angle droit donne l’équation : le cercle de diamètre $[AB]$, et la tangente à un cercle. Dans les deux cas, on écrit qu’un produit scalaire est nul.

frame: -1..6 -1..6 | round: 2,2 2.236 | line: 0,1 4,3 | line: 0,1 3,4 4,3 | right: 3,4 0,1 4,3 | point: 0,1 nw A | point: 4,3 e B | point: 3,4 n M | point: 2,2 s Ω

Tout point $M$ du *cercle de diamètre* $[AB]$ voit ce segment sous un angle droit : $vec(MA) • vec(MB) = 0$.

frame: -1..6 -1..6 | round: 2,2 2.236 | line: 2,2 3,4 | line: -1,6 6,5/2 | right: 3,4 2,2 5,3 | point: 2,2 s Ω | point: 3,4 n A | label: 5,3 n T

La *tangente* en $A$ touche le cercle en ce seul point. Elle est perpendiculaire au rayon $[ΩA]$.

## Cercle de diamètre [AB]

Première méthode : le centre est le milieu de $[AB]$, et le rayon est la moitié de $AB$. Avec $A(0 ; 1)$ et $B(4 ; 3)$ :

- centre $Ω(2 ; 2)$ ;
- $r^2 = ΩA^2 = (0 - 2)^2 + (1 - 2)^2 = 5$ ;
- équation $(x - 2)^2 + (y - 2)^2 = 5$.

Seconde méthode : $vec(MA) • vec(MB) = 0$ s’écrit $(0 - x)(4 - x) + (1 - y)(3 - y) = 0$. On développe : $x^2 + y^2 - 4x - 4y + 3 = 0$. C’est la même équation, développée.

## Tangente en un point du cercle

La tangente en $A$ passe par $A$, et $vec(ΩA)$ lui est *normal*. On connaît un point et un vecteur normal : on sait écrire l’équation.

Avec $Ω(2 ; 2)$ et $A(3 ; 4)$ : $vec(ΩA)(1 ; 2)$, donc $x + 2y + c = 0$. Le point $A$ donne $3 + 8 + c = 0$, donc $c = -11$. La tangente est $x + 2y - 11 = 0$.

## Une droite et un cercle

On compare la distance du centre à la droite, notée $ΩH$, avec le rayon.

| Distance | La droite et le cercle |
|---|---|
| $ΩH < r$ | se coupent en deux points |
| $ΩH = r$ | se touchent en un point : la droite est tangente |
| $ΩH > r$ | ne se coupent pas |

## Examples

| Exemple | Explication |
|---|---|
| diamètre $[AB]$, $A(1 ; 0)$ et $B(5 ; 0)$ | centre $(3 ; 0)$, rayon 2 : $(x - 3)^2 + y^2 = 4$ |
| $x^2 + y^2 = 25$, tangente en $A(3 ; 4)$ | $3x + 4y + c = 0$ et $9 + 16 + c = 0$ : $3x + 4y - 25 = 0$ |
| centre $(1 ; 5)$, rayon 3, droite $y = 2$ | distance $5 - 2 = 3$ : tangente |

## Trap

Dans $[AB]$, $AB$ est le *diamètre* : on le divise par 2 avant de prendre le carré. Et pour la tangente, $vec(ΩA)$ est normal, pas directeur.
