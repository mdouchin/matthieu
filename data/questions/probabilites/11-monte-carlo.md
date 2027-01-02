---
skill: pb-alg
sheet: monte-carlo
---

# Monte-Carlo en Python

## pb-alg-01

- level: bases
- draw: n = 770..800
- where: n ≠ 785
- question: On place 1 000 points au hasard dans un carré de côté 1. {n} d’entre eux tombent dans le quart de disque de rayon 1. Quelle valeur approchée de $π$ obtient-on ?
- expect: number
- answer: {dec: 4*n/1000}
- wrong: {dec: n/1000}
- wrong: {dec: 2*n/1000}
- wrong: {dec: 4*(1000 - n)/1000}
- hint: L’aire du quart de disque est $π/4$.
- solution: L’aire du quart de disque est $π/4$, et celle du carré est 1.
- solution: Donc $π/4 ≈ {n}/1000 = {dec: n/1000}$.
- solution: $4 × {dec: n/1000} = {dec: 4*n/1000}$

## pb-alg-02

- level: bases
- draw: a = 2..9 ; b = 2..9 ; z = 1..20
- where: z < a*b ; z ≠ a*b - z
- question: Un rectangle a pour côtés {a} et {b}. Il contient une zone d’aire {z}. On place un point au hasard dans le rectangle. Quelle est la probabilité qu’il tombe dans la zone ?
- expect: number
- answer: {z/(a*b)}
- wrong: {1/z}
- wrong: {z/(a + b)}
- wrong: {(a*b - z)/(a*b)}
- hint: Comparez l’aire de la zone à celle du rectangle.
- solution: L’aire du rectangle est ${a} × {b} = {a*b}$.
- solution: La probabilité est l’aire de la zone divisée par celle du rectangle : ${if: gcd(z;a*b) = 1 | {z/(a*b)} | {z}/{a*b} = {z/(a*b)}}$.

## pb-alg-03

- level: bases
- draw: a = 3..9 ; b = 3..9
- where: a*a + b*b ≠ 100 ; abs(a*a + b*b - 100) < 40
- figure: code: if x**2 + y**2 <= 1: | → n = n + 1
- question: Un point a pour abscisse `x = {dec: a/10}` et pour ordonnée `y = {dec: b/10}`. Ces lignes le comptent-elles ?
- expect: choice
- answer: {if: a*a + b*b < 100 | oui, il est dans le quart de disque | non, il est en dehors du quart de disque}
- wrong: {if: a*a + b*b < 100 | non, il est en dehors du quart de disque | oui, il est dans le quart de disque}
- hint: Calculez $x^2 + y^2$, et comparez avec 1.
- solution: ${dec: a/10}^2 + {dec: b/10}^2 = {dec: a*a/100} + {dec: b*b/100} = {dec: (a*a + b*b)/100}$
- solution: Ce nombre est plus {if: a*a + b*b < 100 | petit | grand} que 1 : le point est {if: a*a + b*b < 100 | dans le quart de disque, et `n` augmente de 1 | en dehors du quart de disque, et `n` ne change pas}.

## pb-alg-04

- level: methodes
- draw: m = 2 | 3
- figure: code: from random import random | n = 0 | for k in range(10000): | → x = random() | → y = random() | → … | → → n = n + 1 | print(n/10000)
- question: On veut estimer l’aire sous la courbe de $f(x) = x^{m}$, entre 0 et 1. Quelle ligne manque ?
- expect: choice
- answer: `if y <= x**{m}:`
- wrong: `if x <= y**{m}:`
- wrong: `if x**2 + y**2 <= 1:`
- wrong: `while y <= x**{m}:`
- hint: Un point est sous la courbe si son ordonnée est plus petite que $f(x)$.
- solution: Le point $(x ; y)$ est sous la courbe si $y ≤ x^{m}$ : la ligne est `if y <= x**{m}:`.
- solution: Avec `while`, le programme tournerait sans fin au premier point sous la courbe : `x` et `y` ne changent pas dans cette boucle.

## pb-alg-05

- level: methodes
- draw: k = 2..5 ; n = 320..345
- question: On place 1 000 points au hasard dans le rectangle où $0 ≤ x ≤ {k}$ et $0 ≤ y ≤ {k^2}$. {n} points sont sous la parabole d’équation $y = x^2$. Quelle valeur approchée de l’aire sous la parabole obtient-on ?
- expect: number
- answer: {dec: k^3*n/1000}
- wrong: {dec: n/1000}
- wrong: {dec: k*n/1000}
- wrong: {dec: k^3*(1000 - n)/1000}
- hint: Calculez d’abord l’aire du rectangle.
- solution: L’aire du rectangle est ${k} × {k^2} = {k^3}$.
- solution: La zone en occupe une proportion proche de ${n}/1000 = {dec: n/1000}$.
- solution: ${k^3} × {dec: n/1000} = {dec: k^3*n/1000}$

## pb-alg-06

- level: methodes
- draw: k = 2..9
- question: `random()` donne un nombre au hasard entre 0 et 1. Quelle ligne donne une abscisse au hasard entre 0 et {k} ?
- expect: choice
- answer: `x = {k}*random()`
- wrong: `x = random() + {k}`
- wrong: `x = random()/{k}`
- wrong: `x = random()**{k}`
- hint: Que deviennent les nombres 0 et 1 dans chaque calcul ?
- solution: Quand on multiplie par {k}, l’intervalle $[0 ; 1]$ devient $[0 ; {k}]$ : la ligne est `x = {k}*random()`.
- solution: Avec `random() + {k}`, on obtiendrait un nombre entre {k} et {k + 1}.

## pb-alg-07

- level: methodes
- draw: p = 20 | 25 | 30 | 40 | 60 | 75 | 80 ; n = 2..9
- question: Une zone occupe {p} % d’un carré. On place {1000*n} points au hasard dans ce carré. Combien de points, environ, doivent tomber dans la zone ?
- expect: number
- answer: {10*n*p}
- wrong: {1000*n - 10*n*p}
- wrong: {n*p}
- wrong: {1000*n/2}
- hint: La fréquence observée est proche de la probabilité.
- solution: Chaque point tombe dans la zone avec une probabilité de ${dec: p/100}$.
- solution: ${1000*n} × {dec: p/100} = {10*n*p}$
- solution: Le nombre observé sera proche de {10*n*p}, mais rarement égal.

## pb-alg-08

- level: defis
- draw: r = 2..6 ; n = 770..800
- where: n ≠ 785
- question: Un disque de rayon {r} est dessiné dans un carré de côté {2*r}. Sur 1 000 points placés au hasard dans le carré, {n} sont dans le disque. Quelle valeur approchée de l’*aire du disque* obtient-on ?
- expect: number
- answer: {dec: 4*r^2*n/1000}
- wrong: {dec: 4*n/1000}
- wrong: {dec: r^2*n/1000}
- wrong: {dec: 2*r*n/1000}
- hint: On multiplie la proportion de points par l’aire du carré.
- solution: L’aire du carré est ${2*r}^2 = {4*r^2}$.
- solution: ${4*r^2} × {n}/1000 = {dec: 4*r^2*n/1000}$
- solution: L’aire exacte est $π × {r}^2 = {r^2}π$. En divisant par {r^2}, on retrouve $π ≈ {dec: 4*n/1000}$.

## pb-alg-09

- level: defis
- draw: f = 2..5 ; n = 1..9
- question: Avec $N$ points, l’écart courant entre le résultat et la vraie valeur est proportionnel à $1/√N$. Avec {1000*n} points, cet écart est trop grand. Combien de points faut-il pour le diviser par {f} ?
- expect: number
- answer: {1000*n*f^2}
- wrong: {1000*n*f}
- wrong: {1000*n*(f^2 + 1)}
- wrong: {1000*n*f^3}
- hint: Par quel nombre faut-il multiplier $N$ pour que $√N$ soit multiplié par {f} ?
- solution: Pour diviser $1/√N$ par {f}, il faut multiplier $√N$ par {f}.
- solution: $√({f^2} × N) = {f}√N$ : il faut donc {f^2} fois plus de points.
- solution: ${f^2} × {1000*n} = {1000*n*f^2}$

## pb-alg-10

- level: defis
- draw: a = 3..9 ; b = 3..9 ; c = 3..9 ; d = 1..8 ; e = 1..8 ; f = 1..8
- where: a ≠ b ; b ≠ c ; a ≠ c ; a*a ≠ 10*d ; b*b ≠ 10*e ; c*c ≠ 10*f
- let: u = (1 + sign(a*a - 10*d))/2 ; v = (1 + sign(b*b - 10*e))/2 ; w = (1 + sign(c*c - 10*f))/2 ; n = u + v + w
- figure: code: X = [{dec: a/10}, {dec: b/10}, {dec: c/10}] | Y = [{dec: d/10}, {dec: e/10}, {dec: f/10}] | n = 0 | for i in range(3): | → if Y[i] <= X[i]**2: | → → n = n + 1 | print(n)
- question: Les listes `X` et `Y` contiennent les abscisses et les ordonnées de trois points. Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {n}
- wrong: {if: n = 0 | 1 | 0}
- wrong: {if: n < 2 | 2 | 1}
- wrong: {if: n = 3 | 2 | 3}
- hint: Pour chaque point, comparez l’ordonnée avec le carré de l’abscisse.
- solution: ${dec: a/10}^2 = {dec: a*a/100}$, et ${dec: d/10}$ est plus {if: u = 1 | petit : ce point est compté | grand : ce point n’est pas compté}.
- solution: ${dec: b/10}^2 = {dec: b*b/100}$, et ${dec: e/10}$ est plus {if: v = 1 | petit : ce point est compté | grand : ce point n’est pas compté}.
- solution: ${dec: c/10}^2 = {dec: c*c/100}$, et ${dec: f/10}$ est plus {if: w = 1 | petit : ce point est compté | grand : ce point n’est pas compté}.
- solution: Le programme affiche le nombre de points sous la parabole : {n}.
