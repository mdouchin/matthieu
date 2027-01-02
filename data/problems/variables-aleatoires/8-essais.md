---
id: al-prb-8
level: defis
skill: al-prb
sheet: al-determiner
draw: a = 1..3 ; n = 3..5 ; m = 1..3 ; g = 1..3
where: a < n ; gcd(a;n) = 1 ; 2*a ≠ n ; a + 1 ≠ n
let: q = n - a ; s = n^2 + n*q + q^2 ; r = g*n^3
---

# Trois essais au plus

À un stand, on tente d’attraper une peluche. Chaque essai réussit avec la probabilité ${a}/{n}$, indépendamment des autres. On s’arrête dès que l’on réussit, ou après trois essais. $X$ est le nombre d’essais faits.

## Question

- question: Calculez la valeur exacte de $P(X = 2)$.
- expect: number
- answer: {q*a/n^2}
- wrong: {a^2/n^2}
- wrong: {2*q*a/n^2}
- wrong: {q/n}
- hint: Il faut échouer, puis réussir.
- solution: On fait exactement deux essais si le premier échoue et si le deuxième réussit.
- solution: $P(X = 2) = {q}/{n} × {a}/{n} = {q*a/n^2}$

## Question

- question: Calculez la valeur exacte de $P(X = 3)$.
- expect: number
- answer: {q^2/n^2}
- wrong: {q^2*a/n^3}
- wrong: {q^3/n^3}
- wrong: {a^3/n^3}
- hint: On fait le troisième essai dès que les deux premiers échouent.
- solution: On fait trois essais quand les deux premiers échouent, quel que soit le résultat du dernier.
- solution: $P(X = 3) = {q}/{n} × {q}/{n} = {q^2/n^2}$

## Question

- sheet: al-esperance
- question: Combien d’essais fait-on en moyenne ? Calculez la valeur exacte de $E(X)$.
- expect: number
- answer: {s/n^2}
- wrong: 2
- wrong: {(a*n + 2*q*a)/n^2}
- wrong: {n/a}
- hint: Il faut aussi $P(X = 1)$.
- solution: $P(X = 1) = {a}/{n}$, car on réussit au premier essai.
- solution: $E(X) = 1 × {a}/{n} + 2 × {q*a/n^2} + 3 × {q^2/n^2} = {s/n^2}$

## Question

- sheet: al-variable
- question: Quelle est la probabilité de gagner la peluche ? Donnez la valeur exacte.
- expect: number
- answer: {1 - q^3/n^3}
- wrong: {q^3/n^3}
- wrong: {1 - a^3/n^3}
- wrong: {a/n}
- hint: Le contraire est d’échouer trois fois.
- solution: On ne gagne pas si les trois essais échouent : ${q}/{n} × {q}/{n} × {q}/{n} = {q^3/n^3}$.
- solution: La probabilité de gagner est $1 - {q^3/n^3} = {1 - q^3/n^3}$.

## Question

- sheet: al-jeu
- question: La peluche vaut {r} €. On ne paie qu’une fois, avant le premier essai. Quel prix, en euros, rend ce jeu équitable ?
- expect: number
- answer: {g*(n^3 - q^3)}
- wrong: {g*q^3}
- wrong: {r}
- wrong: {g*n^2*a}
- hint: Calculez l’espérance de la valeur gagnée.
- solution: La valeur gagnée est {r} € avec la probabilité ${1 - q^3/n^3}$, et 0 sinon.
- solution: Le prix équitable est son espérance : ${r} × {1 - q^3/n^3} = {g*(n^3 - q^3)}$.
