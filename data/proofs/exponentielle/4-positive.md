---
id: ex-dem-4
level: defis
skill: ex-dem
sheet: exp-demontrer
---

# L’exponentielle est positive et croissante

## Statement

Soit $f$ une fonction dérivable sur $ℝ$, telle que $f' = f$ et $f(0) = 1$. On sait que $f(x + y) = f(x) × f(y)$ pour tous réels, et que $f$ ne s’annule jamais. Montrer que $f$ est strictement positive, puis strictement croissante.

## Steps

1. Soit $x$ un réel. On écrit $x = x/2 + x/2$.
2. Donc $f(x) = f(x/2) × f(x/2) = (f(x/2))^2$.
3. C’est un carré, donc $f(x) ≥ 0$.
4. De plus, $f$ ne s’annule jamais : donc $f(x) > 0$.
5. Or $f'(x) = f(x)$, donc $f'(x) > 0$ pour tout réel $x$.
6. $f$ est donc strictement croissante sur $ℝ$.

## Extra

- $f(0) = 1$ est positif, donc $f(x)$ est positif pour tout $x$.

## Comment

L’étape en trop ne suffit pas : une valeur positive en 0 n’empêche pas une fonction d’être négative ailleurs. L’idée est de faire apparaître un *carré*.
