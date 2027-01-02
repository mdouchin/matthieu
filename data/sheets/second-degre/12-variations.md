---
id: variations
level: methodes
skills: sd-var, sd-pro
preview: $α = -b/(2a)$
---

# Variations et optimisation

> Quel prix rapporte le plus ? Quelles dimensions donnent la plus grande aire ? Il s’agit de trouver le point le plus haut, ou le plus bas, d’une courbe.

Une fonction du second degré change de sens une seule fois, en $α = -b/(2a)$. Elle a un minimum si $a > 0$, un maximum si $a < 0$, égal à $β = f(α)$.

curve: x^2 - 4x + 1 | x: -1..5 | y: -4..3 | points: (2 ; -3) | names: se (α;β) | axis: 2

Ici, $f(x) = x^2 - 4x + 1$ : la courbe descend jusqu’à $α = 2$, puis elle remonte. Son minimum est $β = -3$.

| $x$ | de $-∞$ à $α$ | $α$ | de $α$ à $+∞$ |
|---|---|---|---|
| si $a > 0$ | $↘$ décroît | $β$, minimum | $↗$ croît |
| si $a < 0$ | $↗$ croît | $β$, maximum | $↘$ décroît |

- $α$ est aussi le milieu des racines, quand il y en a deux.
- Deux nombres à la même distance de $α$ ont la même image.

## Dresser un tableau de variations

Exemple : $f(x) = x^2 - 4x + 1$ sur $[0 ; 5]$.

table: 0 ; 2 ; 5 | 1 ↘ -3 ↗ 6

- On calcule $α$ : ici, $α = 4/2 = 2$.
- Le signe de $a$ donne le sens des flèches.
- On calcule l’image de $α$ et celles des bornes : $f(0) = 1$, $f(2) = -3$ et $f(5) = 6$.
- Si $α$ n’est pas dans l’intervalle, il n’y a qu’une seule flèche.

## Compter les solutions de f(x) = k

- On regarde combien de flèches passent par la valeur $k$.
- Si $a > 0$ : deux solutions si $k > β$, une si $k = β$, aucune si $k < β$.

## Résoudre un problème d’optimisation

- On choisit l’inconnue $x$, et on dit entre quelles valeurs elle varie.
- On exprime la quantité à optimiser en fonction de $x$.
- On calcule $α$, on vérifie qu’il est dans l’intervalle, puis on calcule $f(α)$.
- On répond à la question avec une phrase et l’unité.

## Examples

| Exemple | Explication |
|---|---|
| $f(x) = x^2 - 6x + 1$ | $α = 3$ et $f(3) = -8$ : minimum $-8$ |
| $g(x) = -2x^2 + 8x$ | $α = 2$ et $g(2) = 8$ : maximum 8 |
| un rectangle de périmètre 20 | $A(x) = x(10 - x)$, maximale pour $x = 5$ : c’est un carré, d’aire 25 |

## Trap

Le minimum est la valeur $β$, et il est *atteint en* $α$. Ne confondez pas les deux coordonnées du sommet.
