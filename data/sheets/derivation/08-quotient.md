---
id: quotient-derivee
level: methodes
skills: de-quo
preview: $(u/v)' = (u'v - uv')/v^2$
---

# Dériver un inverse ou un quotient

> Un coût moyen, une vitesse moyenne : beaucoup de grandeurs sont des quotients. Comme pour un produit, diviser la dérivée du haut par celle du bas donne un résultat faux.

Là où $v(x)$ n’est pas nul, $(1/v)' = -v'/v^2$ et $(u/v)' = (u'v - uv')/v^2$. Le dénominateur est toujours le carré de $v$.

## La méthode

- On nomme $u$ et $v$, puis on écrit $u'$ et $v'$.
- On remplace dans la formule, avec des parenthèses.
- On réduit le numérateur, et on garde $v^2$ sans le développer.

Exemple avec $f(x) = (2x + 1)/(x - 3)$ : $u'(x) = 2$ et $v'(x) = 1$.

On obtient $f'(x) = (2(x - 3) - (2x + 1))/(x - 3)^2 = -7/(x - 3)^2$.

- Si le numérateur est une constante $k$, on dérive $k × 1/v$ : on obtient $-kv'/v^2$.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = 1/(x^2 + 1)$ | $f'(x) = -(2x)/(x^2 + 1)^2$ |
| $f(x) = x/(x + 1)$ | $f'(x) = 1/(x + 1)^2$ |
| $f(x) = 3/x$ | $f'(x) = -3/x^2$, sans la formule du quotient |

## Trap

En haut, l’ordre compte : on commence par $u'v$, puis on soustrait $uv'$. Pensez aux parenthèses autour de $uv'$.
