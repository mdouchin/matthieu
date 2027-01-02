---
id: monte-carlo
level: methodes
skills: pb-alg
preview: 'code: if x**2 + y**2 <= 1: | → n = n + 1'
---

# Estimer une aire au hasard : Monte-Carlo

> Comment mesurer l’aire d’une forme compliquée, sans formule ? On peut laisser faire le hasard.

On place beaucoup de points *au hasard* dans un carré. La proportion de points qui tombent dans une zone est proche de la part du carré qu’elle occupe. C’est la méthode de *Monte-Carlo*.

darts: circle 200

Le carré a pour côté 1, et la zone est un quart de disque de rayon 1. Son aire est $π/4$. Ici, 163 points sur 200 sont dans la zone : $π/4 ≈ 163/200$, donc $π ≈ 4 × 163/200 = 3,26$.

## Pourquoi cela marche

Un point est placé au hasard dans le carré : il tombe dans la zone avec une probabilité égale à l’aire de la zone divisée par celle du carré. Quand on lance beaucoup de points, la fréquence observée se rapproche de cette probabilité.

## Estimer π

- `random()` donne un nombre au hasard entre 0 et 1. Il en faut deux : l’abscisse et l’ordonnée du point.
- Le point est dans le quart de disque si sa distance à l’origine est plus petite que 1. D’après le théorème de Pythagore, on teste $x^2 + y^2 ≤ 1$.

code: from random import random | n = 0 | for k in range(10000): | → x = random() | → y = random() | → if x**2 + y**2 <= 1: | → → n = n + 1 | print(4*n/10000)

Le résultat est proche de 3,14, mais il change à chaque exécution.

## Estimer l’aire sous la parabole

On cherche l’aire sous la courbe de $f(x) = x^2$, entre 0 et 1. Un point est dans la zone si $y ≤ x^2$ : seule la condition change.

darts: parabola 200

code: from random import random | n = 0 | for k in range(10000): | → x = random() | → y = random() | → if y <= x**2: | → → n = n + 1 | print(n/10000)

Ici, 59 points sur 200 : l’aire est proche de $59/200 = 0,295$. La valeur exacte est $1/3$ : vous le démontrerez en terminale.

## Combien de points ?

| Nombre de points | Écart courant avec π |
|---|---|
| 100 | environ 0,16 |
| 10 000 | environ 0,016 |
| 1 000 000 | environ 0,0016 |

La méthode est simple, mais lente : pour diviser l’écart par 10, il faut 100 fois plus de points.

## Examples

| Exemple | Explication |
|---|---|
| 790 points sur 1 000 dans le quart de disque | $π ≈ 4 × 790/1000 = 3,16$ |
| le point $(0,6 ; 0,7)$ | $0,6^2 + 0,7^2 = 0,85$ : il est dans le quart de disque |
| zone dans un rectangle d’aire 8, 250 points sur 1 000 | aire proche de $8 × 250/1000 = 2$ |

## Trap

La proportion de points n’est pas l’aire de la zone, sauf si l’aire totale est 1. Dans les autres cas, on multiplie par l’aire du rectangle.
