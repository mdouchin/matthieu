---
skill: au-gra
method: On remplace chaque nombre par un nombre proche et simple, puis on calcule de tête. Un résultat loin de cette estimation est faux.
---

# Ordre de grandeur

## au-gra-01

- draw: a = 2..9 ; b = 2..9 ; s = -1 | 1
- question: Quel est l’ordre de grandeur de ${dec: 10*a + s/5} × {dec: 10*b - 3*s/10}$ ?
- expect: number
- answer: {100*a*b}
- wrong: {10*a*b}
- wrong: {1000*a*b}
- wrong: {10*(a + b)}
- solution: ${10*a} × {10*b} = {100*a*b}$

## au-gra-02

- draw: t = 12 | 15 | 18 | 22 ; n = 60 | 80 | 120 | 150 | 250
- where: v = round(v)
- let: v = t*n/100
- question: Un seul de ces résultats est possible pour {t} % de {n}. Lequel ?
- expect: choice
- answer: ${v}$
- wrong: ${10*v}$
- wrong: ${n + v}$
- wrong: ${dec: v/10}$
- solution: 10 % de {n} font ${dec: n/10}$. Le résultat est un peu plus grand, mais bien plus petit que {n}.

## au-gra-03

- draw: a = 2..9 ; b = 2..9 ; s = -1 | 1
- where: a ≠ b
- question: Quel est l’ordre de grandeur de ${100*a*b + 3*s}/{10*b + s}$ ?
- expect: number
- answer: {10*a}
- wrong: {a}
- wrong: {100*a}
- wrong: {10*b}
- solution: ${100*a*b}/{10*b} = {10*a}$

## au-gra-04

- draw: a = 2..6 ; b = 2..6
- where: a ≠ b
- question: Quel est l’ordre de grandeur de ${101} × {10*a + 1} + {99} × {10*b - 1}$ ?
- expect: number
- answer: {1000*(a + b)}
- wrong: {100*(a + b)}
- wrong: {10000*(a + b)}
- wrong: {1000*a*b}
- solution: $100 × {10*a} + 100 × {10*b} = {1000*a} + {1000*b} = {1000*(a + b)}$
