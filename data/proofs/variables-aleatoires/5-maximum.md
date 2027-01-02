---
id: al-dem-5
level: defis
skill: al-dem
sheet: al-determiner
---

# Le plus grand de deux dés

## Statement

On lance deux dés équilibrés à six faces. $X$ est le plus grand des deux résultats. Montrer que, pour tout entier $k$ de 1 à 6, $P(X = k) = (2k - 1)/36$.

## Steps

1. $X ≤ k$ si et seulement si les deux dés donnent $k$ ou moins.
2. Les dés sont indépendants : $P(X ≤ k) = k/6 × k/6 = k^2/36$.
3. $X = k$ si et seulement si $X ≤ k$, sans que $X ≤ k - 1$.
4. Donc $P(X = k) = P(X ≤ k) - P(X ≤ k - 1) = k^2/36 - (k - 1)^2/36$.
5. On développe : $k^2 - (k - 1)^2 = 2k - 1$, donc $P(X = k) = (2k - 1)/36$.

## Extra

- $X ≤ k$ si et seulement si l’un au moins des deux dés donne $k$ ou moins.

## Comment

Passer par $P(X ≤ k)$ est souvent plus simple, pour un maximum. Pour $k = 1$, la formule donne bien $1/36$ : il faut un double 1.
