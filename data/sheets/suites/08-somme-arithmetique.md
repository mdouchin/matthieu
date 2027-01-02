---
id: somme-arithmetique
level: methodes
skills: su-sar
preview: $1 + 2 + ⋯ + n = n(n + 1)/2$
---

# Somme de termes d’une suite arithmétique

> Combien font 1 + 2 + 3, et ainsi de suite jusqu’à 100 ? On associe le premier et le dernier, puis le deuxième et l’avant-dernier : chaque paire donne 101.

La somme des $n$ premiers entiers est $1 + 2 + ⋯ + n = n(n + 1)/2$.

plan: 5 4 | zone: 0,0 1,0 1,1 2,1 2,2 3,2 3,3 4,3 4,4 0,4 | shape: 0,0 5,0 5,4 0,4 | line: 1,0 1,4 | line: 2,0 2,4 | line: 3,0 3,4 | line: 4,0 4,4 | line: 0,1 5,1 | line: 0,2 5,2 | line: 0,3 5,3 | label: 5/2,0 n 4 + 1 | label: 0,2 w 4

L’escalier coloré contient $1 + 2 + 3 + 4$ carreaux, et l’escalier blanc autant. Ensemble, ils forment un rectangle de $4 × 5 = 20$ carreaux : la somme est $20/2 = 10$.

L’idée : on écrit la somme dans un sens, puis dans l’autre. Chaque colonne vaut $n + 1$, et il y a $n$ colonnes.

| Colonne 1 | 2 | 3 | … | $n$ |
|---|---|---|---|---|
| 1 | 2 | 3 | … | $n$ |
| $n$ | $n - 1$ | $n - 2$ | … | 1 |

## Pour toute suite arithmétique

On multiplie le nombre de termes par la moyenne du premier et du dernier. Avec $N$ termes, de $a$ à $b$ : $S = N × (a + b)/2$.

- De $u_1$ à $u_n$, il y a $n$ termes.
- De $u_0$ à $u_n$, il y a $n + 1$ termes.
- De $u_p$ à $u_n$, il y a $n - p + 1$ termes.

## Se ramener à la formule

- On met un nombre en facteur : $3 + 6 + ⋯ + 60 = 3(1 + 2 + ⋯ + 20)$.
- On retire le début : $11 + 12 + ⋯ + 30 = (1 + ⋯ + 30) - (1 + ⋯ + 10)$.

## Trouver n

Si $1 + 2 + ⋯ + n = 55$, alors $n(n + 1) = 110$. On cherche deux entiers qui se suivent et dont le produit est 110 : $10 × 11$, donc $n = 10$.

## Examples

| Exemple | Explication |
|---|---|
| $1 + 2 + ⋯ + 100$ | $(100 × 101)/2 = 5050$ |
| $u_0 = 5$, $r = 3$, de $u_0$ à $u_9$ | $u_9 = 32$, et 10 termes : $10 × (5 + 32)/2 = 185$ |
| $3 + 6 + ⋯ + 60$ | $3 × (20 × 21)/2 = 630$ |
| $11 + 12 + ⋯ + 30$ | $(30 × 31)/2 - (10 × 11)/2 = 465 - 55 = 410$ |
| $u_k = 2k + 3$, de $u_1$ à $u_n$ | $n × (5 + 2n + 3)/2 = n(n + 4)$ |

## Trap

De $u_0$ à $u_9$, il y a 10 termes, et non 9 : le terme de rang 0 compte aussi.
