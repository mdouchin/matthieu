---
id: su-dem-5
level: methodes
skill: su-dem
sheet: sens-variation
---

# Le sens de variation d’une suite géométrique

## Statement

Soit $u$ une suite géométrique, avec $u_0 > 0$ et $q > 1$. Montrer que $u$ est croissante.

## Steps

1. Pour tout $n$, $u_n = u_0 × q^n$ et $u_(n+1) = q × u_n$.
2. Donc $u_(n+1) - u_n = q × u_n - u_n = u_n(q - 1)$.
3. Comme $u_0 > 0$ et $q > 0$, on a $u_n > 0$.
4. Comme $q > 1$, on a $q - 1 > 0$.
5. Le produit de deux nombres positifs est positif : $u_(n+1) - u_n > 0$.
6. Cela est vrai pour tout $n$ : la suite est croissante.

## Extra

- On vérifie que $u_1 > u_0$ : cela suffit pour conclure.

## Order

- 1 2 3 4 5 6
- 1 2 4 3 5 6
- 1 3 2 4 5 6
- 1 3 4 2 5 6
- 1 4 2 3 5 6
- 1 4 3 2 5 6
- 4 1 2 3 5 6
- 4 1 3 2 5 6

## Comment

Comparer deux termes ne suffit jamais : il faut comparer $u_n$ et $u_(n+1)$ pour tous les rangs.
