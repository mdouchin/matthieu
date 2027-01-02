---
id: equations-cercle
level: defis
extra: oui
skills: tr-equ
preview: $cos(x) = 1/2$
---

# Pour aller plus loin : équations sur le cercle

> Jusqu’ici, on connaissait l’angle et on cherchait la position. Voici la question inverse : pour quels angles une cabine de grande roue est-elle à une position donnée ?

Résoudre $cos(x) = 1/2$, c’est chercher les points du cercle d’abscisse $1/2$. Il y en a deux, symétriques. C’est un approfondissement, il n’est pas exigible.

circle: π/3 ; -π/3 | x: 1/2

Dans $]-π ; π]$, les solutions sont $-π/3$ et $π/3$. Dans $[0 ; 2π[$, ce sont $π/3$ et $2π - π/3 = 5π/3$.

## Avec un cosinus, avec un sinus

- $cos(x) = cos(a)$ : les points de $a$ et $-a$.
- $sin(x) = sin(a)$ : les points de $a$ et $π - a$.
- On choisit ensuite les réels de l’intervalle demandé.
- Au-delà de 1, ou en dessous de $-1$, il n’y a aucune solution. Pour 1 ou $-1$, il y a un seul point.

circle: π/6 ; 5π/6 | y: 1/2

## Une inéquation

On résout l’équation, puis on garde la bonne partie du cercle. Ici, $cos(x) ≥ 1/2$ :

circle: π/3 ; -π/3 | x: 1/2 | zone: -π/3 ; π/3

Dans $]-π ; π]$, $S = [-π/3 ; π/3]$. Pour $cos(x) ≤ 1/2$, on garde le reste : $S = ]-π ; -π/3] ∪ [π/3 ; π]$.

## Se ramener à ces équations

- $2cos(x) + 1 = 0$ : on isole, $cos(x) = -1/2$.
- $4cos^2(x) = 3$ : $cos^2(x) = 3/4$, donc $cos(x) = √3/2$ ou $cos(x) = -√3/2$.
- $2cos^2(x) - cos(x) - 1 = 0$ : on pose $X = cos(x)$ et on résout $2X^2 - X - 1 = 0$.
- $cos(2x) = 1/2$ : on cherche d’abord $2x$, dans un intervalle deux fois plus grand, puis on divise par 2.

## Examples

| Exemple | Explication |
|---|---|
| $sin(x) = √2/2$ dans $[0 ; 2π[$ | $x = π/4$ ou $x = 3π/4$ |
| $sin(x) = -1/2$ dans $[0 ; 2π[$ | $x = 7π/6$ ou $x = 11π/6$ |
| $sin(x) > 1/2$ dans $[0 ; 2π[$ | $S = ]π/6 ; 5π/6[$ |
| $X = 1$ ou $X = -1/2$ dans $]-π ; π]$ | $x = 0$, ou $x = -2π/3$ ou $x = 2π/3$ |
| $cos(2x) = 0$ dans $[0 ; π]$ | $2x = π/2$ ou $2x = 3π/2$, donc $x = π/4$ ou $x = 3π/4$ |

## Trap

Les mêmes points s’écrivent autrement selon l’intervalle. Et il y a presque toujours *deux* solutions sur un tour : ne vous arrêtez pas à celle que vous connaissez.
