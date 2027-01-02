---
id: lo-python
level: methodes
skills: lo-alg
preview: 'code: [n for n in A | → if n in B]'
---

# Ensembles et conditions en Python

> Tester une condition sur cent nombres, à la main, c’est long. Un programme le fait en une ligne.

Une liste en *compréhension* ressemble à la description d’un ensemble : on parcourt des valeurs, et on garde celles qui vérifient une condition.

plan: 16 4 | label: 1,1 c 0 | label: 3,1 c 1 | label: 5,1 c 2 | label: 7,1 c 3 | label: 9,1 c 4 | label: 11,1 c 5 | label: 13,1 c 6 | label: 15,1 c 7 | arrow: 1,1.7 1,3 | arrow: 7,1.7 7,3 | arrow: 13,1.7 13,3 | label: 1,3.7 c 0 | label: 7,3.7 c 3 | label: 13,3.7 c 6

code: [n for n in range(8) | → if n % 3 == 0]

Ce code parcourt les entiers de 0 à 7, et ne garde que les multiples de 3. Il donne `[0, 3, 6]`. On peut l’écrire sur une ou deux lignes.

## Les conditions

| Python | En maths |
|---|---|
| `and` | et |
| `or` | ou, peut-être les deux |
| `not` | non |
| `n in A` | $n ∈ A$ |
| `n not in A` | $n ∉ A$ |
| `==` et `!=` | $=$ et $≠$ |
| `n % 3 == 0` | $n$ est un multiple de 3 |

## Les opérations sur les ensembles

Ici, `A` et `B` sont deux listes sans répétition.

| Python | Ensemble |
|---|---|
| `[x for x in A if x in B]` | $A ∩ B$ |
| `[x for x in A if x not in B]` | $A ∖ B$ |
| `A + [x for x in B if x not in A]` | $A ∪ B$ |
| `[(x, y) for x in A for y in B]` | $A × B$ |
| `len(A)` | $Card(A)$ |

Pour $A ∪ B$, `A + B` mettrait deux fois les éléments communs.

## Examples

| Exemple | Explication |
|---|---|
| `[n for n in range(10) if n > 2 and n < 6]` | `[3, 4, 5]` |
| `[n for n in range(5) if n < 1 or n > 3]` | `[0, 4]` |
| `len([(x, y) for x in range(3) for y in range(4)])` | $3 × 4 = 12$ |

## Trap

`range(8)` s’arrête à 7. Et `=` range une valeur dans une variable, alors que `==` compare deux valeurs.
