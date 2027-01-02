---
id: arithmetique-terme
level: bases
skills: su-ari
preview: $u_n = u_0 + nr$
---

# Terme de rang n d’une suite arithmétique

> Pour connaître le terme de rang 100, faut-il calculer tous ceux d’avant ? Non : ajouter 100 fois le même nombre revient à faire une multiplication.

Pour aller de $u_0$ à $u_n$, on ajoute $n$ fois la raison : $u_n = u_0 + nr$.

chain: $u_0$ ; $u_1$ ; $u_2$ ; … ; $u_n$ | + r

De $u_0$ à $u_n$, il y a $n$ flèches, pour $n + 1$ termes.

| On connaît | Formule |
|---|---|
| $u_0$ | $u_n = u_0 + nr$ |
| $u_1$ | $u_n = u_1 + (n - 1)r$ |
| un terme $u_p$ | $u_n = u_p + (n - p)r$ |

## Retrouver la raison

Entre $u_p$ et $u_n$, il y a $n - p$ pas. On divise la différence des termes par la différence des rangs : $r = (u_n - u_p)/(n - p)$.

## Trois termes qui se suivent

Si le terme du milieu est $m$, les trois termes sont $m - r$, $m$ et $m + r$. Leur somme est $3m$.

## Examples

| Exemple | Explication |
|---|---|
| $u_0 = 5$, $r = 3$ | $u_n = 5 + 3n$ et $u_20 = 5 + 60 = 65$ |
| $u_1 = 5$, $r = 3$ | $u_n = 5 + 3(n - 1) = 3n + 2$ |
| $u_4 = 10$, $u_9 = 30$ | $r = (30 - 10)/(9 - 4) = 4$ |
| $u_4 = 10$, $r = 4$ | $u_n = 10 + 4(n - 4) = 4n - 6$ |
| $5 + 3n = 80$ | $n = 75/3 = 25$ : le terme 80 est $u_25$ |

## Trap

De $u_4$ à $u_9$, il y a 5 pas, et non 6. On compte les intervalles, pas les termes.
