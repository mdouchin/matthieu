---
id: algorithmes
level: methodes
skills: su-alg
preview: 'code: for k in range(n): | → u = 2*u + 3'
---

# Suites et Python

Une variable contient le terme actuel. À chaque tour de boucle, on la remplace par le terme suivant.

| Écriture | Sens |
|---|---|
| `u = 2*u + 3` | on calcule avec l’ancien `u`, puis on range le résultat dans `u` |
| `range(5)` | 5 tours : `k` vaut 0, 1, 2, 3, 4 |
| `range(1, 6)` | `k` vaut 1, 2, 3, 4, 5 : le dernier nombre n’y est pas |
| `while u < 100:` | on continue tant que la condition est vraie |
| `n % 2 == 0` | `n` est pair : le reste de la division par 2 est 0 |
| `n // 2` | quotient de la division entière |

## Calculer un terme

On connaît le nombre de tours : on utilise `for`. Ce programme donne $u_5$, avec $u_0 = 1$ et $u_(n+1) = 2u_n + 3$.

code: u = 1 | for k in range(5): | → u = 2*u + 3 | print(u)

## Calculer une somme

On part de 0, et on ajoute un terme à chaque tour. Ici, $1 + 2 + ⋯ + 10$.

code: s = 0 | for k in range(1, 11): | → s = s + k | print(s)

## Trouver un seuil

On ne connaît pas le nombre de tours : on utilise `while`, et on compte les tours avec `n`. On écrit la condition pour *continuer*, le contraire de ce que l’on cherche.

code: u = 5 | n = 0 | while u <= 100: | → u = 2*u | → n = n + 1 | print(n)

## Examples

| Exemple | Explication |
|---|---|
| `u = 1`, puis 3 tours de `u = 2*u + 3` | `u` vaut 5, puis 13, puis 29 |
| `p = 1`, puis `p = p*k` pour `k` dans `range(1, 5)` | $1 × 2 × 3 × 4 = 24$, noté 4! et lu « factorielle 4 » |
| `a, b = b, a + b` | les deux variables changent *en même temps* : de 1 et 2, on passe à 2 et 3 |
| suite de Syracuse : $n/2$ si $n$ est pair, $3n + 1$ sinon | en partant de 6 : 3, 10, 5, 16, 8, 4, 2, 1 |

## Trap

`range(n)` s’arrête à $n - 1$. Pour ajouter les entiers de 1 à $n$, il faut `range(1, n + 1)`.
