---
id: angles-associes
level: methodes
skills: tr-ass
preview: $cos(π - x) = -cos(x)$
---

# Angles associés

> On connaît quelques cosinus et sinus dans le premier quart du cercle. Faut-il tout recommencer pour les trois autres quarts ? Non : les symétries du cercle suffisent.

Les points associés à $x$, $-x$, $π - x$ et $π + x$ sont symétriques les uns des autres. Ils ont donc le même cosinus et le même sinus, *au signe près*.

circle: x 0.5 ; π-x π-0.5 ; π+x π+0.5 ; -x -0.5 | drop

| Réel | Symétrie | Cosinus | Sinus |
|---|---|---|---|
| $-x$ | axe horizontal | $cos(x)$ | $-sin(x)$ |
| $π - x$ | axe vertical | $-cos(x)$ | $sin(x)$ |
| $π + x$ | centre $O$ | $-cos(x)$ | $-sin(x)$ |

- Il n’y a rien à retenir de plus que le dessin : on place $x$ dans le premier quart, puis on lit les signes.

## Calculer un cosinus ou un sinus

- On enlève des tours complets pour revenir sur un seul tour.
- On écrit l’angle avec $π$ : $5π/6 = π - π/6$, $4π/3 = π + π/3$.
- Entre $3π/2$ et $2π$, on enlève un tour : $11π/6 - 2π = -π/6$.
- On remplace par la valeur remarquable, avec le bon signe.

Exemple : $cos(5π/6) = cos(π - π/6) = -cos(π/6) = -√3/2$.

## Avec un angle droit

La symétrie par rapport à la diagonale échange l’abscisse et l’ordonnée : le cosinus devient le sinus.

| Réel | Cosinus | Sinus |
|---|---|---|
| $π/2 - x$ | $sin(x)$ | $cos(x)$ |
| $π/2 + x$ | $-sin(x)$ | $cos(x)$ |

## Examples

| Exemple | Explication |
|---|---|
| $sin(-π/4)$ | $-sin(π/4) = -√2/2$ |
| $sin(2π/3)$ | $sin(π - π/3) = sin(π/3) = √3/2$ |
| $cos(7π/6)$ | $cos(π + π/6) = -cos(π/6) = -√3/2$ |
| $cos(13π/6)$ | $cos(π/6 + 2π) = cos(π/6) = √3/2$ |
| $3cos(-x) + cos(π + x)$ | $3cos(x) - cos(x) = 2cos(x)$ |

## Trap

Le signe ne sort pas toujours : $sin(-x) = -sin(x)$, mais $cos(-x) = cos(x)$. En cas de doute, placez les deux points sur le cercle.
