---
skill: au-tri
method: Dans un triangle rectangle : le cosinus est le côté adjacent sur l’hypoténuse, le sinus est l’opposé sur l’hypoténuse, la tangente est l’opposé sur l’adjacent.
---

# Cosinus, sinus, tangente

## au-tri-01

- draw: w = 1..3
- figure: plan: 8 5 | shape: 0,5 0,0 8,5 | label: 0,5 w A | label: 0,0 w C | label: 8,5 e B
- question: Le triangle $ABC$ est rectangle en $A$. {if: w = 1 | Quel est le cosinus | {if: w = 2 | Quel est le sinus | Quelle est la tangente}} de l’angle en $B$ ?
- expect: choice
- answer: ${if: w = 1 | (AB)/(BC) | {if: w = 2 | (AC)/(BC) | (AC)/(AB)}}$
- wrong: ${if: w = 1 | (AC)/(BC) | (AB)/(BC)}$
- wrong: ${if: w = 3 | (AC)/(BC) | (AC)/(AB)}$
- wrong: $(AB)/(AC)$
- solution: Pour l’angle en $B$, le côté adjacent est $AB$, le côté opposé est $AC$ et l’hypoténuse est $BC$.

## au-tri-02

- draw: c = 1..9 ; h = 5 | 10 | 20
- where: c ≠ 5
- question: Dans un triangle rectangle, l’hypoténuse mesure {h} cm et un angle a pour cosinus ${dec: c/10}$. Combien mesure, en centimètres, le côté adjacent à cet angle ?
- expect: number
- answer: {dec: h*c/10}
- wrong: {dec: h - c/10}
- wrong: {dec: h*(10 - c)/10}
- wrong: {dec: h + c/10}
- solution: Le cosinus est le côté adjacent divisé par l’hypoténuse. Le côté adjacent est donc :
- solution: ${h} × {dec: c/10} = {dec: h*c/10}$
