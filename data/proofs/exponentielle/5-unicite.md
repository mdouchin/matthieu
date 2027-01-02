---
id: ex-dem-5
level: defis
skill: ex-dem
sheet: exp-demontrer
---

# Il n’y a qu’une exponentielle

## Statement

Soit $f$ une fonction telle que $f' = f$ et $f(0) = 1$, qui ne s’annule jamais. Soit $g$ une autre fonction telle que $g' = g$ et $g(0) = 1$. Montrer que $g = f$.

## Steps

1. $f$ ne s’annule jamais : on peut étudier le quotient $h(x) = g(x)/f(x)$ sur $ℝ$.
2. On dérive ce quotient : $h'(x) = (g'(x)f(x) - g(x)f'(x))/(f(x))^2$.
3. On remplace $g'$ par $g$ et $f'$ par $f$ : le numérateur devient $g(x)f(x) - g(x)f(x) = 0$.
4. Donc $h'(x) = 0$ pour tout $x$ : la fonction $h$ est constante sur $ℝ$.
5. Sa valeur est $h(0) = g(0)/f(0) = 1$.
6. Donc $g(x)/f(x) = 1$, et $g(x) = f(x)$ pour tout $x$.

## Extra

- $f(0) = g(0)$ et $f$ et $g$ sont croissantes, donc elles sont égales.

## Comment

Montrer qu’une dérivée est nulle prouve qu’une expression est constante. Il suffit alors de la calculer en un seul point.
