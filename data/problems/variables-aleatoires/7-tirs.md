---
id: al-prb-7
level: defis
skill: al-prb
sheet: al-konig
draw: p = 1..9 ; a = 2..6 ; b = 1..4
where: p ≠ 5 ; 2*a*p ≠ 10*b
---

# Deux tirs au but

Une joueuse tire deux fois. Elle marque chaque fois avec la probabilité {dec: p/10}, et ses deux tirs sont indépendants. $X$ est le nombre de buts marqués.

## Question

- sheet: al-determiner
- question: Calculez $P(X = 1)$.
- expect: number
- answer: {dec: 2*p*(10 - p)/100}
- wrong: {dec: p*(10 - p)/100}
- wrong: {dec: p/10}
- wrong: {dec: p*p/100}
- hint: But puis échec, ou échec puis but.
- solution: But puis échec : ${dec: p/10} × {dec: 1 - p/10} = {dec: p*(10 - p)/100}$. Échec puis but : la même probabilité.
- solution: $P(X = 1) = 2 × {dec: p*(10 - p)/100} = {dec: 2*p*(10 - p)/100}$

## Question

- sheet: al-esperance
- question: Calculez l’espérance $E(X)$.
- expect: number
- answer: {dec: p/5}
- wrong: 1
- wrong: {dec: p/10}
- wrong: {dec: 2*p*(10 - p)/100}
- hint: Calculez aussi $P(X = 2)$.
- solution: $P(X = 2) = {dec: p/10} × {dec: p/10} = {dec: p*p/100}$
- solution: $E(X) = 1 × {dec: 2*p*(10 - p)/100} + 2 × {dec: p*p/100} = {dec: p/5}$

## Question

- question: Calculez $E(X^2)$.
- expect: number
- answer: {dec: (2*p*(10 - p) + 4*p*p)/100}
- wrong: {dec: 2*p*(10 - p)/100}
- wrong: {dec: (2*p*(10 - p) + 2*p*p)/100}
- wrong: {dec: 4*p*p/100}
- hint: Les carrés des valeurs sont 0, 1 et 4.
- solution: $E(X^2) = 1 × {dec: 2*p*(10 - p)/100} + 4 × {dec: p*p/100} = {dec: (2*p*(10 - p) + 4*p*p)/100}$

## Question

- question: Avec la formule de König-Huygens, calculez la variance $V(X)$.
- expect: number
- answer: {dec: 2*p*(10 - p)/100}
- wrong: {dec: p*(10 - p)/100}
- wrong: {dec: (2*p*(10 - p) + 4*p*p)/100 - p/5}
- wrong: {dec: (2*p*(10 - p) + 4*p*p)/100}
- hint: $V(X) = E(X^2) - (E(X))^2$.
- solution: $V(X) = {dec: (2*p*(10 - p) + 4*p*p)/100} - {dec: p/5}^2 = {dec: 2*p*(10 - p)/100}$

## Question

- sheet: al-variance
- question: Son score est $Y = {a}X - {b}$. Calculez la variance $V(Y)$.
- expect: number
- answer: {dec: a^2*2*p*(10 - p)/100}
- wrong: {dec: a*2*p*(10 - p)/100}
- wrong: {dec: a^2*2*p*(10 - p)/100 - b}
- wrong: {dec: 2*a*p/10 - b}
- hint: $V(aX + b) = a^2V(X)$.
- solution: $V(Y) = {a}^2 × V(X) = {a^2} × {dec: 2*p*(10 - p)/100} = {dec: a^2*2*p*(10 - p)/100}$
