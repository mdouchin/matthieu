---
skill: au-suc
method: Les coefficients se multiplient. On n’additionne jamais les pourcentages.
---

# Évolutions successives

## au-suc-01

- draw: a = 10 | 20 | 30 | 40 | 50 ; b = 10 | 20 | 30 | 40 | 50 ; s = -1 | 1 ; u = -1 | 1
- let: p = 1 + s*a/100 ; q = 1 + u*b/100 ; t = round(100*(p*q - 1))
- question: Un prix {if: s > 0 | augmente | baisse} de {a} %, puis {if: u > 0 | augmente | baisse} de {b} %. Quel est le taux d’évolution global, en pourcentage ? Une baisse est négative.
- expect: percent
- answer: {t} %
- wrong: {s*a + u*b} %
- wrong: {100 + t} %
- wrong: {-t} %
- solution: On multiplie les coefficients :
- solution: ${dec: p} × {dec: q} = {dec: p*q}$
- solution: ${dec: p*q} - 1 = {dec: p*q - 1}$, soit ${t} %$.

## au-suc-02

- draw: t = 10 | 20 | 30 | 40 | 50 ; s = -1 | 1
- let: k = 1 + s*t/100 ; m = 1 - s*t/100
- question: Un prix {if: s > 0 | augmente | baisse} de ${t} %$, puis {if: s > 0 | baisse | augmente} de ${t} %$. À la fin, il est…
- expect: choice
- answer: plus bas qu’au départ
- wrong: égal au prix de départ
- wrong: plus haut qu’au départ
- wrong: plus haut ou plus bas, selon le prix de départ
- solution: ${dec: k} × {dec: m} = {dec: k*m}$
- solution: Le coefficient est plus petit que $1$ : le prix a baissé.

## au-suc-03

- draw: t = 2 | 3 | 5 | 10 | 20 ; n = 3..8 ; s = -1 | 1
- question: Une valeur {if: s > 0 | augmente | baisse} de ${t} %$ par an pendant {n} ans. Par combien est-elle multipliée en tout ?
- expect: choice
- answer: ${dec: 1 + s*t/100}^{n}$
- wrong: ${n} × {dec: 1 + s*t/100}$
- wrong: $1 {if: s > 0 | + | -} {dec: n*t/100}$
- wrong: ${dec: t/100}^{n}$
- solution: Chaque année, on multiplie par ${dec: 1 + s*t/100}$. En {n} ans, on le fait {n} fois.

## au-suc-04

- draw: a = 2..9 ; b = 2..9 ; c = 2..9
- where: a ≠ b ; b ≠ c ; a ≠ c
- question: Une grandeur évolue de {a} %, puis de ${-b} %$, puis de {c} %. Par combien est-elle multipliée ?
- expect: choice
- answer: ${dec: 1 + a/100} × {dec: 1 - b/100} × {dec: 1 + c/100}$
- wrong: ${dec: 1 + a/10} × {dec: 1 - b/10} × {dec: 1 + c/10}$
- wrong: ${dec: a/100} × {dec: b/100} × {dec: c/100}$
- wrong: ${dec: 1 + a/100} + {dec: 1 - b/100} + {dec: 1 + c/100}$
- solution: Chaque évolution a son coefficient : on les multiplie.

## au-suc-05

- draw: t = 2 | 3 | 4 | 5 | 6 | 8 ; n = 5 | 8 | 10 | 12 | 15 | 20
- question: Un capital $C$ augmente de {t} % chaque année. Que vaut-il au bout de {n} ans ?
- expect: choice
- answer: $C × {dec: 1 + t/100}^{n}$
- wrong: $(C × {dec: 1 + t/100})^{n}$
- wrong: $C + {n} × {dec: 1 + t/100}$
- wrong: $C × {n} × {dec: 1 + t/100}$
- solution: On multiplie {n} fois de suite par ${dec: 1 + t/100}$. Seul le coefficient est à la puissance ${n}$, pas le capital.
