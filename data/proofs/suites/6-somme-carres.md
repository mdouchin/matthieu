---
id: su-dem-6
level: defis
skill: su-dem
sheet: somme-arithmetique
---

# La somme des carrés

## Statement

On note $S = 1^2 + 2^2 + ⋯ + n^2$ et $T = 1 + 2 + ⋯ + n = n(n + 1)/2$. Montrer que $S = n(n + 1)(2n + 1)/6$.

## Steps

1. Pour tout entier $k$, on développe : $(k + 1)^3 = k^3 + 3k^2 + 3k + 1$. Donc $(k + 1)^3 - k^3 = 3k^2 + 3k + 1$.
2. On écrit cette égalité pour $k = 1$, $k = 2$, …, $k = n$, et on les ajoute toutes.
3. À gauche, presque tout s’élimine : il reste $(n + 1)^3 - 1$. À droite, on obtient $3S + 3T + n$.
4. On isole $3S$ : $3S = (n + 1)^3 - (n + 1) - 3n(n + 1)/2$.
5. On met $n + 1$ en facteur : $3S = (n + 1)((n + 1)^2 - 1 - 3n/2) = (n + 1)(n^2 + n/2)$.
6. Comme $n^2 + n/2 = n(2n + 1)/2$, on divise par 3 : $S = n(n + 1)(2n + 1)/6$.

## Extra

- La somme des carrés est le carré de la somme : $S = T^2$.

## Comment

Testez toujours une formule sur un petit cas. Pour $n = 2$ : $S = 1 + 4 = 5$, alors que $T^2 = 9$.
