---
skill: au-pro
sheet: evenements
method: C’est un nombre entre $0$ et $1$ : on additionne les probabilités des issues. Si elles ont toutes la même, on divise le nombre de cas favorables par le nombre total de cas.
---

# Probabilité d’un événement

## au-pro-01

- draw: t = 1..9 ; n = 3..9
- question: Quel nombre ne peut pas être une probabilité ?
- expect: choice
- answer: ${dec: 1 + t/10}$
- wrong: ${dec: t/10}$
- wrong: $1/{n}$
- wrong: $0$
- solution: ${dec: 1 + t/10}$ est plus grand que $1$. Une probabilité peut valoir $0$, si l’événement est impossible.

## au-pro-02

- draw: t = 5..95
- where: t ≠ 50
- question: La probabilité d’un événement est ${dec: t/100}$. Quelle est celle de son contraire ?
- expect: number
- answer: {dec: 1 - t/100}
- wrong: {dec: t/100}
- wrong: {dec: 1 + t/100}
- wrong: {dec: -t/100}
- solution: La somme des deux vaut $1$ :
- solution: $1 - {dec: t/100} = {dec: 1 - t/100}$

## au-pro-03

- draw: a = 2..7 ; b = 2..7
- where: a ≠ b
- question: Un sac contient {a} boules rouges et {b} boules noires. On en tire une au hasard. Quelle est la probabilité qu’elle soit rouge ?
- expect: number
- answer: {a/(a + b)}
- wrong: {a/b}
- wrong: {1/a}
- wrong: {b/(a + b)}
- solution: Il y a ${a} + {b} = {a + b}$ boules, dont ${a}$ rouges : la probabilité est ${a/(a + b)}$.

## au-pro-04

- draw: a = 1..3 ; b = 1..3 ; c = 1..3 ; d = 0..2
- where: g > 0 ; d > 0
- let: g = 10 - a - b - c - d
- figure: grid: Issue ; 1 ; 2 ; 3 ; 4 ; 5 | Proba. ; {dec: a/10} ; {dec: b/10} ; {dec: c/10} ; {dec: d/10} ; {dec: g/10}
- question: Voici les probabilités d’un dé truqué à cinq faces. Quelle est la probabilité d’obtenir un nombre pair ?
- expect: number
- answer: {dec: (b + d)/10}
- wrong: {dec: (a + c + g)/10}
- wrong: {dec: b*d/100}
- wrong: 2/5
- solution: Les issues paires sont 2 et 4. On additionne leurs probabilités :
- solution: ${dec: b/10} + {dec: d/10} = {dec: (b + d)/10}$

## au-pro-05

- draw: a = 2..6 ; b = 1..6 ; c = 1..6
- where: a ≠ b ; b ≠ c ; a ≠ c
- let: n = a + b + c
- question: Une boite contient {a} crayons bleus, {b} verts et {c} rouges. On en prend un au hasard. Quelle est la probabilité qu’il ne soit pas bleu ?
- expect: number
- answer: {(b + c)/n}
- wrong: {a/n}
- wrong: {1/3}
- wrong: {(b + c)/a}
- solution: Il y a ${a} + {b} + {c} = {n}$ crayons, dont ${b} + {c} = {b + c}$ qui ne sont pas bleus.
- solution: La probabilité est ${(b + c)/n}$.
