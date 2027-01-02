---
id: exp-deriver
level: methodes
skills: ex-der
preview: $(e^(ax))' = ae^(ax)$
---

# Dériver avec des exponentielles

> Une quantité peut croître comme $e^(2x)$, ou diminuer comme $e^(-x)$. À quelle vitesse ? Il faut savoir dériver une exponentielle dont l’exposant a un coefficient.

La dérivée de $e^x$ est $e^x$. Pour tout réel $a$, la dérivée de $e^(ax)$ est $ae^(ax)$ : le coefficient $a$ passe devant.

curve: e^(2x) & 2x + 1 | x: -4..3 | y: -2..6 | points: (0 ; 1)

Pour $f(x) = e^(2x)$, la tangente en 0 a pour pente 2 : $f'(0) = 2e^0 = 2$.

| Fonction | Dérivée |
|---|---|
| $e^x$ | $e^x$ |
| $e^(3x)$ | $3e^(3x)$ |
| $e^(-x)$ | $-e^(-x)$ |
| $5e^(-2x)$ | $5 × (-2)e^(-2x) = -10e^(-2x)$ |

## Un produit

On utilise $(uv)' = u'v + uv'$, puis on met l’exponentielle en facteur.

Exemple avec $f(x) = (2x + 1)e^x$ : $u(x) = 2x + 1$, $u'(x) = 2$, $v(x) = e^x$ et $v'(x) = e^x$.

$f'(x) = 2e^x + (2x + 1)e^x = (2x + 3)e^x$

Exemple avec $f(x) = xe^(3x)$ : $f'(x) = 1 × e^(3x) + x × 3e^(3x) = (1 + 3x)e^(3x)$.

## Un quotient

- On utilise $(u/v)' = (u'v - uv')/v^2$.
- Quand $e^x$ est au dénominateur, on écrit plutôt $1/e^x = e^(-x)$, et on dérive un produit.
- Pour un inverse : $(1/v)' = -v'/v^2$.

## Examples

| Exemple | Explication |
|---|---|
| $4e^x - 3x + 7$ | $4e^x - 3$ |
| $x^2e^x$ | $2xe^x + x^2e^x = (x^2 + 2x)e^x$ |
| $e^x/x$ | $(e^x × x - e^x × 1)/x^2 = ((x - 1)e^x)/x^2$ |
| $x/e^x = xe^(-x)$ | $e^(-x) - xe^(-x) = (1 - x)e^(-x)$ |
| $1/(1 + e^x)$ | $-e^x/(1 + e^x)^2$ |

## Trap

La dérivée de $e^(3x)$ n’est pas $e^(3x)$ : n’oubliez pas le facteur 3. Et l’exposant ne change jamais.
