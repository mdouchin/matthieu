---
id: ex-dem-2
level: methodes
skill: ex-dem
sheet: exp-etudier
---

# La courbe est au-dessus de sa tangente en 0

## Statement

Montrer que $e^x ≥ x + 1$ pour tout réel $x$.

## Steps

1. On étudie la différence $g(x) = e^x - x - 1$.
2. $g$ est dérivable sur $ℝ$, et $g'(x) = e^x - 1$.
3. L’exponentielle est strictement croissante et vaut 1 en 0 : $g'(x)$ est négatif si $x < 0$, et positif si $x > 0$.
4. $g$ est donc décroissante sur $]-∞ ; 0]$, puis croissante sur $[0 ; +∞[$.
5. Son minimum est $g(0) = e^0 - 0 - 1 = 0$.
6. Donc $g(x) ≥ 0$ pour tout $x$, c’est-à-dire $e^x ≥ x + 1$.

## Extra

- $g(1) = e - 2$ est positif, donc $g(x)$ est positif pour tout $x$.

## Comment

$y = x + 1$ est l’équation de la tangente en 0 : la courbe est au-dessus. C’est pour cela que la méthode d’Euler donne des valeurs trop petites.
