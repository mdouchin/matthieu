---
id: ex-dem-6
level: defis
skill: ex-dem
sheet: exp-demontrer
---

# L’exponentielle d’une somme

## Statement

Soit $f$ la fonction telle que $f' = f$ et $f(0) = 1$. On sait que $f$ ne s’annule jamais. Montrer que $f(x + y) = f(x) × f(y)$ pour tous réels $x$ et $y$.

## Steps

1. On fixe un réel $y$, et on étudie la fonction $g(x) = f(x + y)/f(y)$.
2. $f(y)$ est un nombre fixe, non nul : $g$ est définie et dérivable sur $ℝ$.
3. On dérive : $g'(x) = f'(x + y)/f(y) = f(x + y)/f(y) = g(x)$.
4. De plus, $g(0) = f(y)/f(y) = 1$.
5. $g$ vérifie les deux conditions qui définissent $f$. Il n’y a qu’une telle fonction : $g = f$.
6. Donc $f(x + y)/f(y) = f(x)$, et $f(x + y) = f(x) × f(y)$.

## Extra

- La dérivée d’une somme est la somme des dérivées, donc $f(x + y) = f(x) + f(y)$.

## Comment

On ne calcule presque rien : on vérifie que $g$ remplit les mêmes conditions que $f$, et on utilise l’*unicité*.
