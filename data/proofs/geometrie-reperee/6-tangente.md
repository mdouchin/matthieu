---
id: gr-dem-6
level: defis
skill: gr-dem
sheet: gr-tangente
---

# La tangente ne touche le cercle qu’une fois

## Statement

$A$ est un point d’un cercle de centre $Ω$ et de rayon $r$. Montrer que la perpendiculaire à $(ΩA)$ passant par $A$ n’a que $A$ en commun avec le cercle.

## Steps

1. Soit $M$ un point de cette perpendiculaire, différent de $A$.
2. L’angle en $A$ est droit : $vec(ΩA) • vec(AM) = 0$.
3. Donc $ΩM^2 = norm(vec(ΩA) + vec(AM))^2 = ΩA^2 + AM^2$.
4. Or $ΩA = r$ et $AM^2 > 0$, donc $ΩM^2 > r^2$.
5. Donc $ΩM > r$ : le point $M$ n’est pas sur le cercle.
6. Le seul point commun est donc $A$.

## Extra

- Le triangle $ΩAM$ est isocèle en $Ω$, donc $ΩM = r$.

## Comment

On choisit un point $M$ quelconque, différent de $A$, et on montre qu’il ne convient pas : il ne reste que $A$.
