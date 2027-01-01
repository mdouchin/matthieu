---
id: su-prb-7
level: defis
skill: su-prb
sheet: somme-geometrique
draw: a = 1..6 ; q = 1/2 | 1/3 | 2/3 | 3/4
let: b = a*q ; w = 2*b/(1-q)
where: w = round(w)
---

# La balle qui rebondit

On lâche une balle de {a} m de haut. À chaque rebond, la hauteur atteinte est multipliée par ${q}$. On note $u_n$ la hauteur atteinte après le $n$-ième rebond, en mètres. Ainsi, $u_0 = {a}$.

## Question

- sheet: geometrique-terme
- question: Exprimez $u_n$ en fonction de $n$.
- expect: sequence
- answer: {a} × ({q})^n
- wrong: ({a*q})^n
- wrong: {a} - {q}n
- wrong: {a} × ({q})^(n+1)
- solution: À chaque rebond, on multiplie la hauteur par ${q}$ : la suite est géométrique.
- solution: $u_n = u_0 × q^n$
- solution: $u_n = {a} × ({q})^n$

## Question

- question: On additionne les hauteurs atteintes : $S_n = u_1 + u_2 + ⋯ + u_n$. Exprimez $S_n$ en fonction de $n$.
- expect: sequence
- answer: {b/(1-q)}(1 - ({q})^n)
- wrong: {b/(1-q)}(1 - ({q})^(n+1))
- wrong: {a/(1-q)}(1 - ({q})^n)
- wrong: {b/(1-q)}(({q})^n - 1)
- hint: Il y a $n$ termes, et le premier est $u_1$.
- solution: Le premier terme est $u_1 = {a} × {q} = {b}$, et il y a $n$ termes :
- solution: $S_n = {b} × (1 - ({q})^n)/(1 - {q})$
- solution: Comme $1 - {q} = {1-q}$, on obtient :
- solution: $S_n = {b/(1-q)}(1 - ({q})^n)$

## Question

- sheet: limite
- question: Quelle est la limite de $S_n$ ?
- expect: number
- answer: {b/(1-q)}
- wrong: 0
- wrong: {a}
- wrong: {2*b/(1-q)}
- solution: ${q}$ est entre 0 et 1, donc $({q})^n$ se rapproche de 0.
- solution: $1 - ({q})^n$ se rapproche de 1 : la limite de $S_n$ est ${b/(1-q)}$.

## Question

- sheet: limite
- question: La balle tombe d’abord de {a} m. Ensuite, chaque hauteur atteinte est parcourue deux fois : en montant, puis en descendant. De quelle distance totale, en mètres, se rapproche son trajet ?
- expect: number
- answer: {a + w}
- wrong: {w}
- wrong: {a + w/2}
- wrong: {2*a + w}
- hint: Chaque hauteur atteinte est parcourue deux fois.
- solution: Chaque hauteur atteinte est parcourue deux fois : en montant, puis en descendant.
- solution: ${a} + 2 × {w/2} = {a + w}$
