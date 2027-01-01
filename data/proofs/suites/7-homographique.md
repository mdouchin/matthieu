---
id: su-dem-7
level: defis
skill: su-dem
sheet: arithmetique
---

# Une suite arithmétique cachée

## Statement

Soit $u_0 = 1$ et $u_(n+1) = u_n/(1 + u_n)$. On admet que tous les termes sont strictement positifs. On pose $v_n = 1/u_n$. Montrer que $u_n = 1/(n + 1)$.

## Steps

1. Par définition de $v$, $v_(n+1) = 1/u_(n+1)$.
2. On remplace $u_(n+1)$, puis on inverse la fraction : $v_(n+1) = (1 + u_n)/u_n$.
3. On sépare en deux fractions : $v_(n+1) = 1/u_n + 1 = v_n + 1$.
4. Donc $v$ est arithmétique, de raison 1, et $v_0 = 1/u_0 = 1$.
5. Son terme de rang $n$ est $v_n = v_0 + n × 1 = n + 1$.
6. Comme $u_n = 1/v_n$, on conclut : $u_n = 1/(n + 1)$.

## Extra

- Donc $v$ est géométrique, de raison 1, et $v_n = 1$.

## Comment

La suite $u$ n’est pas arithmétique, mais la suite de ses inverses l’est. L’énoncé donne toujours la suite $v$ à étudier.
