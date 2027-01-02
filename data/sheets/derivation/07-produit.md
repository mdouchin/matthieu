---
id: produit-derivee
level: methodes
skills: de-pro
preview: $(uv)' = u'v + uv'$
---

# Dériver un produit

> La dérivée d’un produit est-elle le produit des dérivées ? Essayons avec $x × x$ : on trouverait $1 × 1$, donc 1, alors que la dérivée de $x^2$ est $2x$. Il faut une autre règle.

La dérivée d’un produit est $(uv)' = u'v + uv'$ : chaque facteur est dérivé à son tour, pendant que l’autre ne change pas.

plan: 9 6 | shape: 0,0 7,0 7,9/2 0,9/2 | zone: 7,0 9,0 9,9/2 7,9/2 | zone: 0,9/2 7,9/2 7,6 0,6 | gap: 7,9/2 9,9/2 9,6 7,6 | label: 7/2,9/4 c uv | label: 7/2,0 n u | label: 0,9/4 w v | label: 8,9/4 c u′v | label: 7/2,21/4 c uv′

Un rectangle de côtés $u$ et $v$ grandit. Son aire $uv$ gagne deux bandes : l’une vient de la hausse de $u$, l’autre de celle de $v$. Le petit coin est négligeable.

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
