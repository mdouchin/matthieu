---
id: archimede
level: methodes
skills: tr-alg
preview: 'circle: | polygon: 6'
---

# Approcher π : la méthode d’Archimède

> Comment calculer $π$ sans calculatrice ? On ne sait pas mesurer exactement un cercle, mais on sait calculer le périmètre d’un polygone. On remplace donc le cercle par un polygone.

Dans un cercle de rayon 1, on dessine un polygone régulier. Plus il a de côtés, plus son périmètre est proche de celui du cercle, $2π$. La *moitié* de son périmètre est donc proche de $π$.

circle: | polygon: 6

- Avec $n$ côtés de longueur $c$, le demi-périmètre est $n × c/2$.
- Chaque côté est plus court que son arc : ce nombre est toujours *plus petit* que $π$.
- L’hexagone a 6 côtés de longueur 1 : on trouve $6 × 1/2 = 3$.

## Doubler le nombre de côtés

On part de l’hexagone, puis on double le nombre de côtés : 12, 24, 48, puis 96. Soit $H$ le milieu d’un côté, et $d$ la distance $OH$.

- Théorème de Pythagore : $d^2 = 1 - (c/2)^2$, donc $d = √(1 - c^2/4) = √(4 - c^2)/2$.
- Le nouveau côté est l’hypoténuse d’un triangle rectangle, de côtés $c/2$ et $1 - d$. Son carré vaut $c^2/4 + (1 - d)^2 = 2 - 2d$.
- Le nouveau côté est donc $√(2 - √(4 - c^2))$.

## Le programme

code: from math import sqrt | n = 6 | c = 1 | for k in range(4): | → r = sqrt(4 - c**2) | → c = sqrt(2 - r) | → n = 2*n | print(n*c/2)

À chaque tour, le nombre de côtés double. Après 4 tours, $n = 96$.

| Côtés | Demi-périmètre |
|---|---|
| 6 | 3 |
| 12 | environ 3,1058 |
| 24 | environ 3,1326 |
| 48 | environ 3,1394 |
| 96 | environ 3,1410 |

## Encadrer π

Un polygone dessiné *autour* du cercle est plus long que lui. Son demi-périmètre est $n × c/√(4 - c^2)$. On obtient un encadrement :

$n × c/2 < π < n × c/√(4 - c^2)$

Avec 96 côtés : $3,1410 < π < 3,1428$. Une boucle `while` continue tant que l’écart entre les deux nombres est trop grand.

## Examples

| Exemple | Explication |
|---|---|
| 12 côtés d’environ 0,5176 | $12 × 0,5176/2 = 3,1056$ |
| carré, $c = √2$ | $4 × √2/2 = 2√2$, environ 2,83 |
| doubler les côtés du carré | $√(2 - √(4 - 2)) = √(2 - √2)$ |
| de 6 à 48 côtés | $6 × 2^3 = 48$, donc 3 tours de boucle |

## Trap

On ne peut pas calculer $sin(π/n)$ avec un ordinateur pour trouver $π$ : il faudrait déjà le connaître ! Ici, on n’utilise que des racines carrées.
