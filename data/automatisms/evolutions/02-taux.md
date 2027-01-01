---
skill: au-tau
method: On divise la variation par la valeur de départ : $(V_f - V_i)/V_i$.
---

# Calculer un taux d’évolution

## au-tau-01

- draw: p = 20 | 40 | 50 | 60 | 80 | 120 | 150 | 200 | 250 | 400 | 500 ; t = 5 | 10 | 20 | 25 | 30 | 40 | 50 ; s = -1 | 1
- where: v = round(v)
- let: v = p*(1 + s*t/100)
- question: Une valeur passe de {p} à {v}. Quel est son taux d’évolution, en pourcentage ? Une baisse est négative.
- expect: percent
- answer: {s*t} %
- wrong: {-s*t} %
- wrong: {v - p} %
- wrong: {round(100*(v - p)/v)} %
- solution: On divise la variation par la valeur de départ :
- solution: $({v} - {p})/{p} = {v - p}/{p} = {dec: s*t/100}$
- solution: Le taux est ${s*t} %$.

## au-tau-02

- draw: k = 2 | 3 | 4 | 5
- question: Un nombre d’abonnés est multiplié par {k}. Quel est son taux d’évolution, en pourcentage ?
- expect: percent
- answer: {100*(k - 1)} %
- wrong: {100*k} %
- wrong: {k} %
- wrong: {10*k} %
- solution: ${k} - 1 = {k - 1}$, soit ${100*(k - 1)} %$.
- solution: Doubler, par exemple, c’est augmenter de 100 %.

## au-tau-03

- draw: k = 4 | 5 | 10
- question: Une population est divisée par {k}. Quel est son taux d’évolution, en pourcentage ? Une baisse est négative.
- expect: percent
- answer: {-100*(1 - 1/k)} %
- wrong: {-100/k} %
- wrong: {-k} %
- wrong: {-100*k} %
- solution: Diviser par {k}, c’est multiplier par ${dec: 1/k}$.
- solution: ${dec: 1/k} - 1 = {dec: 1/k - 1}$, soit ${-100*(1 - 1/k)} %$.

## au-tau-04

- draw: t = 5 | 10 | 15 | 20 | 30 | 40 | 60
- question: Une valeur a un taux d’évolution de ${-t} %$. Cela veut dire qu’elle a été…
- expect: choice
- answer: multipliée par ${dec: 1 - t/100}$
- wrong: multipliée par ${dec: t/100}$
- wrong: divisée par ${dec: 1 + t/100}$
- wrong: diminuée de ${t}$
- solution: Il reste {100 - t} % de la valeur de départ : elle est multipliée par ${dec: 1 - t/100}$.
