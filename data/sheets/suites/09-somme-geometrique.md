---
id: somme-geometrique
level: methodes
skills: su-sge
preview: $1 + q + ⋯ + q^n = (1 - q^(n+1))/(1 - q)$
---

# Somme de termes d’une suite géométrique

Pour $q ≠ 1$, on a $1 + q + q^2 + ⋯ + q^n = (1 - q^(n+1))/(1 - q)$.

L’idée : on multiplie la somme par $q$. Presque tous les termes sont les mêmes, et ils s’éliminent quand on soustrait.

## Pour toute suite géométrique

On met le premier terme en facteur. Avec $N$ termes, à partir de $a$ : $S = a × (1 - q^N)/(1 - q)$.

$N$ est le *nombre de termes*. De $u_0$ à $u_n$, il y en a $n + 1$ ; de $u_1$ à $u_n$, il y en a $n$.

## Quand q est plus grand que 1

On peut changer les deux signes, pour éviter les nombres négatifs : $(q^N - 1)/(q - 1)$.

## Examples

| Exemple | Explication |
|---|---|
| $1 + 2 + 2^2 + ⋯ + 2^9$ | 10 termes : $(2^10 - 1)/(2 - 1) = 1023$ |
| $1 + 1/2 + 1/4 + 1/8$ | $(1 - 1/16)/(1 - 1/2) = 15/16 × 2 = 15/8$ |
| $u_0 = 5$, $q = 3$, de $u_0$ à $u_3$ | $5 × (3^4 - 1)/(3 - 1) = 5 × 40 = 200$ |
| $3^2 + 3^3 + 3^4$ | premier terme 9, 3 termes : $9 × (3^3 - 1)/(3 - 1) = 9 × 13 = 117$ |
| $5 + 5 × 2 + ⋯ + 5 × 2^n$ | $5(2^(n+1) - 1)$ |

## Trap

L’exposant de la formule est le nombre de termes. Pour $1 + q + ⋯ + q^9$, c’est 10, et non 9.
