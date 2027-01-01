---
id: su-dem-4
level: methodes
skill: su-dem
sheet: somme-geometrique
---

# La somme des puissances de q

## Statement

Soit $q ≠ 1$. Montrer que $1 + q + q^2 + ⋯ + q^n = (1 - q^(n+1))/(1 - q)$.

## Steps

1. On note $S = 1 + q + q^2 + ⋯ + q^n$.
2. On multiplie par $q$ : $qS = q + q^2 + ⋯ + q^(n+1)$.
3. On soustrait. Les termes de $q$ à $q^n$ s’éliminent : $S - qS = 1 - q^(n+1)$.
4. On met $S$ en facteur : $(1 - q)S = 1 - q^(n+1)$.
5. Comme $q ≠ 1$, on peut diviser par $1 - q$ : $S = (1 - q^(n+1))/(1 - q)$.

## Extra

- On soustrait, et tous les termes s’éliminent : $S - qS = 0$.

## Comment

Deux termes restent : le premier de $S$, et le dernier de $qS$. Cette démonstration est au programme.
