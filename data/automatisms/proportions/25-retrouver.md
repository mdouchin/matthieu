---
skill: au-tou
method: Si 20 % d’un nombre font $30$, ce nombre est $30/0,2 = 150$. On peut aussi passer par 10 %.
---

# Retrouver le tout

## au-tou-01

- draw: t = 5 | 10 | 20 | 25 | 30 | 40 | 60 | 75 ; n = 40 | 60 | 80 | 120 | 200 | 300 | 400
- where: v = round(v) ; v ≠ t
- let: v = n*t/100
- question: Un lycée compte {v} internes. Ils représentent {t} % des élèves. Combien y a-t-il d’élèves ?
- expect: number
- answer: {n}
- wrong: {dec: v*t/100}
- wrong: {v + t}
- wrong: {if: t = 10 | {100*v} | {10*v}}
- solution: On divise la partie par la proportion :
- solution: ${v}/{dec: t/100} = {n}$

## au-tou-02

- draw: d = 3 | 4 | 5 | 6 | 8 ; n = 2..5 ; k = 2..12
- where: n < d ; gcd(n;d) = 1
- question: Les ${n}/{d}$ d’un nombre valent ${n*k}$. Quel est ce nombre ?
- expect: number
- answer: {d*k}
- wrong: {dec: round(100*n*n*k/d)/100}
- wrong: {k}
- wrong: {n*k + d}
- solution: ${n}/{d}$ de ce nombre valent ${n*k}$, donc $1/{d}$ vaut ${k}$.
- solution: ${d} × {k} = {d*k}$

## au-tou-03

- draw: t = 10 | 20 | 25 | 30 | 40 | 60 | 70 | 75 ; n = 20 | 40 | 60 | 80 | 120 | 200
- where: v = round(v)
- let: v = n*(100 - t)/100
- question: Dans une chorale, {t} % des membres sont des femmes, et il y a {v} hommes. Combien de membres compte la chorale ?
- expect: number
- answer: {n}
- wrong: {v + t}
- wrong: {dec: round(100*v*100/t)/100}
- wrong: {dec: v*(100 + t)/100}
- solution: Les hommes représentent {100 - t} % des membres.
- solution: ${v}/{dec: (100 - t)/100} = {n}$
