---
id: ps-dem-4
level: bases
skill: ps-dem
sheet: ps-methodes
---

# Les diagonales d’un losange

## Statement

$ABCD$ est un losange. Montrer que ses diagonales $(AC)$ et $(BD)$ sont perpendiculaires.

## Steps

1. $ABCD$ est un parallélogramme : $vec(AC) = vec(AB) + vec(AD)$.
2. Relation de Chasles : $vec(BD) = vec(BA) + vec(AD) = vec(AD) - vec(AB)$.
3. On calcule le produit scalaire : $vec(AC) • vec(BD) = (vec(AD) + vec(AB)) • (vec(AD) - vec(AB))$.
4. Identité remarquable : $vec(AC) • vec(BD) = AD^2 - AB^2$.
5. Dans un losange, $AD = AB$ : ce nombre est nul, et les diagonales sont perpendiculaires.

## Extra

- Les diagonales se coupent en leur milieu, donc elles sont perpendiculaires.

## Order

- 1 2 3 4 5
- 2 1 3 4 5

## Comment

La réciproque est vraie aussi : un parallélogramme dont les diagonales sont perpendiculaires est un losange.
