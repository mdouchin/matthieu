---
skill: au-cub
method: Les carrés de 1 à 15 se savent par cœur : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196 et 225.
---

# Carrés et cubes

## au-cub-01

- draw: n = 11..15
- question: Calculez ${n}^2$.
- expect: number
- answer: {n^2}
- wrong: {2*n}
- wrong: {(n - 1)^2}
- wrong: {(n + 1)^2}
- solution: C’est un carré à savoir par cœur :
- solution: ${n}^2 = {n} × {n} = {n^2}$

## au-cub-02

- draw: n = 6..15
- question: Calculez $√{n^2}$.
- expect: number
- answer: {n}
- wrong: {n - 1}
- wrong: {n + 1}
- wrong: {n^2/2}
- solution: On cherche le nombre positif dont le carré est {n^2} :
- solution: ${n}^2 = {n^2}$, donc $√{n^2} = {n}$.

## au-cub-03

- draw: n = 3 | 4 | 5 | 10
- question: Calculez ${n}^3$.
- expect: number
- answer: {n^3}
- wrong: {3*n}
- wrong: {n^2 + n}
- wrong: {(n + 1)^3}
- solution: ${n}^3 = {n} × {n} × {n} = {n^3}$

## au-cub-04

- draw: n = 5..13 ; d = 1..10
- question: Entre quels nombres entiers qui se suivent $√{n^2 + d}$ est-il compris ?
- expect: choice
- answer: {n} et {n + 1}
- wrong: {n - 1} et {n}
- wrong: {n + 1} et {n + 2}
- wrong: {n + 2} et {n + 3}
- solution: On encadre {n^2 + d} par deux carrés : ${n}^2 = {n^2}$ et ${n + 1}^2 = {(n + 1)^2}$.
- solution: La racine est donc entre {n} et {n + 1}.

## au-cub-05

- draw: n = 3..9
- question: Calculez ${dec: n/10}^2$.
- expect: number
- answer: {dec: n^2/100}
- wrong: {dec: n^2/10}
- wrong: {dec: 2*n/10}
- wrong: {n^2}
- solution: ${dec: n/10} × {dec: n/10} = {dec: n^2/100}$
- solution: Le carré d’un nombre compris entre 0 et 1 est plus petit que lui.
