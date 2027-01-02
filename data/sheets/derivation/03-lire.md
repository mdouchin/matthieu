---
id: lire-derivee
level: bases
skills: de-lec, de-cou
preview: 'curve: 1/2x^2 - 1 & x - 1.5 | x: -3..3 | y: -3..3 | points: (1 ; -0.5)'
---

# Lire un nombre dérivé sur une courbe

> On n’a pas toujours la formule d’une fonction : parfois, on n’a que sa courbe. Peut-on y lire à quelle vitesse elle monte ou descend en un point ?

Le nombre dérivé $f'(a)$ est la pente de la tangente au point d’abscisse $a$. Pour le lire, on avance de 1 sur la tangente et on regarde de combien elle monte ou descend.

curve: 1/2(x - 1)^2 + 2(x - 1) + 1 & 2x - 1 | x: -4..4 | y: -4..4 | points: (1 ; 1) | numbers

Ici, la tangente passe par $(1 ; 1)$ et $(2 ; 3)$ : elle monte de 2 quand on avance de 1. Donc $f'(1) = 2$, alors que $f(1) = 1$.

| La tangente | Le nombre dérivé |
|---|---|
| monte | $f'(a) > 0$ |
| descend | $f'(a) < 0$ |
| est horizontale | $f'(a) = 0$ |

## Tracer une tangente

- On place le point $(a ; f(a))$.
- On avance de 1, et on monte de $f'(a)$, ou on descend s’il est négatif.
- On trace la droite qui passe par ces deux points.

## Lire son équation

- On lit la pente $m$, puis l’ordonnée $p$ du point où la droite coupe l’axe vertical : $y = mx + p$.

## Examples

| Exemple | Explication |
|---|---|
| elle monte de 3 quand on avance de 2 | $f'(a) = 3/2$ |
| elle descend de 1 quand on avance de 1 | $f'(a) = -1$ |
| au sommet d’une parabole | $f'(a) = 0$ |

## Trap

On lit la pente sur la *tangente*, pas sur la courbe. Et on regarde les graduations : un carreau ne vaut pas toujours 1.
