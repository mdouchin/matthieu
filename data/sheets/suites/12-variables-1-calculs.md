---
id: python-variables
level: bases
skills: su-pyt
preview: 'code: a = 5 | print(a + 2)'
---

# Python : variables et calculs

> Une calculatrice fait un calcul, puis l’oublie. Un programme garde ses valeurs, et les réutilise : on change une donnée, et tout se recalcule.

Une *variable* est une boîte qui porte un nom. `a = 5` range la valeur 5 dans la boîte `a`. `print(a)` affiche ce que la boîte contient.

code: a = 5 | b = a + 2 | print(b)

Python lit les lignes une par une, de haut en bas. Ce programme affiche 7.

| Ligne | `a` | `b` |
|---|---|---|
| `a = 5` | 5 | – |
| `b = a + 2` | 5 | 7 |

## Écrire un calcul

| Écriture | Sens | Résultat |
|---|---|---|
| `3*4` | produit | 12 |
| `7/2` | quotient | 3.5 |
| `2**3` | puissance | 8 |
| `17 // 5` | quotient entier | 3 |
| `17 % 5` | reste | 2 |

- Les priorités sont les mêmes qu’en mathématiques : `2 + 3*4` vaut 14, et `(2 + 3)*4` vaut 20.
- La virgule s’écrit avec un point : `2.5`.
- `17 // 5` et `17 % 5` viennent de la division entière : $17 = 5 × 3 + 2$.

## Changer la valeur d’une variable

Python calcule d’abord à *droite* du signe `=`, avec l’ancienne valeur. Puis il range le résultat à gauche.

code: a = 5 | a = a + 1 | a = 2*a | print(a)

La boîte `a` contient 5, puis 6, puis 12. Chaque valeur efface l’ancienne.

## Afficher

- `print(a)` affiche la valeur de `a`.
- `print("a")` affiche la lettre a : entre guillemets, c’est du *texte*.
- `print("Aire :", a)` affiche le texte, puis la valeur.

## Examples

| Exemple | Explication |
|---|---|
| `x = 4`, puis `print(x**2 - 1)` | on calcule $4^2 - 1 = 15$ |
| `a = 3`, puis `a = a + 10` | `a` vaut 13 |
| $5x^2 + 2x$ | s’écrit `5*x**2 + 2*x` |
| `20 % 6` | $20 = 6 × 3 + 2$ : le reste est 2 |

## Trap

En Python, `=` ne dit pas que deux nombres sont égaux : il range une valeur. Et on écrit toujours le signe de la multiplication : `3*x`, jamais `3x`.
