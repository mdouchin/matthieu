---
id: tr-dem-5
level: methodes
skill: tr-dem
sheet: periode-et-parite
---

# Une fonction périodique et impaire

## Statement

Soit $f(x) = sin(2x)$. Montrer que $f$ est impaire et que $π$ est une période de $f$. En déduire une étude sur $[0 ; π/2]$.

## Steps

1. $f$ est définie sur $ℝ$, et pour tout réel $x$, $f(-x) = sin(-2x)$.
2. Comme $sin(-X) = -sin(X)$, on a $f(-x) = -sin(2x) = -f(x)$ : $f$ est impaire.
3. Pour tout réel $x$, $f(x + π) = sin(2(x + π)) = sin(2x + 2π)$.
4. Comme $sin(X + 2π) = sin(X)$, on a $f(x + π) = f(x)$ : $π$ est une période de $f$.
5. Il suffit donc d’étudier $f$ sur $[-π/2 ; π/2]$, dont la longueur est $π$.
6. Comme $f$ est impaire, il suffit même de l’étudier sur $[0 ; π/2]$.

## Order

- 1 2 3 4 5 6
- 3 4 1 2 5 6

## Extra

- $f(x + π) = 2sin(x + π) = -2sin(x)$.

## Comment

L’étape en trop sort le 2 du sinus : c’est interdit, $sin(2x)$ n’est pas $2sin(x)$.
