---
id: al-python
level: methodes
skills: al-alg
preview: 'code: for i in range(n): | → e = e + x[i]*p[i]'
---

# Espérance et variance en Python

> Avec dix valeurs, une espérance demande dix produits et une longue somme. Un programme s’en charge.

On range les valeurs de $X$ dans une liste `x`, et leurs probabilités dans une liste `p`, dans le même ordre. Une boucle ajoute les produits, l’un après l’autre.

code: x = [0, 2, 6] | p = [0.5, 0.25, 0.25] | e = 0 | for i in range(len(x)): | → e = e + x[i]*p[i] | print(e)

Voici ce que contient `e` à la fin de chaque tour :

grid: Tour `i` ; départ ; 0 ; 1 ; 2 | `e` ; 0 ; 0 ; 0,5 ; 2

Le programme affiche `2.0` : c’est l’espérance $E(X)$.

## Avec une fonction

Une fonction sert pour n’importe quelle loi.

code: def esperance(x, p): | → e = 0 | → n = len(x) | → for i in range(n): | → → e = e + x[i]*p[i] | → return e

`esperance([0, 10], [0.8, 0.2])` renvoie 2.

## La variance

On calcule d’abord l’espérance, puis la moyenne des carrés des écarts.

code: def variance(x, p): | → e = esperance(x, p) | → v = 0 | → n = len(x) | → for i in range(n): | → → d = x[i] - e | → → v = v + p[i]*d**2 | → return v

`d` est l’écart à l’espérance, et `d**2` son carré. L’écart type est la racine carrée : `variance(x, p)**0.5`.

## La fréquence des lettres

Dans un texte, la fréquence d’une lettre est son nombre d’apparitions, divisé par le nombre de caractères.

code: t = "bonbon" | n = t.count("n") | print(n/len(t))

La lettre « n » apparait 2 fois sur 6 : le programme affiche environ 0,33. En français, la lettre la plus fréquente est le « e ».

## Examples

| Exemple | Explication |
|---|---|
| `x = [1, 3]` et `p = [0.5, 0.5]` | `e` vaut 0,5 puis 2 |
| `len(x)` avec `x = [0, 2, 6]` | 3 : la boucle fait trois tours |
| `"lilas".count("l")` | 2 |

## Trap

`e = 0` s’écrit *avant* la boucle. À l’intérieur, `e` reviendrait à 0 à chaque tour. Et en Python, la virgule d’un nombre est un point : `0.25`.
