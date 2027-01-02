---
id: exp-etudier
level: methodes
skills: ex-etu
preview: $f'(x) = xe^x$
---

# Étudier une fonction avec une exponentielle

> Pour connaître les variations d’une fonction, on cherche le signe de sa dérivée. Avec une exponentielle, ce signe semble compliqué. Il devient simple avec la bonne écriture.

On dérive, on factorise par l’exponentielle, puis on étudie le signe de l’*autre* facteur : une exponentielle est toujours positive.

## Un exemple complet

Soit $f(x) = (x - 1)e^x$.

- Dérivée : $f'(x) = 1 × e^x + (x - 1)e^x = xe^x$.
- Signe : $e^x > 0$, donc $f'(x)$ a le signe de $x$.
- Image en 0 : $f(0) = (0 - 1) × e^0 = -1$.

table: -∞ ; 0 ; +∞ | - + | ↘ -1 ↗

curve: (x - 1)e^x | x: -5..2 | y: -2..5 | points: (0 ; -1)

La fonction a un minimum, $-1$, atteint en 0.

## La tangente

La tangente en $a$ a pour équation $y = f(a) + f'(a)(x - a)$. Ici, en 1 : $f(1) = 0$ et $f'(1) = e$, donc $y = e(x - 1) = ex - e$.

## Établir une inégalité

Pour montrer que $e^x ≥ x + 1$, on étudie la différence $g(x) = e^x - x - 1$.

- $g'(x) = e^x - 1$, négatif avant 0 et positif après.
- Le minimum de $g$ est $g(0) = 0$ : donc $g(x) ≥ 0$ pour tout $x$.

Plus généralement, $e^x ≥ e^a$ équivaut à $x ≥ a$ : c’est ainsi que l’on trouve le signe de $e^x - e^a$.

## Examples

| Exemple | Explication |
|---|---|
| $f'(x) = (2x - 6)e^x$ | négatif avant 3, positif après : minimum en 3 |
| $f(x) = xe^(-x)$ | $f'(x) = (1 - x)e^(-x)$ : maximum en 1, égal à $1/e$ |
| $f(x) = e^x - xe^2$ | $f'(x) = e^x - e^2$ : minimum en 2, égal à $e^2 - 2e^2 = -e^2$ |
| $f'(x) = -4e^(-x)$ | toujours négatif : $f$ est décroissante |

## Trap

On ne cherche pas quand $e^x$ s’annule : cela n’arrive jamais. Seul l’autre facteur donne les changements de signe.
