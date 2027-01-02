---
id: somme-cubes
level: defis
extra: oui
skills:
preview: $1^3 + 2^3 + ⋯ + n^3$
---

# Pour aller plus loin : la somme des cubes

> On connaît la somme des premiers entiers. Et celle de leurs cubes ? On essaie : $1^3 = 1$, puis $1^3 + 2^3 = 9$, puis $1^3 + 2^3 + 3^3 = 36$. On trouve chaque fois un carré : ceux de 1, de 3 et de 6. Est-ce un hasard ?

La somme des $n$ premiers cubes est le *carré* de la somme des $n$ premiers entiers : $1^3 + 2^3 + ⋯ + n^3 = (1 + 2 + ⋯ + n)^2$. C’est un approfondissement, il n’est pas exigible.

plan: 6 6 | zone: 1,0 3,0 3,3 0,3 0,1 1,1 | shape: 0,0 6,0 6,6 0,6 | line: 3,0 3,3 0,3 | line: 1,0 1,1 0,1 | label: 1/2,1/2 c 1 | label: 2,2 c 8 | label: 9/2,9/2 c 27 | label: 1/2,0 n 1 | label: 2,0 n 2 | label: 9/2,0 n 3

Le grand carré a pour côté $1 + 2 + 3 = 6$, donc pour aire 36. On le découpe en un petit carré et deux bandes, de largeurs 2 et 3. Leurs aires sont 1, 8 et 27 : ce sont les cubes de 1, de 2 et de 3.

## La formule

Comme $1 + 2 + ⋯ + n = n(n + 1)/2$, on obtient :

$1^3 + 2^3 + ⋯ + n^3 = (n(n + 1)/2)^2 = n^2(n + 1)^2/4$

## Pourquoi chaque bande est un cube

On note $T_k = 1 + 2 + ⋯ + k$. La bande de largeur $k$ est un carré de côté $T_k$, moins un carré de côté $T_(k-1)$. Son aire est une différence de deux carrés :

$T_k^2 - T_(k-1)^2 = (T_k - T_(k-1))(T_k + T_(k-1))$

- On passe de $T_(k-1)$ à $T_k$ en ajoutant $k$ : $T_k - T_(k-1) = k$.
- $T_k + T_(k-1) = k(k + 1)/2 + k(k - 1)/2 = k^2$.
- L’aire de la bande est donc $k × k^2 = k^3$.

## Examples

| Exemple | Explication |
|---|---|
| $1^3 + 2^3 + ⋯ + 5^3$ | $(5 × 6/2)^2 = 15^2 = 225$ |
| $1^3 + 2^3 + ⋯ + 10^3$ | $(10 × 11/2)^2 = 55^2 = 3025$ |
| $4^3 + 5^3 + ⋯ + 10^3$ | on enlève les trois premiers cubes : $3025 - 36 = 2989$ |
| $2^3 + 4^3 + 6^3$ | on met $2^3$ en facteur : $8 × (1^3 + 2^3 + 3^3) = 8 × 36 = 288$ |

## Trap

Ce n’est pas le *cube* de la somme : $1^3 + 2^3 + 3^3 = 36$, alors que $6^3 = 216$. Et la formule ne marche que pour les cubes : $1^2 + 2^2 = 5$ n’est pas un carré.
