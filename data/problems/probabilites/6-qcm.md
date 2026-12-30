---
id: pb-prb-6
level: methodes
skill: pb-prb
sheet: bernoulli
draw: k = 3 | 4 | 5
let: q = k - 1 ; n = k^3 ; a = q^3 ; b = 3*q*q ; c = 3*q
---

# Répondre au hasard

Un questionnaire a 3 questions. Pour chacune, {k} réponses sont proposées, et une seule est juste. Léo répond au hasard, sans lien d’une question à l’autre.

## Question

- question: Quelle est la probabilité de répondre juste à une question donnée ?
- expect: number
- answer: {1/k}
- wrong: {2/k}
- wrong: {q/k}
- wrong: {1/(k*k)}
- solution: Une réponse sur {k} est juste, et il choisit au hasard : $1/{k}$.

## Question

- question: Quelle est la probabilité que ses 3 réponses soient fausses ?
- expect: number
- answer: {a}/{n}
- wrong: {1/n}
- wrong: {q/k}
- wrong: {1 - a/n}
- hint: La probabilité d’une réponse fausse est ${q}/{k}$.
- solution: Les réponses sont indépendantes : on multiplie.
- solution: $({q}/{k})^3 = {a}/{n}$

## Question

- question: Quelle est la probabilité d’avoir au moins une bonne réponse ?
- expect: number
- answer: {n-a}/{n}
- wrong: {a/n}
- wrong: {b/n}
- wrong: {1/k}
- solution: C’est le contraire de « trois réponses fausses » :
- solution: $1 - {a}/{n} = {n-a}/{n}$

## Question

- question: Quelle est la probabilité d’avoir exactement une bonne réponse ?
- expect: number
- answer: {b/n}
- wrong: {q*q/n}
- wrong: {(n-a)/n}
- wrong: {c/n}
- hint: La bonne réponse peut être à la question 1, 2 ou 3.
- solution: Trois chemins conviennent : SEE, ESE et EES.
- solution: Chacun a pour probabilité $1/{k} × {q}/{k} × {q}/{k} = {q*q}/{n}$.
- solution: $3 × {q*q}/{n} = {b}/{n} = {b/n}$

## Question

- question: Il est reçu s’il a au moins 2 bonnes réponses. Quelle est la probabilité qu’il soit reçu ?
- expect: number
- answer: {c+1}/{n}
- wrong: {c/n}
- wrong: {b/n}
- wrong: {1/n}
- hint: Additionnez « exactement 2 » et « exactement 3 ».
- solution: Exactement 2 bonnes réponses : $3 × 1/{k} × 1/{k} × {q}/{k} = {c}/{n}$.
- solution: Exactement 3 : $1/{n}$.
- solution: On additionne : ${c}/{n} + 1/{n} = {c+1}/{n}$.
