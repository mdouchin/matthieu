---
id: python-boucle
level: bases
skills: su-pyt
preview: 'code: for k in range(4): | → print(k)'
---

# Python : la boucle for

> Pour répéter une instruction cent fois, on ne va pas l’écrire cent fois. Une boucle la répète, et compte les tours.

`for k in range(4):` répète *quatre fois* les lignes décalées qui suivent. À chaque tour, `k` change de valeur : 0, puis 1, puis 2, puis 3.

code: for k in range(4): | → print(10*k)

grid: Tour ; 1 ; 2 ; 3 ; 4 | $k$ ; 0 ; 1 ; 2 ; 3 | Affiché ; 0 ; 10 ; 20 ; 30

On commence à compter à 0. Le nombre 4 n’est jamais atteint.

## Les trois façons d’écrire range

| Écriture | Valeurs de `k` | Tours |
|---|---|---|
| `range(4)` | 0, 1, 2, 3 | 4 |
| `range(2, 6)` | 2, 3, 4, 5 | $6 - 2 = 4$ |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8 : de 2 en 2 | 5 |

## Ce qui est dans la boucle, ce qui est après

Le décalage, ou *indentation*, montre les lignes à répéter. Une ligne sans décalage n’est exécutée qu’une fois, à la fin.

code: for k in range(3): | → print(k) | print("fin")

Ce programme affiche 0, 1, 2, puis fin.

## Garder un résultat d’un tour à l’autre

On crée une variable *avant* la boucle, et on la change à chaque tour. Ici, on ajoute 1, puis 2, puis 3.

code: s = 0 | for k in range(1, 4): | → s = s + k | print(s)

| Tour | départ | 1 | 2 | 3 |
|---|---|---|---|---|
| `k` | – | 1 | 2 | 3 |
| `s` | 0 | 1 | 3 | 6 |

Le programme affiche 6.

## Examples

| Exemple | Explication |
|---|---|
| `x = 5`, puis 3 tours de `x = x + 2` | $5 + 3 × 2 = 11$ |
| `x = 1`, puis 4 tours de `x = 2*x` | `x` vaut 2, 4, 8, puis 16 |
| les entiers de 1 à 20 | `range(1, 21)` |
| `range(7, 12)` | $12 - 7 = 5$ tours |

## Trap

`range(1, 10)` s’arrête à 9. Et la ligne du `for` finit toujours par deux points : sans eux, ou sans décalage ensuite, Python affiche une erreur.
