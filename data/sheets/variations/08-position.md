---
id: position
level: methodes
skills: va-pos
preview: $f(x) - g(x) > 0$
---

# Comparer deux courbes

> Deux tarifs : lequel est le moins cher, et à partir de quelle quantité ? Cela revient à comparer deux courbes.

Pour savoir quelle courbe est au-dessus de l’autre, on étudie le signe de la différence $f(x) - g(x)$.

Exemple avec $f(x) = x^2 - 2$ et $g(x) = x$ : $f(x) - g(x) = x^2 - x - 2 = (x + 1)(x - 2)$.

curve: x^2 - 2 & x | x: -4..4 | y: -3..5 | points: (-1 ; -1) (2 ; 2)

La parabole est en dessous de la droite entre $-1$ et 2, au-dessus ailleurs.

| Signe de $f(x) - g(x)$ | Position |
|---|---|
| positif | la courbe de $f$ est au-dessus |
| négatif | la courbe de $f$ est en dessous |
| nul | les deux courbes se rencontrent |

## Trouver le signe de la différence

- On factorise : facteur commun, identité remarquable, ou racines avec $Δ$.
- Avec une fraction, on réduit d’abord au même dénominateur.

## Une courbe et sa tangente

- On écrit l’équation de la tangente.
- On étudie la différence. Elle contient toujours un facteur $(x - a)^2$, qui est positif ou nul.

## Examples

| Exemple | Explication |
|---|---|
| $x^2$ et sa tangente en 1 | $x^2 - 2x + 1 = (x - 1)^2 ≥ 0$, avec $a^2 - 2ab + b^2$ : au-dessus |
| $x^3$ et $x^2$ | $x^2(x - 1)$ : au-dessus pour $x > 1$ |
| $1/x$ et $x$, pour $x > 0$ | $(1 - x^2)/x = ((1 - x)(1 + x))/x$ : au-dessus avant 1 |

## Trap

On n’écrit pas $x^3 > x^2$ « donc $x > 1$ » en divisant sans réfléchir : on factorise la différence, puis on étudie son signe.
