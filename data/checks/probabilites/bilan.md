---
level: bases
---

# Bilan de départ

## bi-pb-01

- about: Prendre un pourcentage
- draw: p = 15 | 20 | 35 | 45 | 60 ; n = 200 | 400 | 600
- question: Combien font {p} % de {n} ?
- expect: number
- answer: {p*n/100}
- wrong: {p*n/1000}
- wrong: {n - p}
- wrong: {n/p}
- solution: ${p}/100 × {n} = {dec: p/100} × {n} = {p*n/100}$

## bi-pb-02

- about: Multiplier des nombres décimaux
- draw: a = 2..9 ; b = 2..9
- where: a*b ≠ 10
- question: Calculez ${dec: a/10} × {dec: b/10}$.
- expect: number
- answer: {dec: a*b/100}
- wrong: {dec: a*b/10}
- wrong: {dec: (a+b)/10}
- wrong: {dec: a*b/1000}
- solution: On calcule ${a} × {b} = {a*b}$, puis on divise deux fois par 10 :
- solution: ${dec: a/10} × {dec: b/10} = {dec: a*b/100}$

## bi-pb-03

- about: Multiplier des fractions
- draw: a = 1..4 ; b = 3..6 ; c = 1..5 ; d = 4..7
- where: a < b ; c < d
- question: Calculez ${a}/{b} × {c}/{d}$.
- expect: number
- answer: {a*c/(b*d)}
- wrong: {(a+c)/(b+d)}
- wrong: {a*d/(b*c)}
- wrong: {(a+c)/(b*d)}
- solution: On multiplie les numérateurs entre eux, et les dénominateurs entre eux :
- solution: ${a}/{b} × {c}/{d} = {a*c}/{b*d} = {a*c/(b*d)}$

## bi-pb-04

- about: Diviser des nombres décimaux
- draw: a = 2..8 ; k = 2..9
- where: a ≠ k
- question: Calculez ${dec: a*k/100}/{dec: a/10}$.
- expect: number
- answer: {dec: k/10}
- wrong: {k}
- wrong: {dec: k/100}
- wrong: {dec: a*a*k/1000}
- solution: On multiplie en haut et en bas par 100 :
- solution: ${dec: a*k/100}/{dec: a/10} = {a*k}/{a*10} = {dec: k/10}$

## bi-pb-05

- about: Calculer une probabilité simple
- draw: r = 2..6 ; b = 3..7 ; v = 1..4
- let: n = r + b + v
- question: Un sac contient {r} jetons rouges, {b} bleus et {v} {if: v > 1 | verts | vert}. On en tire un au hasard. Quelle est la probabilité qu’il soit rouge ?
- expect: number
- answer: {r/n}
- wrong: {1/3}
- wrong: {r/(b+v)}
- wrong: {1/r}
- solution: Il y a ${r} + {b} + {v} = {n}$ jetons, tous aussi probables.
- solution: La probabilité est ${r}/{n}{if: gcd(r;n) > 1 | = {r/n} | }$.

## bi-pb-06

- about: Écrire une proportion
- draw: a = 3..12 ; n = 20 | 25 | 40 | 50
- question: {a} élèves sur {n} portent des lunettes. Quelle est cette proportion, en écriture décimale ?
- expect: number
- answer: {dec: a/n}
- wrong: {dec: a/100}
- wrong: {dec: (n-a)/n}
- wrong: {dec: a/n/10}
- solution: On divise la partie par le tout :
- solution: ${a}/{n} = {dec: a/n}$
