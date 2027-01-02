---
id: su-dem-8
level: defis
extra: oui
skill: su-dem
sheet: somme-cubes
---

# La somme des cubes

## Statement

On note $T_k = 1 + 2 + ⋯ + k = k(k + 1)/2$ pour $k ≥ 1$, et $T_0 = 0$. Montrer que $1^3 + 2^3 + ⋯ + n^3 = T_n^2$.

## Steps

1. Soit $k ≥ 1$. On factorise une différence de deux carrés : $T_k^2 - T_(k-1)^2 = (T_k - T_(k-1))(T_k + T_(k-1))$.
2. On calcule chaque facteur : $T_k - T_(k-1) = k$, et $T_k + T_(k-1) = k(k + 1)/2 + k(k - 1)/2 = k^2$.
3. On remplace : $T_k^2 - T_(k-1)^2 = k × k^2 = k^3$.
4. On écrit cette égalité pour $k = 1$, $k = 2$, …, $k = n$, et on les ajoute toutes.
5. À gauche, presque tout s’élimine : il reste $T_n^2 - T_0^2$. À droite, on obtient $1^3 + 2^3 + ⋯ + n^3$.
6. Comme $T_0 = 0$, on conclut : $1^3 + 2^3 + ⋯ + n^3 = T_n^2$.

## Extra

- Le carré d’une somme est la somme des carrés : $T_n^2 = 1^2 + 2^2 + ⋯ + n^2$.

## Comment

L’étape en trop est fausse : $(1 + 2)^2 = 9$, alors que $1^2 + 2^2 = 5$.
