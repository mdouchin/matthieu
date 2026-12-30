---
id: va-dem-3
level: methodes
skill: va-dem
sheet: inegalites
---

# Une inégalité grâce aux variations

## Statement

Montrer que $x + 1/x ≥ 2$ pour tout $x > 0$.

## Steps

1. On pose $f(x) = x + 1/x$ pour $x > 0$. On cherche son minimum.
2. On dérive : $f'(x) = 1 - 1/x^2 = (x^2 - 1)/x^2$.
3. Comme $x^2 > 0$, $f'(x)$ a le signe de $x^2 - 1$.
4. Pour $x > 0$, $f'(x)$ est négatif avant 1, nul en 1, positif après.
5. $f$ est décroissante sur $]0 ; 1]$, puis croissante sur $[1 ; +∞[$ : son minimum est $f(1) = 2$.
6. Donc $f(x) ≥ 2$ pour tout $x > 0$.

## Extra

- On vérifie pour $x = 1$, $x = 2$ et $x = 3$ : l’inégalité est donc toujours vraie.

## Comment

Des exemples ne prouvent pas une propriété vraie pour tout $x$. L’étude des variations, si : elle montre que 2 est le minimum.
