---
skill: au-ecr
method: À connaître : $1/2 = 0,5$, $1/4 = 0,25$, $1/5 = 0,2$, $1/8 = 0,125$ et $1/10 = 0,1$.
---

# Fraction, décimal, pourcentage

## au-ecr-01

- draw: d = 2 | 4 | 5 | 10 | 20 | 25 ; n = 1..19
- where: n < d ; gcd(n;d) = 1
- question: Écrivez ${n}/{d}$ en pourcentage.
- expect: percent
- answer: {100*n/d} %
- wrong: {dec: n/d} %
- wrong: {n*d} %
- wrong: {100 - 100*n/d} %
- solution: ${n}/{d} = {100*n/d}/100$
- solution: Cela fait {100*n/d} %.

## au-ecr-02

- draw: d = 2 | 4 | 5 | 8 | 10 ; n = 3..15
- where: gcd(n;d) = 1
- question: Quelle est l’écriture décimale de ${n}/{d}$ ?
- expect: number
- answer: {dec: n/d}
- wrong: {dec: n + d/10}
- wrong: {dec: n/d/10}
- wrong: {dec: d/10 + n/100}
- solution: $1/{d} = {dec: 1/d}$
- solution: ${n} × {dec: 1/d} = {dec: n/d}$

## au-ecr-03

- draw: t = 5 | 12 | 15 | 24 | 35 | 45 | 60 | 75 | 80
- question: Quelle fraction est égale à {t} % ?
- expect: choice
- answer: ${t/100}$
- wrong: ${t}/10$
- wrong: $1/{t}$
- wrong: ${100 - t}/100$
- solution: ${t}/100 = {t/100}$

## au-ecr-04

- draw: n = 111..989
- where: gcd(n;10) = 1
- question: Quel nombre n’est pas égal à ${dec: n/1000}$ ?
- expect: choice
- answer: ${dec: n/100} × 10^(-3)$
- wrong: ${n}/1000$
- wrong: ${n} × 10^(-3)$
- wrong: ${dec: n/10} %$
- solution: ${dec: n/100} × 10^(-3) = {dec: n/100000}$
- solution: Ce nombre est cent fois trop petit.
