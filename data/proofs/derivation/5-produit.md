---
id: de-dem-5
level: defis
skill: de-dem
sheet: produit-derivee
---

# La dérivée d’un produit

## Statement

Soit $u$ et $v$ deux fonctions dérivables en $a$, et $f = uv$. Montrer que $f'(a) = u'(a)v(a) + u(a)v'(a)$.

## Steps

1. On écrit la différence des images : $u(a + h)v(a + h) - u(a)v(a)$.
2. On retire et on ajoute $u(a)v(a + h)$, ce qui ne change rien.
3. On factorise : $(u(a + h) - u(a))v(a + h) + u(a)(v(a + h) - v(a))$.
4. On divise par $h$ : on voit apparaître les taux de variation de $u$ et de $v$.
5. Quand $h$ tend vers 0, ces deux taux tendent vers $u'(a)$ et $v'(a)$, et $v(a + h)$ tend vers $v(a)$.
6. Le taux de variation de $f$ tend donc vers $u'(a)v(a) + u(a)v'(a)$.

## Extra

- La limite d’un produit de taux de variation est $u'(a)v'(a)$.

## Comment

L’idée est l’étape 2 : ajouter un terme qui relie les deux produits. L’étape en trop mène à l’erreur classique $(uv)' = u'v'$. Cette démonstration est au programme.
