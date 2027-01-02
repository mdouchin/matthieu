---
id: produit-nul
level: bases
skills: sd-nul
preview: $A × B = 0$
---

# Résoudre avec un produit nul

> On sait résoudre $2x - 6 = 0$. Mais dans $x^2 - 5x = 0$, la lettre $x$ apparaît deux fois, et on ne peut pas l’isoler. Comment se ramener à des équations simples ?

Un produit est nul *si et seulement si* l’un au moins de ses facteurs est nul : $A × B = 0$ équivaut à $A = 0$ ou $B = 0$. Une équation difficile devient ainsi deux équations faciles.

## La méthode

- On met tout dans le même membre, pour avoir 0 de l’autre côté.
- On factorise : facteur commun, ou identité remarquable.
- On écrit que chaque facteur peut être nul, avec le mot « ou ».
- On résout chaque petite équation, puis on donne toutes les solutions.

## Un exemple complet

Résolvons $9x^2 = 25$.

$9x^2 - 25 = 0$

On reconnaît l’identité remarquable $a^2 - b^2 = (a - b)(a + b)$, avec $a = 3x$ et $b = 5$ :

$(3x - 5)(3x + 5) = 0$

$3x - 5 = 0$ ou $3x + 5 = 0$

$x = 5/3$ ou $x = -5/3$

## Factoriser, mais comment ?

| Ce que l’on voit | Ce que l’on fait |
|---|---|
| $x$ dans tous les termes | $x^2 - 7x = x(x - 7)$ |
| une même parenthèse | $(x - 1)(x + 2) + 3(x - 1) = (x - 1)(x + 5)$ |
| deux carrés séparés par un moins | $a^2 - b^2 = (a - b)(a + b)$ |
| deux carrés et un double produit | $a^2 + 2ab + b^2 = (a + b)^2$, ou $a^2 - 2ab + b^2 = (a - b)^2$ |

Les deux dernières lignes sont les *identités remarquables* :

- $x^2 - 49 = (x - 7)(x + 7)$, avec $a = x$ et $b = 7$.
- $x^2 - 6x + 9 = (x - 3)^2$, avec $a = x$ et $b = 3$.
- $a$ et $b$ peuvent être des parenthèses : $(2x - 1)^2 - (x + 3)^2 = (x - 4)(3x + 2)$.

## Examples

| Exemple | Explication |
|---|---|
| $(x - 2)(x + 7) = 0$ | $x = 2$ ou $x = -7$ |
| $x^2 = 7x$ | $x(x - 7) = 0$, donc $x = 0$ ou $x = 7$ |
| $x^3 = 4x$ | $x(x^2 - 4) = x(x - 2)(x + 2) = 0$ : 0, 2 et $-2$ |
| $x^2 - 6x + 9 = 0$ | $(x - 3)^2 = 0$ : une seule solution, 3 |

## Trap

La règle ne marche qu’avec 0. De $(x - 2)(x + 7) = 5$, on ne peut pas déduire $x - 2 = 5$. Et ne divisez jamais par $x$ : on perdrait la solution 0.
