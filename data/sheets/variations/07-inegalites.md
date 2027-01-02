---
id: inegalites
level: methodes
skills: va-ine
preview: $x + 1/x ≥ 2$
---

# Établir une inégalité avec les variations

> Comment prouver qu’une expression est toujours positive, alors que l’on ne peut pas tester tous les nombres ? Il suffit de trouver sa plus petite valeur.

Si $m$ est le minimum de $f$ sur un intervalle, alors $f(x) ≥ m$ pour tout $x$ de cet intervalle. Un tableau de variations suffit donc à prouver une inégalité.

## La méthode

- On ramène tout dans un même membre, pour comparer à un nombre.
- On étudie la fonction obtenue.
- On lit son minimum ou son maximum.

Exemple : montrer que $x^3 - 3x + 2 ≥ 0$ pour $x ≥ 0$. On pose $f(x) = x^3 - 3x + 2$, et $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, avec l’identité $a^2 - b^2$.

table: 0 ; 1 ; +∞ | - + | 2 ↘ 0 ↗

Le minimum est 0 : l’inégalité est prouvée.

- Une fonction strictement croissante garde l’ordre : si $x < y$, alors $f(x) < f(y)$.
- Une fonction strictement décroissante change l’ordre.

## Examples

| Exemple | Explication |
|---|---|
| $x + 9/x$ pour $x > 0$ | minimum 6, en 3 : $x + 9/x ≥ 6$ |
| $f$ croissante, $f(2) = 0$ | $f(x) ≥ 0$ pour $x ≥ 2$ |
| $f$ décroissante sur $[1 ; 4]$ | $f(4) ≤ f(x) ≤ f(1)$ |

## Trap

Vérifier l’inégalité pour quelques valeurs de $x$ ne la prouve pas. Et le minimum doit être celui de tout l’intervalle, bornes comprises.
