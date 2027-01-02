---
id: ps-dem-5
level: defis
skill: ps-dem
sheet: ps-methodes
---

# La longueur d’une médiane

## Statement

$M$ est le milieu du côté $[BC]$ d’un triangle $ABC$. Montrer que $AB^2 + AC^2 = 2AM^2 + BC^2/2$.

## Steps

1. Relation de Chasles : $vec(AB) = vec(AM) + vec(MB)$ et $vec(AC) = vec(AM) + vec(MC)$.
2. $M$ est le milieu de $[BC]$ : $vec(MC) = -vec(MB)$, donc $vec(AC) = vec(AM) - vec(MB)$.
3. On développe : $AB^2 = AM^2 + 2 vec(AM) • vec(MB) + MB^2$ et $AC^2 = AM^2 - 2 vec(AM) • vec(MB) + MB^2$.
4. On ajoute : les produits scalaires s’éliminent, et $AB^2 + AC^2 = 2AM^2 + 2MB^2$.
5. $MB = BC/2$, donc $2MB^2 = BC^2/2$, et on obtient l’égalité voulue.

## Extra

- $(AM)$ est perpendiculaire à $(BC)$, donc $vec(AM) • vec(MB) = 0$.

## Comment

Une médiane n’est perpendiculaire au côté que si le triangle est isocèle. Ici, on n’en a pas besoin.
