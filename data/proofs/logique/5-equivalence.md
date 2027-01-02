---
id: lo-dem-5
level: defis
skill: lo-dem
sheet: lo-implication
---

# Multiple de 6, pair et multiple de 3

## Statement

Montrer qu’un entier naturel $n$ est un multiple de 6 si et seulement s’il est pair et multiple de 3. On commence par l’implication directe.

## Steps

1. Implication directe : supposons que $n = 6k$, avec $k$ entier.
2. Alors $n = 2(3k)$ et $n = 3(2k)$ : $n$ est pair, et c’est un multiple de 3.
3. Réciproque : supposons que $n$ est pair, et que $n = 3j$, avec $j$ entier.
4. Si $j$ était impair, $3j$ serait un produit de deux nombres impairs, donc impair. Or $n$ est pair.
5. Donc $j$ est pair : $j = 2i$, avec $i$ entier.
6. Alors $n = 3 × 2i = 6i$ : $n$ est un multiple de 6.

## Extra

- Réciproque : supposons que $n$ est un multiple de 6, et que $n = 2j$.

## Comment

Pour montrer « si et seulement si », il faut deux preuves : une par sens.
