---
skill: au-app
method: Augmenter de 20 %, c’est multiplier par $1,2$. Baisser de 20 %, c’est multiplier par $0,8$. Pour retrouver la valeur de départ, on divise.
---

# Appliquer un taux

## au-app-01

- draw: t = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 15 | 20 | 25 | 30 | 40 | 50 | 60 | 150
- question: Augmenter de ${t} %$, c’est multiplier par…
- expect: number
- answer: {dec: 1 + t/100}
- wrong: {dec: t/100}
- wrong: {dec: 1 + t/10}
- wrong: {dec: 1 + t/1000}
- solution: On garde 100 % et on ajoute {t} % : cela fait {100 + t} %, soit ${dec: 1 + t/100}$.

## au-app-02

- draw: t = 2 | 3 | 4 | 5 | 6 | 8 | 10 | 15 | 20 | 25 | 30 | 40 | 60 | 70
- question: Baisser de ${t} %$, c’est multiplier par…
- expect: number
- answer: {dec: 1 - t/100}
- wrong: {dec: t/100}
- wrong: {dec: 1 + t/100}
- wrong: {dec: -t/100}
- solution: Il reste 100 % moins {t} % : cela fait ${100 - t} %$, soit ${dec: 1 - t/100}$.

## au-app-03

- draw: p = 20 | 40 | 50 | 60 | 80 | 120 | 200 | 300 ; t = 5 | 10 | 20 | 25 | 30 | 50 ; s = -1 | 1
- where: v = round(v) ; p + s*t > 0
- let: v = p*(1 + s*t/100)
- question: Un article coûte {p} €. Son prix {if: s > 0 | augmente | baisse} de ${t} %$. Quel est le nouveau prix, en euros ?
- expect: number
- answer: {v}
- wrong: {p*(1 - s*t/100)}
- wrong: {p + s*t}
- wrong: {p*t/100}
- solution: On multiplie par ${dec: 1 + s*t/100}$ :
- solution: ${p} × {dec: 1 + s*t/100} = {v}$

## au-app-04

- draw: p = 20 | 40 | 50 | 60 | 80 | 120 | 200 | 300 ; t = 10 | 20 | 25 | 50 ; s = -1 | 1
- where: v = round(v) ; v - s*t > 0
- let: k = 1 + s*t/100 ; v = p*k
- question: Après une {if: s > 0 | hausse | baisse} de ${t} %$, un article coûte {v} €. Quel était son prix de départ, en euros ?
- expect: number
- answer: {p}
- wrong: {dec: v*(1 - s*t/100)}
- wrong: {dec: v*k}
- wrong: {v - s*t}
- solution: Le prix de départ a été multiplié par ${dec: k}$. Pour revenir en arrière, on divise :
- solution: ${v}/{dec: k} = {p}$

## au-app-05

- draw: k = 2 | 3 | 5 | 8 | 12 | 15 | 20 | 25 | 30 | 35 | 40 ; s = -1 | 1
- question: Une valeur est multipliée par ${dec: 1 + s*k/100}$. Quel est son taux d’évolution, en pourcentage ? Une baisse est négative.
- expect: percent
- answer: {s*k} %
- wrong: {-s*k} %
- wrong: {100 + s*k} %
- wrong: {if: s > 0 | {dec: k/10} | {k - 100}} %
- solution: On enlève $1$ au coefficient :
- solution: ${dec: 1 + s*k/100} - 1 = {dec: s*k/100}$
- solution: Le taux est {s*k} %.

## au-app-06

- draw: n = 1200 | 3500 | 48000 | 72000 | 150000 ; t = 2..9 ; s = -1 | 1
- question: La population d’une ville est de {n} habitants. Elle {if: s > 0 | augmente | baisse} de {t} %. Quel calcul donne la nouvelle population ?
- expect: choice
- answer: ${n} × {dec: 1 + s*t/100}$
- wrong: ${n} × {dec: 1 + s*t/10}$
- wrong: ${n} {if: s > 0 | + | -} {t}/100$
- wrong: ${n} × {dec: t/100}$
- solution: {if: s > 0 | Augmenter | Baisser} de {t} %, c’est multiplier par ${dec: 1 + s*t/100}$.
- solution: {t} % est une part de la population : on ne peut pas ajouter ou enlever ${t}/100$ tout seul.

## au-app-07

- draw: k = 11..99
- where: gcd(k;10) = 1
- question: En un an, un loyer a été multiplié par ${dec: 1 + k/1000}$. Quel est son taux d’évolution, en pourcentage ?
- expect: percent
- answer: {dec: k/10} %
- wrong: {k} %
- wrong: {dec: k/100} %
- wrong: {dec: 1 + k/1000} %
- solution: ${dec: 1 + k/1000} - 1 = {dec: k/1000}$
- solution: Pour passer en pourcentage, on multiplie par $100$ : {dec: k/10} %.

## au-app-08

- draw: t = 5 | 10 | 15 | 20 | 30 | 35 | 40 ; s = -1 | 1
- let: k = 1 + s*t/100
- question: Une quantité passe de $V_i$ à $V_f$ en {if: s > 0 | augmentant | diminuant} de {t} %. Comment retrouver $V_i$ ?
- expect: choice
- answer: $V_i = V_f/{dec: k}$
- wrong: $V_i = V_f × {dec: 1 - s*t/100}$
- wrong: $V_i = V_f × {dec: k}$
- wrong: $V_i = V_f/{dec: t/100}$
- solution: L’évolution s’écrit $V_f = {dec: k} × V_i$. On divise par ${dec: k}$.
