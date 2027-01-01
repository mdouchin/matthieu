---
id: produit-derivee
level: methodes
skills: de-pro
preview: $(uv)' = u'v + uv'$
---

# Dériver un produit

La dérivée d’un produit est $(uv)' = u'v + uv'$ : chaque facteur est dérivé à son tour, pendant que l’autre ne change pas.

## La méthode

- On nomme $u$ et $v$.
- On écrit $u'$ et $v'$ à côté.
- On remplace dans la formule, puis on réduit.

Exemple avec $f(x) = x^2(3x + 1)$ : $u(x) = x^2$ et $v(x) = 3x + 1$, donc $u'(x) = 2x$ et $v'(x) = 3$.

On obtient $f'(x) = 2x(3x + 1) + 3x^2 = 9x^2 + 2x$.

- Pour deux polynômes, on peut aussi développer d’abord, puis dériver.
- Avec $√x$, la formule est nécessaire. Pour réduire, on utilise $x/√x = √x$, ou le dénominateur commun $2√x$.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = x√x$ | $f'(x) = √x + x/(2√x) = 3/2√x$ |
| $f(x) = (2x + 1)(x - 3)$ | $f'(x) = 2(x - 3) + (2x + 1) = 4x - 5$ |
| $f(x) = x × x$ | $f'(x) = x + x = 2x$ |

## Trap

La dérivée d’un produit n’est *pas* $u'v'$. On le voit avec $x × x$ : on trouverait 1, alors que la dérivée de $x^2$ est $2x$.
