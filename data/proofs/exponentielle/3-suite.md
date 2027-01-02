---
id: ex-dem-3
level: bases
skill: ex-dem
sheet: exp-modeliser
---

# Une suite géométrique cachée

## Statement

Soit $a$ un réel. Montrer que la suite $u_n = e^(an)$ est géométrique, et donner sa raison et son premier terme.

## Steps

1. Pour tout entier $n$, $u_(n+1) = e^(a(n+1))$.
2. On développe l’exposant : $a(n + 1) = an + a$.
3. L’exponentielle d’une somme est un produit : $u_(n+1) = e^(an) × e^a$.
4. On reconnaît $u_n$ : $u_(n+1) = u_n × e^a$, où $e^a$ ne dépend pas de $n$.
5. La suite est géométrique, de raison $e^a$.
6. Son premier terme est $u_0 = e^0 = 1$.

## Order

- 1 2 3 4 5 6
- 6 1 2 3 4 5

## Extra

- $u_(n+1) - u_n = a$, donc la suite est géométrique de raison $a$.

## Comment

La fonction $e^(ax)$ prolonge cette suite : elle donne aussi des valeurs *entre* les entiers.
