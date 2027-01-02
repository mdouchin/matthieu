---
id: lo-dem-3
level: methodes
skill: lo-dem
sheet: lo-raisonnements
---

# Les restes des carrés par 3

## Statement

Montrer, par disjonction de cas, que le carré d’un entier naturel n’est jamais de la forme $3p + 2$, avec $p$ entier.

## Steps

1. Soit $n$ un entier naturel. Son reste dans la division par 3 est 0, 1 ou 2.
2. Si $n = 3k$, alors $n^2 = 9k^2 = 3(3k^2)$ : le reste de $n^2$ est 0.
3. Si $n = 3k + 1$, alors $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$ : le reste de $n^2$ est 1.
4. Si $n = 3k + 2$, alors $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$ : le reste de $n^2$ est 1.
5. Dans les trois cas, le reste est 0 ou 1 : ce n’est jamais 2.

## Order

- 1 2 3 4 5
- 1 2 4 3 5
- 1 3 2 4 5
- 1 3 4 2 5
- 1 4 2 3 5
- 1 4 3 2 5

## Extra

- Si $n = 3k + 2$, alors $n^2 = 9k^2 + 4$ : le reste de $n^2$ est 2.

## Comment

On peut traiter les cas dans l’ordre que l’on veut, à condition de n’en oublier aucun. Par exemple, 1 000 001 n’est pas un carré : son reste par 3 est 2.
