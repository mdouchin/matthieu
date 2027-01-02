---
id: al-dem-6
level: defis
skill: al-dem
extra: oui
sheet: al-aller-plus-loin
---

# L’espérance est le nombre le plus proche de X

## Statement

Pour tout réel $x$, on pose $f(x) = E((X - x)^2)$. Montrer que $f$ atteint son minimum en $x = E(X)$, et que ce minimum est $V(X)$.

## Steps

1. On développe : $(X - x)^2 = X^2 - 2xX + x^2$.
2. Par linéarité de l’espérance, $f(x) = x^2 - 2E(X)x + E(X^2)$.
3. C’est un trinôme en $x$, et le coefficient de $x^2$ est positif : il a un minimum.
4. Ce minimum est atteint en $-b/(2a) = (2E(X))/2 = E(X)$.
5. Il vaut $f(E(X)) = E((X - E(X))^2) = V(X)$.

## Extra

- C’est un trinôme en $X$, dont le discriminant est négatif.

## Comment

La variable du trinôme est la minuscule $x$. $E(X)$ et $E(X^2)$ sont des nombres fixes : ce sont ses coefficients.
