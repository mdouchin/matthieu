---
skill: au-pie
method: Un exposant ne porte que sur ce qui est juste avant lui : $-3^2 = -9$, mais $(-3)^2 = 9$. Et on ne divise jamais par 0.
---

# Les pièges classiques

## au-pie-01

- draw: a = 3..12
- question: Calculez $-{a}^2$.
- expect: number
- answer: {-a^2}
- wrong: {a^2}
- wrong: {-2*a}
- wrong: {2*a}
- solution: L’exposant porte sur {a} seulement, pas sur le signe moins :
- solution: $-{a}^2 = -({a} × {a}) = {-a^2}$

## au-pie-02

- draw: k = 3..9
- question: Développez $({k}x)^2$.
- expect: choice
- answer: ${k^2}x^2$
- wrong: ${k}x^2$
- wrong: ${2*k}x^2$
- wrong: ${k^2}x$
- solution: Le carré porte sur {k} *et* sur $x$ :
- solution: $({k}x)^2 = {k}x × {k}x = {k^2}x^2$

## au-pie-03

- draw: k = 1..3
- question: Calculez $√({9*k^2} + {16*k^2})$.
- expect: number
- answer: {5*k}
- wrong: {7*k}
- wrong: {k}
- wrong: {25*k^2}
- solution: On calcule d’abord la somme, puis la racine :
- solution: $√({9*k^2} + {16*k^2}) = √{25*k^2} = {5*k}$
- solution: La racine d’une somme n’est pas la somme des racines.

## au-pie-04

- draw: a = 2..12
- question: Combien vaut $0/{a}$ ?
- expect: choice
- answer: 0
- wrong: {a}
- wrong: 1
- wrong: Ce calcul n’existe pas
- solution: On partage 0 en {a} parts : chaque part vaut 0.
- solution: C’est le contraire, diviser {a} par 0, qui n’existe pas.

## au-pie-05

- draw: a = 2..12
- question: Combien vaut $({a} - {a})/{a}$, et combien vaut ${a}/({a} - {a})$ ?
- expect: choice
- answer: 0, et le second n’existe pas
- wrong: 0 pour les deux
- wrong: le premier n’existe pas, et 0
- wrong: 1, et le second n’existe pas
- solution: ${a} - {a} = 0$
- solution: Le premier est $0/{a} = 0$. Le second serait une division par 0 : il n’existe pas.

## au-pie-06

- draw: t = 10 | 20 | 30 | 50
- question: Un prix de 100 € augmente de {t} %, puis baisse de {t} %. Quel est le prix final, en euros ?
- expect: number
- answer: {100 - t^2/100}
- wrong: 100
- wrong: {100 - t}
- wrong: {100 + t^2/100}
- solution: Après la hausse, le prix est de {100 + t} €. La baisse porte sur ce nouveau prix :
- solution: ${100 + t} × {dec: 1 - t/100} = {100 - t^2/100}$
- solution: Le prix final est de {100 - t^2/100} €.

## au-pie-07

- question: Vrai ou faux ? Le carré d’un nombre est toujours plus grand que ce nombre.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: Contre-exemple : $0,5^2 = 0,25$, qui est plus petit que 0,5.
- solution: L’affirmation est fausse.

## au-pie-08

- question: Vrai ou faux ? $1/3 = 0,33$.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: $3 × 0,33 = 0,99$, et non 1.
- solution: Le nombre 0,33 est une valeur approchée : l’affirmation est fausse.
