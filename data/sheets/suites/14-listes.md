---
id: listes
level: methodes
skills: su-lis
preview: 'code: L = [1] | for k in range(4): | → L.append(2*L[-1])'
---

# Les listes en Python

> Un programme qui ne garde que le dernier terme oublie tous les autres. Pour les comparer ou les dessiner, il faut les conserver.

Une *liste* range des valeurs dans l’ordre, entre crochets. Chaque valeur a un *indice* : sa place, comptée à partir de 0.

grid: Indice ; 0 ; 1 ; 2 ; 3 | Valeur ; 4 ; 7 ; 1 ; 9

Ici, `L = [4, 7, 1, 9]` : `L[0]` vaut 4, et `L[2]` vaut 1. C’est pratique pour une suite qui commence à $u_0$ : `L[n]` est le terme $u_n$.

| Écriture | Sens |
|---|---|
| `len(L)` | le nombre de valeurs : ici, 4 |
| `L[-1]` | la dernière valeur : ici, 9 |
| `L[1] = 5` | remplace la valeur d’indice 1 |
| `L.append(6)` | ajoute 6 à la fin |
| `L.pop()` | supprime la dernière valeur |
| `sum(L)` | la somme des valeurs |

## Créer une liste

- *En extension* : on écrit toutes les valeurs, comme `[0, 1, 4, 9]`.
- *Par ajouts successifs* : on part d’une liste vide, et on ajoute une valeur à chaque tour.

code: L = [] | for n in range(4): | → L.append(n**2) | print(L)

- *En compréhension* : on décrit les valeurs, comme pour un ensemble. `[n**2 for n in range(4)]` donne la même liste, `[0, 1, 4, 9]`.
- On peut ajouter une condition : `[n for n in range(10) if n % 3 == 0]` garde les multiples de 3, soit `[0, 3, 6, 9]`.

## Parcourir une liste

`for x in L:` donne à `x` chaque valeur de la liste, l’une après l’autre. Ce programme affiche leur somme, 21.

code: s = 0 | for x in [4, 7, 1, 9]: | → s = s + x | print(s)

Si l’on a besoin des indices, on écrit `for i in range(len(L)):`, et on utilise `L[i]`.

## Les premiers termes d’une suite

Avec $u_0 = 1$ et $u_(n+1) = 2u_n + 3$, on calcule chaque terme à partir du dernier de la liste.

code: L = [1] | for k in range(4): | → L.append(2*L[-1] + 3) | print(L)

Ce programme affiche `[1, 5, 13, 29, 61]` : le premier terme, puis un terme par tour.

Dans la suite de *Fibonacci*, chaque terme est la somme des deux précédents.

code: F = [1, 1] | for k in range(5): | → s = F[-1] + F[-2] | → F.append(s) | print(F)

Ce programme affiche `[1, 1, 2, 3, 5, 8, 13]`.

## Examples

| Exemple | Explication |
|---|---|
| `[3*n + 2 for n in range(4)]` | `[2, 5, 8, 11]` : les termes de $u_0$ à $u_3$ |
| `L = [5, 8]`, puis `L.append(2)` | `L` devient `[5, 8, 2]`, et `len(L)` vaut 3 |
| `[n for n in range(1, 13) if 12 % n == 0]` | les diviseurs de 12 : `[1, 2, 3, 4, 6, 12]` |
| `[n**2 for n in range(-2, 3)]` | `[4, 1, 0, 1, 4]` : une liste garde l’ordre et les répétitions, pas un ensemble |

## Trap

Une liste de 4 valeurs a pour indices 0, 1, 2 et 3. Écrire `L[4]` provoque une erreur : la dernière valeur est `L[3]`.
