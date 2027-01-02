---
id: somme-geometrique
level: methodes
skills: su-sge
preview: $1 + q + ⋯ + q^n = (1 - q^(n+1))/(1 - q)$
---

# Somme de termes d’une suite géométrique

> On met de côté 1 euro la première semaine, puis le double chaque semaine. Combien a-t-on en tout ? Additionner tous les termes serait long, mais il existe un raccourci.

Pour $q ≠ 1$, on a $1 + q + q^2 + ⋯ + q^n = (1 - q^(n+1))/(1 - q)$.

plan: 2 1 | zone: 0,0 1,0 1,1 0,1 | zone: 1,0 3/2,0 3/2,1 1,1 | zone: 3/2,0 2,0 2,1/2 3/2,1/2 | zone: 3/2,1/2 7/4,1/2 7/4,1 3/2,1 | gap: 7/4,1/2 2,1/2 2,1 7/4,1 | label: 1/2,1/2 c 1 | label: 5/4,1/2 c 1/2 | label: 7/4,1/4 c 1/4 | label: 13/8,3/4 c 1/8

Avec $q = 1/2$, chaque morceau est la moitié du précédent. La somme $1 + 1/2 + 1/4 + 1/8$ remplit presque un rectangle d’aire 2 : il manque seulement $1/8$.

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
