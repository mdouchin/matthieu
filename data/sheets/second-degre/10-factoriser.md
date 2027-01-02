---
id: factoriser
level: methodes
skills: sd-fac
preview: $x^2 - 9 = (x - 3)(x + 3)$
---

# Factoriser : choisir sa stratégie

> Faut-il un discriminant pour résoudre $x^2 - 9 = 0$ ? Non : on voit tout de suite une différence de deux carrés.

Le discriminant marche toujours, mais il est rarement le plus rapide. Cherchez d’abord une factorisation directe.

| ce qu’on voit | ce qu’on fait |
|---|---|
| $c = 0$ | $x$ en facteur |
| deux carrés séparés par un moins | $a^2 - b^2 = (a - b)(a + b)$ |
| deux carrés et un double produit | $a^2 + 2ab + b^2 = (a + b)^2$, ou $a^2 - 2ab + b^2 = (a - b)^2$ |
| $f(1) = 0$ ou $f(-1) = 0$ | racine évidente, puis le produit $c/a$ |
| $a = 1$ et des entiers | somme et produit, de tête |
| rien de tout cela | le discriminant |

Les lignes 2 et 3 sont les *identités remarquables*.

## Racine évidente

- 1 est racine quand $a + b + c = 0$.
- $-1$ est racine quand $a - b + c = 0$.
- L’autre racine s’obtient avec le produit $c/a$.

## Examples

| Exemple | Explication |
|---|---|
| $4x^2 - 25 = (2x - 5)(2x + 5)$ | identité remarquable, avec $a = 2x$ et $b = 5$ |
| $(x - 1)^2 - 9 = (x - 4)(x + 2)$ | la même, avec $a = x - 1$ et $b = 3$ |
| $x^2 + 10x + 25 = (x + 5)^2$ | identité remarquable, avec $a = x$ et $b = 5$ |
| $2x^2 - 7x + 5 = 2(x - 1)(x - 5/2)$ | 1 est racine, le produit vaut $5/2$ |
| $x^2 - x - 6 = (x - 3)(x + 2)$ | somme 1, produit $-6$ |

## Trap

N’oubliez pas le coefficient $a$ : $2x^2 - 7x + 5$ n’est pas égal à $(x - 1)(x - 5/2)$, mais au double.
