---
id: ex-dem-1
level: bases
skill: ex-dem
sheet: exp-regles
---

# L’exponentielle de l’opposé

## Statement

On sait que $e^(x + y) = e^x × e^y$ pour tous réels $x$ et $y$, et que $e^0 = 1$. Montrer que $e^(-x) = 1/e^x$ pour tout réel $x$.

## Steps

1. Soit $x$ un réel. On remplace $y$ par $-x$ dans la règle.
2. On obtient $e^(x + (-x)) = e^x × e^(-x)$.
3. Or $x + (-x) = 0$, et $e^0 = 1$ : donc $e^x × e^(-x) = 1$.
4. Le produit n’est pas nul, donc $e^x$ n’est pas nul : on peut diviser par $e^x$.
5. On trouve $e^(-x) = 1/e^x$.

## Extra

- Un exposant négatif change le signe, donc $e^(-x) = -e^x$.

## Comment

Au passage, on a montré que $e^x$ ne s’annule jamais : sinon, le produit vaudrait 0, et non 1.
