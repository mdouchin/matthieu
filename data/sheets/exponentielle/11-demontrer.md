---
id: exp-demontrer
level: defis
extra: oui
skills: ex-dem
preview: $f(x) × f(-x) = 1$
---

# Pour aller plus loin : démontrer les propriétés

> Les règles de l’exponentielle ressemblent à celles des puissances. Mais une ressemblance n’est pas une preuve : d’où viennent-elles ?

Tout vient de deux informations : $f' = f$ et $f(0) = 1$. On peut en déduire que $f$ ne s’annule jamais, qu’elle est unique, et qu’elle transforme les sommes en produits. C’est un approfondissement, il n’est pas exigible.

## L’idée commune

Pour montrer qu’une expression ne dépend pas de $x$, on la considère comme une fonction, et on montre que sa dérivée est nulle. Elle est donc *constante*, et on trouve sa valeur en 0.

- La dérivée de $f(-x)$ est $-f'(-x)$. Ici, $f' = f$ : c’est $-f(-x)$.
- La dérivée de $f(x + y)$, où $y$ est fixé, est $f'(x + y) = f(x + y)$.

## Elle ne s’annule pas

Soit $g(x) = f(x) × f(-x)$. Alors $g'(x) = f(x)f(-x) - f(x)f(-x) = 0$.

Donc $g$ est constante, égale à $g(0) = 1$. Le produit $f(x) × f(-x)$ vaut toujours 1 : $f(x)$ n’est jamais nul.

## Elle est unique

Si $g' = g$ et $g(0) = 1$, on étudie le quotient $g/f$. Sa dérivée est nulle : il est constant, égal à 1.

## Examples

| Exemple | Explication |
|---|---|
| dérivée de $f(x)f(-x)$ | $f'(x)f(-x) + f(x) × (-f'(-x)) = 0$ |
| $f(x) = (f(x/2))^2$ | un carré non nul : $f(x) > 0$ |

## Trap

On ne peut pas utiliser les règles de calcul pour les démontrer : ici, on part *seulement* de $f' = f$ et de $f(0) = 1$.
