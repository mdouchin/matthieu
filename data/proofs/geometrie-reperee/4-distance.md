---
id: gr-dem-4
level: methodes
skill: gr-dem
sheet: gr-projete
---

# Le projeté est le point le plus proche

## Statement

$H$ est le projeté orthogonal de $A$ sur une droite $d$. Montrer que, pour tout point $M$ de $d$ différent de $H$, on a $AM > AH$.

## Steps

1. Soit $M$ un point de $d$ différent de $H$.
2. $(AH)$ est perpendiculaire à $d$, donc à $(HM)$ : $vec(AH) • vec(HM) = 0$.
3. Relation de Chasles : $AM^2 = norm(vec(AH) + vec(HM))^2 = AH^2 + 2 vec(AH) • vec(HM) + HM^2$.
4. Le produit scalaire est nul : $AM^2 = AH^2 + HM^2$.
5. $M ≠ H$, donc $HM^2 > 0$ et $AM^2 > AH^2$.
6. Ces longueurs sont positives : $AM > AH$.

## Extra

- Le triangle $AHM$ est isocèle en $H$, donc $AH = HM$.

## Comment

Cette démonstration marche aussi quand $A$ est sur $d$ : alors $H$ et $A$ sont confondus, et $AH = 0$.
