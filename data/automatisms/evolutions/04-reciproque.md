---
skill: au-rec
method: Pour annuler une évolution, on multiplie par l’inverse de son coefficient. Une hausse de 25 % s’annule par une baisse de 20 %, car $1/1,25 = 0,8$.
---

# Évolution réciproque

## au-rec-01

- draw: t = 25 | 100 | 300 | -20 | -50 | -60 | -75 | -90
- let: k = 1 + t/100 ; r = round(100*(1/k - 1))
- question: Un prix a {if: t > 0 | augmenté | baissé} de {abs(t)} %. Quel taux d’évolution, en pourcentage, le ramène à sa valeur de départ ? Une baisse est négative.
- expect: percent
- answer: {r} %
- wrong: {-t} %
- wrong: {-r} %
- wrong: {100 + r} %
- solution: Le coefficient est ${dec: k}$. On calcule son inverse :
- solution: $1/{dec: k} = {dec: 1/k}$
- solution: ${dec: 1/k} - 1 = {dec: 1/k - 1}$, soit ${r} %$.

## au-rec-02

- draw: t = 5 | 10 | 15 | 30 | 40 ; s = -1 | 1
- let: k = 1 + s*t/100
- question: Pour annuler une {if: s > 0 | hausse | baisse} de ${t} %$, on multiplie par…
- expect: choice
- answer: $1/{dec: k}$
- wrong: ${dec: 1 - s*t/100}$
- wrong: ${dec: k}$
- wrong: $1/{dec: t/100}$
- solution: Une {if: s > 0 | hausse | baisse} de ${t} %$ multiplie par ${dec: k}$. L’évolution réciproque divise donc par ${dec: k}$.

## au-rec-03

- draw: t = 10 | 20 | 25 | 30 | 50
- question: Vrai ou faux ? Une baisse de ${t} %$ suivie d’une hausse de ${t} %$ redonne la valeur de départ.
- expect: choice
- answer: Faux
- wrong: Vrai
- solution: ${dec: 1 - t/100} × {dec: 1 + t/100} = {dec: 1 - t*t/10000}$
- solution: Ce coefficient n’est pas $1$ : la valeur finale est plus petite.
