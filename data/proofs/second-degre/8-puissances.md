---
id: sd-dem-8
level: defis
extra: oui
skill: sd-dem
sheet: puissances
---

# Factoriser une différence de puissances

## Statement

Soit $a$ un réel et $n ≥ 2$ un entier. On note $S = x^(n-1) + ax^(n-2) + ⋯ + a^(n-2)x + a^(n-1)$. Montrer que $x^n - a^n = (x - a)S$.

## Steps

1. On développe : $(x - a)S = xS - aS$.
2. On multiplie chaque terme de $S$ par $x$ : $xS = x^n + ax^(n-1) + ⋯ + a^(n-2)x^2 + a^(n-1)x$.
3. On multiplie chaque terme de $S$ par $a$ : $aS = ax^(n-1) + a^2x^(n-2) + ⋯ + a^(n-1)x + a^n$.
4. On soustrait. Les termes de $ax^(n-1)$ à $a^(n-1)x$ sont dans les deux sommes : ils s’éliminent.
5. Il reste $x^n$ dans la première somme et $a^n$ dans la seconde : $(x - a)S = x^n - a^n$.

## Order

- 1 2 3 4 5
- 1 3 2 4 5

## Extra

- On divise les deux membres par $x - a$.

## Comment

L’étape en trop est interdite si $x = a$, et elle ne sert à rien ici. C’est le même calcul que pour la somme $1 + q + ⋯ + q^n$.
