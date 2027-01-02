---
skill: tr-alg
sheet: archimede
---

# Approcher π en Python

## tr-alg-01

- level: bases
- draw: a = 3 | 4 | 5 | 6 ; k = 2..5
- figure: code: n = {a} | for k in range({k}): | → n = 2*n | print(n)
- question: Ce programme compte les côtés d’un polygone. Quel nombre affiche-t-il ?
- expect: number
- answer: {a*2^k}
- wrong: {2*a*k}
- wrong: {a*2^(k-1)}
- wrong: {a*2^(k+1)}
- hint: Combien de fois le nombre de côtés double-t-il ?
- solution: `range({k})` donne {k} tours, et chaque tour double `n` :
- solution: ${a} × 2^{k} = {a*2^k}$

## tr-alg-02

- level: bases
- draw: n = 8 | 10 | 12 | 16 | 20 | 24 | 30
- let: c = round(2*sin(π/n);4)
- question: Un polygone régulier de {n} côtés est dessiné dans un cercle de rayon 1. Son côté mesure environ {dec: c}. Quelle valeur approchée de $π$ donne-t-il ?
- expect: number
- answer: {dec: n*c/2}
- wrong: {dec: n*c}
- wrong: {dec: n*c/4}
- wrong: {dec: c/2}
- hint: Le périmètre du cercle est $2π$ : on prend la moitié de celui du polygone.
- solution: Le périmètre du cercle est $2π$ : $π$ est proche de la moitié du périmètre du polygone.
- solution: ${n} × {dec: c}/2 = {dec: n*c/2}$

## tr-alg-03

- level: bases
- draw: t = 0 | 1 ; n = 6 | 12 | 24 | 48 | 96
- question: Un polygone régulier de {n} côtés est dessiné {if: t = 0 | à l’intérieur d’un cercle de rayon 1, ses sommets sur le cercle | autour d’un cercle de rayon 1, ses côtés touchant le cercle}. Comparez la moitié de son périmètre avec $π$.
- expect: choice
- answer: {if: t = 0 | elle est plus petite que $π$ | elle est plus grande que $π$}
- wrong: {if: t = 0 | elle est plus grande que $π$ | elle est plus petite que $π$}
- wrong: elle est égale à $π$
- hint: La moitié du périmètre du cercle est $π$.
- solution: La moitié du périmètre du cercle est $π$.
- solution: {if: t = 0 | Chaque côté est plus court que son arc : le polygone est plus court que le cercle. | Le polygone entoure le cercle : il est plus long que lui.}
- solution: La moitié de son périmètre est donc plus {if: t = 0 | petite | grande} que $π$.

## tr-alg-04

- level: methodes
- figure: code: from math import sqrt | n = 6 | c = 1 | for k in range(4): | → r = sqrt(4 - c**2) | → c = sqrt(2 - r) | → … | print(n*c/2)
- question: À chaque tour, le polygone a deux fois plus de côtés. Quelle ligne manque ?
- expect: choice
- answer: `n = 2*n`
- wrong: `n = n + 2`
- wrong: `n = n**2`
- wrong: `c = 2*c`
- hint: `n` est le nombre de côtés, `c` est leur longueur.
- solution: `n` est le nombre de côtés : il passe de 6 à 12, puis à 24. On le multiplie par 2.
- solution: La ligne est donc `n = 2*n`. La ligne d’avant calcule déjà la nouvelle longueur `c`.

## tr-alg-05

- level: methodes
- draw: v = 1 | 2 | 3
- question: On part {if: v = 1 | d’un hexagone de côté 1 | {if: v = 2 | d’un carré de côté $√2$ | d’un triangle équilatéral de côté $√3$}}, dans un cercle de rayon 1. Quand on double les côtés, $c$ devient $√(2 - √(4 - c^2))$. Calculez la valeur exacte du nouveau côté.
- expect: number
- answer: {if: v = 3 | 1 | √(2 - √{4 - v})}
- wrong: {if: v = 3 | 2 | √(2 + √{4 - v})}
- wrong: {if: v = 3 | √3/2 | {if: v = 1 | 1/2 | √2/2}}
- wrong: {if: v = 3 | √(2 - √3) | 2 - √{4 - v}}
- hint: Calculez d’abord $c^2$, puis $4 - c^2$.
- solution: $c^2 = {v}$, donc $4 - c^2 = {4 - v}$.
- solution: {if: v = 3 | $√(2 - √1) = √1 = 1$ | Le nouveau côté est $√(2 - √{4 - v})$, et cette écriture ne se simplifie pas facilement.}
- solution: {if: v = 3 | C’est normal : en doublant les 3 côtés du triangle, on obtient l’hexagone, de côté 1. | C’est environ {dec: round(√(2 - √(4 - v));4)}.}

## tr-alg-06

- level: methodes
- draw: a = 3 | 4 | 5 | 6 ; k = 2..6
- question: On part d’un polygone de {a} côtés. À chaque tour de boucle, le nombre de côtés double. Combien de tours faut-il pour arriver à {a*2^k} côtés ?
- expect: number
- answer: {k}
- wrong: {2^k}
- wrong: {k + 1}
- wrong: {2^(k-1)}
- hint: Doublez {a} plusieurs fois, et comptez.
- solution: On compare les deux nombres de côtés :
- solution: ${a*2^k}/{a} = {2^k} = 2^{k}$
- solution: On a multiplié {k} fois par 2 : il faut {k} tours.

## tr-alg-07

- level: defis
- draw: p = 2/10 | 1/10 | 5/100 | 2/100 | 1/100
- figure: code: while ecart > {dec: p}: | → c = sqrt(2 - r) | → r = sqrt(4 - c**2) | → n = 2*n | → ecart = n*c/r - n*c/2 | print(n)
- question: On encadre $π$ en partant de `n = 6`, avec `c = 1` et `r = sqrt(3)`. L’écart entre les deux nombres vaut environ 0,46 pour 6 côtés, 0,11 pour 12, 0,027 pour 24 et 0,007 pour 48. Quel nombre ce programme affiche-t-il ?
- expect: number
- answer: {if: p > 11/100 | 12 | {if: p > 27/1000 | 24 | 48}}
- wrong: {if: p > 11/100 | 6 | {if: p > 27/1000 | 12 | 24}}
- wrong: {if: p > 11/100 | 24 | {if: p > 27/1000 | 48 | 96}}
- wrong: 3
- hint: La boucle continue tant que l’écart est plus grand que {dec: p}.
- solution: La boucle continue tant que l’écart dépasse {dec: p}, et s’arrête au premier écart plus petit.
- solution: {if: p > 11/100 | Pour 6 côtés, 0,46 est trop grand. Pour 12 côtés, 0,11 convient. | {if: p > 27/1000 | Pour 12 côtés, 0,11 est trop grand. Pour 24 côtés, 0,027 convient. | Pour 24 côtés, 0,027 est trop grand. Pour 48 côtés, 0,007 convient.}}
- solution: Le programme affiche {if: p > 11/100 | 12 | {if: p > 27/1000 | 24 | 48}}.

## tr-alg-08

- level: defis
- draw: m = 2..3 ; n = 1..2 ; g = 0 | 1
- where: n < m
- let: h = m^2 + n^2 ; a = g*(m^2 - n^2) + (1 - g)*2*m*n ; b = (1 - g)*(m^2 - n^2) + g*2*m*n ; c = 2*a/h
- question: Dans un cercle de centre $O$ et de rayon 1, un segment $AB$ joint deux points du cercle et mesure ${c}$. Quelle est la distance de $O$ au milieu $H$ de ce segment ?
- expect: number
- answer: {b/h}
- wrong: {1 - a/h}
- wrong: {a/h}
- wrong: {(b/h)^2}
- hint: Le triangle $OHA$ est rectangle en $H$, et $OA = 1$.
- solution: Le triangle $OHA$ est rectangle en $H$, avec $OA = 1$ et $AH = {c}/2 = {a/h}$.
- solution: Théorème de Pythagore :
- solution: $OH^2 = 1 - ({a/h})^2 = {(b/h)^2}$
- solution: $OH = {b/h}$

## tr-alg-09

- level: defis
- draw: v = 1 | 2 | 3
- let: n = (v - 2)*(v - 3)/2*6 + (v - 1)*(3 - v)*4 + (v - 1)*(v - 2)/2*3
- question: Dans un cercle de rayon 1, {if: v = 1 | l’hexagone régulier a pour côté 1 | {if: v = 2 | le carré a pour côté $√2$ | le triangle équilatéral a pour côté $√3$}}. On admet que $π < n × c/√(4 - c^2)$, où $n$ est le nombre de côtés et $c$ leur longueur. Quel nombre exact plus grand que $π$ obtient-on ?
- expect: number
- answer: {if: v = 1 | 2√3 | {if: v = 2 | 4 | 3√3}}
- wrong: {if: v = 1 | 3 | {if: v = 2 | 2√2 | 3√3/2}}
- wrong: {if: v = 1 | 6√3 | {if: v = 2 | 4√2 | √3}}
- wrong: {if: v = 1 | 2 | {if: v = 2 | 8 | 9}}
- hint: Calculez d’abord $4 - c^2$.
- solution: Ici, $n = {n}$ et $c^2 = {v}$, donc $4 - c^2 = {4 - v}$.
- solution: ${if: v = 1 | 6 × 1/√3 = 6√3/3 = 2√3 | {if: v = 2 | 4 × √2/√2 = 4 | 3 × √3/√1 = 3√3}}$
- solution: {if: v = 2 | C’est bien plus grand que $π ≈ 3,14$. | C’est environ {dec: round(n*√v/√(4 - v);2)}, plus grand que $π ≈ 3,14$.} Avec plus de côtés, on s’en approche.

## tr-alg-10

- level: methodes
- figure: code: from math import sqrt | n = 6 | c = 1 | for k in range(4): | → r = sqrt(4 - c**2) | → c = sqrt(2 - r) | → n = 2*n | print(…)
- question: Ici, `n` est le nombre de côtés du polygone, et `c` leur longueur. Le cercle a pour rayon 1. Que faut-il afficher pour approcher $π$ ?
- expect: choice
- answer: `n*c/2`
- wrong: `n*c`
- wrong: `c/2`
- wrong: `n/c`
- hint: Le périmètre du cercle est $2π$.
- solution: Le périmètre du polygone est `n*c`. Il est proche de celui du cercle, $2π$.
- solution: Pour approcher $π$, on affiche sa moitié : `n*c/2`.
