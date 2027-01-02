---
id: cosinus-sinus
level: bases
skills: tr-cer
preview: 'circle: M 0.9 | drop'
---

# Cosinus et sinus d’un réel

> Au collège, le cosinus se calcule dans un triangle rectangle, pour un angle aigu. Mais une roue tourne bien plus loin. Pour dire où est le point, il faut ses deux *coordonnées*, quel que soit l’angle.

Soit $M$ le point du cercle trigonométrique associé à $x$. Son abscisse est le *cosinus* de $x$, et son ordonnée est le *sinus* de $x$ : $M(cos(x) ; sin(x))$.

circle: M 0.9 | drop

- Le cosinus se lit sur l’axe horizontal, le sinus sur l’axe vertical.
- Pour un angle aigu, on retrouve le cosinus et le sinus du triangle rectangle, avec une hypoténuse de longueur 1.
- Un tour de plus ne change pas le point : $cos(x + 2kπ) = cos(x)$ et $sin(x + 2kπ) = sin(x)$, avec $k$ entier.

## Entre −1 et 1

Le cercle a pour rayon 1 : $-1 ≤ cos(x) ≤ 1$ et $-1 ≤ sin(x) ≤ 1$, pour tout $x$. Toutes ces valeurs sont prises.

- Pour encadrer $3cos(x) + 5$, on multiplie par 3, puis on ajoute 5 : de $-3 + 5 = 2$ à $3 + 5 = 8$.

## Aux quatre points des axes

| $x$ | $0$ | $π/2$ | $π$ | $3π/2$ |
|---|---|---|---|---|
| $cos(x)$ | 1 | 0 | $-1$ | 0 |
| $sin(x)$ | 0 | 1 | 0 | $-1$ |

## Le signe

| $x$ entre | $cos(x)$ | $sin(x)$ |
|---|---|---|
| $0$ et $π/2$ | + | + |
| $π/2$ et $π$ | − | + |
| $π$ et $3π/2$ | − | − |
| $3π/2$ et $2π$ | + | − |

Pour un réel sans $π$, on compare avec $π/2 ≈ 1,57$, $π ≈ 3,14$, $3π/2 ≈ 4,71$ et $2π ≈ 6,28$.

## Sur un cercle de rayon R

On multiplie tout par $R$ : le point a pour coordonnées $(R × cos(x) ; R × sin(x))$.

## Examples

| Exemple | Explication |
|---|---|
| $M(3/5 ; -4/5)$ | $cos(x) = 3/5$ et $sin(x) = -4/5$ |
| $cos(5π)$ | $cos(π + 4π) = cos(π) = -1$ |
| signe de $sin(4)$ | 4 est entre $3,14$ et $4,71$ : négatif |
| $2cos(x) - 1$ | compris entre $-3$ et $1$ |

## Trap

L’ordre compte : le cosinus d’abord, c’est l’abscisse ; le sinus ensuite, c’est l’ordonnée. Et deux réels différents peuvent avoir le même cosinus.
