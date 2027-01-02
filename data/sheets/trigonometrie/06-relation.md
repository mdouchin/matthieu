---
id: relation-trigonometrique
level: methodes
skills: tr-rel
preview: $cos^2(x) + sin^2(x) = 1$
---

# Du cosinus au sinus

> Un point du cercle reste à la distance 1 du centre : ses deux coordonnées sont donc liées. Si l’on connaît l’une, peut-on trouver l’autre sans chercher l’angle ?

Pour tout réel $x$, $cos^2(x) + sin^2(x) = 1$. C’est le théorème de Pythagore dans le cercle de rayon 1. Si l’on connaît le cosinus, on trouve donc le sinus, et inversement.

circle: M 0.9 | drop

## La méthode

- On isole le carré : $sin^2(x) = 1 - cos^2(x)$.
- On calcule, puis on prend la racine : il y a deux valeurs possibles, opposées.
- On choisit le signe avec le quart de cercle où se trouve $x$.

Exemple avec $cos(x) = -3/5$ et $x$ entre $π/2$ et $π$ : $sin^2(x) = 1 - 9/25 = 16/25$. Le sinus est positif dans ce quart, donc $sin(x) = 4/5$.

## Simplifier une expression

- On remplace $cos^2(x) + sin^2(x)$ par 1, ou $sin^2(x)$ par $1 - cos^2(x)$.
- On développe avec l’identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$ :

$(cos(x) + sin(x))^2 = 1 + 2cos(x)sin(x)$

- De même, $(cos(x) - sin(x))^2 = 1 - 2cos(x)sin(x)$.

## Quand sinus et cosinus sont liés

Si $sin(x) = 2cos(x)$, on remplace : $cos^2(x) + 4cos^2(x) = 1$, donc $cos^2(x) = 1/5$. On écrit $1/√5 = √5/5$.

## Examples

| Exemple | Explication |
|---|---|
| $5cos^2(x) + 2sin^2(x)$ | $5cos^2(x) + 2 - 2cos^2(x) = 3cos^2(x) + 2$ |
| $sin(x) = 1/3$, $x$ entre $0$ et $π/2$ | $cos^2(x) = 1 - 1/9 = 8/9$, donc $cos(x) = √8/3 = 2√2/3$ |
| $cos(x) + sin(x) = 1/2$ | $1 + 2cos(x)sin(x) = 1/4$, donc $cos(x)sin(x) = -3/8$ |

## Trap

La racine ne donne que la valeur positive. Sans savoir où est $x$, on ne peut pas choisir le signe.
