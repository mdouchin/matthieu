---
id: fonctions-cos-sin
level: defis
extra: oui
skills: tr-cou
preview: 'curve: cos(x) | x: -2..4 | y: -2..2 | unit: π/2'
---

# Pour aller plus loin : les fonctions cosinus et sinus

> Une marée monte, descend, puis recommence. Une corde qui vibre aussi. Quelles fonctions ont une courbe qui se répète ainsi ?

À chaque réel $x$, on associe $cos(x)$ ou $sin(x)$. Quand $x$ avance, le point tourne sur le cercle et repasse par les mêmes valeurs : les courbes se *répètent*. C’est un approfondissement, il n’est pas exigible.

## La fonction cosinus

curve: cos(x) | x: -3..3 | y: -2..2 | unit: π/2 | numbers

- Elle est *paire* : $cos(-x) = cos(x)$. L’axe vertical est un axe de symétrie.

table: 0 ; π ; 2π | 1 ↘ -1 ↗ 1

## La fonction sinus

curve: sin(x) | x: -3..3 | y: -2..2 | unit: π/2 | numbers

- Elle est *impaire* : $sin(-x) = -sin(x)$. L’origine est un centre de symétrie.

table: 0 ; π/2 ; 3π/2 ; 2π | 0 ↗ 1 ↘ -1 ↗ 0

## Ce qu’elles ont en commun

- Leur *période* est $2π$ : la courbe est la même, décalée de $2π$.
- Leur maximum est 1, leur minimum est $-1$.
- Comme $sin(x) = cos(x - π/2)$, la courbe de sinus est celle de cosinus, décalée de $π/2$ vers la droite.

## Comparer, encadrer

- Le cosinus est décroissant sur $[0 ; π]$ : il inverse l’ordre. Le sinus est croissant sur $[-π/2 ; π/2]$ : il garde l’ordre.
- Pour encadrer $cos(x)$ sur un intervalle, on fait un tableau de variations. Si l’intervalle contient 0, le maximum est 1.
- Une hauteur entre $-1$ et 1, sans les bornes, est atteinte 2 fois par période.

## Examples

| Exemple | Explication |
|---|---|
| $cos(π/7)$ et $cos(π/5)$ | $π/7 < π/5$, donc $cos(π/7) > cos(π/5)$ |
| $cos(x)$ sur $[π/3 ; π]$ | entre $-1$ et $1/2$ |
| $cos(x)$ sur $[-π/3 ; π/2]$ | entre 0 et 1 |
| $sin(x) = 0,3$ sur $[0 ; 6π]$ | 3 périodes, donc 6 solutions |

## Trap

Sur $[0 ; π]$, un angle plus grand a un cosinus plus *petit*. Et sur $[-π/3 ; π/2]$, le maximum du cosinus n’est pas à une borne.
