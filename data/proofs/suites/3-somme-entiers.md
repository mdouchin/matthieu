---
id: su-dem-3
level: methodes
skill: su-dem
sheet: somme-arithmetique
---

# La somme des entiers de 1 à n

## Statement

Soit $n$ un entier, $n ≥ 1$. Montrer que $1 + 2 + ⋯ + n = n(n + 1)/2$.

## Steps

1. On note $S = 1 + 2 + ⋯ + n$.
2. On écrit la même somme dans l’autre sens : $S = n + (n - 1) + ⋯ + 1$.
3. On ajoute les deux lignes, colonne par colonne. Chaque colonne vaut $n + 1$.
4. Il y a $n$ colonnes, donc $2S = n(n + 1)$.
5. On divise par 2 : $S = n(n + 1)/2$.

## Extra

- Il y a $n + 1$ colonnes, donc $2S = (n + 1)^2$.

## Comment

De 1 à $n$, il y a $n$ nombres : l’étape en trop en compte un de plus. Cette démonstration est au programme.
