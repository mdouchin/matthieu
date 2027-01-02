---
id: puissances
level: defis
extra: oui
skills:
preview: $x^n - a^n$
---

# Pour aller plus loin : factoriser une différence de puissances

> On sait factoriser $x^2 - 9$. Et $x^3 - 8$, ou $x^5 - 1$ ? Une solution se voit tout de suite : $2^3 = 8$, et $1^5 = 1$. Elle donne un facteur, quel que soit l’exposant.

Pour tout entier $n ≥ 1$, $x^n - a^n$ se factorise par $x - a$. En effet, $a$ est une racine : $a^n - a^n = 0$. C’est un approfondissement, il n’est pas exigible.

curve: x^3 - 1 & x^4 - 1 | x: -3..3 | y: -3..4 | points: (1 ; 0) | numbers

Les courbes de $x^3 - 1$ et de $x^4 - 1$ coupent l’axe des abscisses en 1 : on peut mettre $x - 1$ en facteur dans les deux.

## Avec 1

$x^n - 1 = (x - 1)(x^(n-1) + x^(n-2) + ⋯ + x + 1)$

| Expression | Forme factorisée |
|---|---|
| $x^2 - 1$ | $(x - 1)(x + 1)$ |
| $x^3 - 1$ | $(x - 1)(x^2 + x + 1)$ |
| $x^4 - 1$ | $(x - 1)(x^3 + x^2 + x + 1)$ |

- On le vérifie en développant : on multiplie par $x$, puis par $-1$. Tout s’élimine, sauf $x^n$ et $-1$.
- C’est la somme des termes d’une suite géométrique de raison $x$, écrite sans division.

## Avec un nombre a

$x^n - a^n = (x - a)(x^(n-1) + ax^(n-2) + a^2x^(n-3) + ⋯ + a^(n-1))$

Dans la grande parenthèse, il y a $n$ termes. L’exposant de $x$ descend d’un terme au suivant, et celui de $a$ monte.

- $x^3 - a^3 = (x - a)(x^2 + ax + a^2)$
- $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$, car $8 = 2^3$.
- $x^4 - 16 = (x - 2)(x^3 + 2x^2 + 4x + 8)$, car $16 = 2^4$.

## Résoudre une équation

Pour résoudre $x^3 = 8$, on écrit $x^3 - 8 = 0$, puis $(x - 2)(x^2 + 2x + 4) = 0$.

- $x - 2 = 0$ donne $x = 2$.
- Pour $x^2 + 2x + 4$, $Δ = 2^2 - 4 × 1 × 4 = -12$ : aucune solution.

L’équation $x^3 = 8$ a donc une seule solution réelle : 2.

## Examples

| Exemple | Explication |
|---|---|
| $x^3 - 27$ | $27 = 3^3$, donc $(x - 3)(x^2 + 3x + 9)$ |
| $x^5 - 1$ | $(x - 1)(x^4 + x^3 + x^2 + x + 1)$ |
| $x^3 + 1$ | $a = -1$ : $x^3 - (-1)^3 = (x + 1)(x^2 - x + 1)$ |
| $7^n - 1$ | $7 - 1 = 6$ est en facteur : c’est un multiple de 6 |

## Trap

$x^3 - 8$ n’est pas $(x - 2)^3$. Avec $x = 3$, on trouve 19 d’un côté et 1 de l’autre.
