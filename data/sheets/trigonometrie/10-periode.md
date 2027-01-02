---
id: periode-et-parite
level: defis
extra: oui
skills: tr-fon
preview: $f(x + T) = f(x)$
---

# Pour aller plus loin : période et parité

> Une courbe qui se répète n’a pas besoin d’être calculée partout : un seul motif suffit. Encore faut-il connaître sa longueur, et savoir si la courbe a une symétrie.

Une fonction est *périodique*, de période $T$, si $f(x + T) = f(x)$ pour tout $x$. Il suffit alors de la connaître sur un intervalle de longueur $T$. C’est un approfondissement, il n’est pas exigible.

- $f(x + kT) = f(x)$ pour tout entier $k$.
- $cos(ax)$ et $sin(ax)$, avec $a > 0$, ont pour plus petite période $2π/a$.

curve: sin(2x) & sin(x) | x: -2..4 | y: -2..2 | unit: π/2 | numbers

En effet, avec $f(x) = sin(2x)$ : $f(x + π) = sin(2x + 2π) = sin(2x) = f(x)$.

## Multiplier, ajouter

Soit $f(x) = a cos(x) + b$, avec $a > 0$.

curve: 2cos(x) + 1 | x: -2..4 | y: -2..4 | unit: π/2 | numbers

- Son maximum est $b + a$, son minimum est $b - a$. Si $a$ est négatif, c’est l’inverse.
- $b$ est au milieu, et $a$ est la moitié de l’écart entre les deux.
- Sa période reste $2π$. Il en est de même avec un sinus.

## La parité

On calcule $f(-x)$, avec $cos(-x) = cos(x)$ et $sin(-x) = -sin(x)$ :

- si $f(-x) = f(x)$, la fonction est paire ;
- si $f(-x) = -f(x)$, elle est impaire.

Exemple avec $f(x) = x × sin(x)$ : $f(-x) = -x × (-sin(x)) = x × sin(x) = f(x)$. Elle est paire.

## Examples

| Exemple | Explication |
|---|---|
| $cos(4x)$ | période $2π/4 = π/2$ |
| $cos(πx/6)$ | $a = π/6$, période $2π × 6/π = 12$ |
| maximum 7, minimum 1 | $b = (7 + 1)/2 = 4$ et $a = (7 - 1)/2 = 3$ |
| $f$ paire, de période 5 | $f(13) = f(13 - 15) = f(-2) = f(2)$ |

## Trap

Plus $a$ est grand, plus la période de $cos(ax)$ est *petite* : on divise $2π$ par $a$. Et $sin(x) + 1$ n’est ni paire ni impaire.
