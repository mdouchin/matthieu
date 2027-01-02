---
id: al-prb-4
level: methodes
skill: al-prb
sheet: al-determiner
draw: r = 2..5 ; b = 2..5 ; g = 2..9
where: r ≠ b
let: n = r + b ; t = n*(n - 1)
---

# Deux jetons dans un sac

Un sac contient {r} jetons dorés et {b} jetons gris. On en tire deux, l’un après l’autre, *sans remise*. $X$ est le nombre de jetons dorés obtenus.

## Question

- question: Calculez la valeur exacte de $P(X = 2)$.
- expect: number
- answer: {r*(r - 1)/t}
- wrong: {r^2/n^2}
- wrong: {b*(b - 1)/t}
- wrong: {r/n}
- hint: Après un jeton doré, il reste {n - 1} jetons, dont {r - 1} {if: r = 2 | doré | dorés}.
- solution: $P(X = 2) = {r}/{n} × {r - 1}/{n - 1} = {r*(r - 1)/t}$

## Question

- question: Calculez la valeur exacte de $P(X = 1)$.
- expect: number
- answer: {2*r*b/t}
- wrong: {r*b/t}
- wrong: {2*r*b/n^2}
- wrong: {b*(b - 1)/t}
- hint: Doré puis gris, ou gris puis doré.
- solution: Doré puis gris : ${r}/{n} × {b}/{n - 1} = {r*b/t}$.
- solution: Gris puis doré : ${b}/{n} × {r}/{n - 1} = {r*b/t}$.
- solution: $P(X = 1) = {r*b/t} + {r*b/t} = {2*r*b/t}$

## Question

- sheet: al-esperance
- question: Combien de jetons dorés obtient-on en moyenne ? Calculez la valeur exacte de $E(X)$.
- expect: number
- answer: {2*r/n}
- wrong: 1
- wrong: {r/n}
- wrong: {2*b/n}
- hint: $E(X) = 1 × P(X = 1) + 2 × P(X = 2)$.
- solution: $E(X) = 0 × P(X = 0) + 1 × P(X = 1) + 2 × P(X = 2)$
- solution: $E(X) = {2*r*b/t} + 2 × {r*(r - 1)/t} = {2*r/n}$

## Question

- sheet: al-linearite
- question: Chaque jeton doré rapporte {n*g} €. Quelle mise, en euros, rend ce jeu équitable ?
- expect: number
- answer: {2*r*g}
- wrong: {r*g}
- wrong: {2*n*g}
- wrong: {n*g}
- hint: La mise équitable est $E({n*g}X)$.
- solution: On reçoit ${n*g}X$ euros. La mise équitable est $E({n*g}X) = {n*g}E(X)$.
- solution: ${n*g} × {2*r/n} = {2*r*g}$
