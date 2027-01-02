---
id: lo-prb-7
level: defis
skill: lo-prb
sheet: lo-raisonnements
draw: p = 2 | 3 | 5 | 7
---

# Un nombre irrationnel

On veut montrer, par l’absurde, que $√{p}$ n’est pas rationnel. On suppose donc que $√{p} = a/b$, où $a$ et $b$ sont deux entiers strictement positifs, et où la fraction est *irréductible* : $a$ et $b$ n’ont aucun diviseur commun, à part 1. On admet la propriété $(P)$ : si $n^2$ est un multiple de {p}, alors $n$ est un multiple de {p}.

## Question

- question: On élève $√{p} = a/b$ au carré. Quelle égalité obtient-on ?
- expect: choice
- answer: $a^2 = {p}b^2$
- wrong: $a^2 = {p^2}b^2$
- wrong: $b^2 = {p}a^2$
- wrong: $a = {p}b$
- hint: $(a/b)^2 = a^2/b^2$.
- solution: ${p} = a^2/b^2$
- solution: On multiplie par $b^2$ : $a^2 = {p}b^2$.

## Question

- question: Que peut-on dire de $a$, d’après l’égalité $a^2 = {p}b^2$ et la propriété $(P)$ ?
- expect: choice
- answer: $a$ est un multiple de {p}
- wrong: $a$ est un multiple de {p^2}
- wrong: $a$ n’est pas un multiple de {p}
- wrong: $a$ est égal à {p}
- hint: $b^2$ est un entier : que dire de $a^2$ ?
- solution: $b^2$ est un entier, donc $a^2$ est un multiple de {p}.
- solution: D’après $(P)$, $a$ est un multiple de {p}.

## Question

- question: On peut donc écrire $a = {p}k$, avec $k$ entier. L’égalité $a^2 = {p}b^2$ devient $b^2 = ck^2$. Quelle est la valeur de $c$ ?
- expect: number
- answer: {p}
- wrong: {p^2}
- wrong: 1
- wrong: {2*p}
- hint: $({p}k)^2 = {p^2}k^2$.
- solution: $({p}k)^2 = {p}b^2$, donc ${p^2}k^2 = {p}b^2$.
- solution: On divise par {p} : $b^2 = {p}k^2$.

## Question

- question: Que peut-on en déduire ?
- expect: choice
- answer: $b$ est aussi un multiple de {p}, c’est une contradiction
- wrong: $b$ est égal à $a$, c’est une contradiction
- wrong: $b$ est aussi un multiple de {p}, c’est ce que l’on voulait
- wrong: $b$ n’est pas un entier, c’est une contradiction
- hint: Utilisez encore $(P)$, puis relisez ce que l’on a supposé sur $a/b$.
- solution: $b^2 = {p}k^2$ est un multiple de {p}, donc $b$ aussi, d’après $(P)$.
- solution: {p} divise alors $a$ et $b$. Or la fraction $a/b$ était irréductible : c’est une contradiction.
- solution: La supposition était fausse : $√{p}$ n’est pas rationnel.

## Question

- question: Avec {p*4} à la place de {p}, quelle conclusion est juste ?
- expect: choice
- answer: $√{4*p}$ n’est pas rationnel, car $√{4*p} = 2√{p}$
- wrong: $√{4*p}$ est rationnel, car {4*p} est un multiple de 4
- wrong: $√{4*p}$ est un entier
- wrong: on ne peut pas savoir
- hint: Si $2√{p}$ était rationnel, que dirait-on de sa moitié ?
- solution: $√{4*p} = √4 × √{p} = 2√{p}$
- solution: Si $2√{p}$ était rationnel, sa moitié $√{p}$ le serait aussi. C’est faux : $√{4*p}$ n’est pas rationnel.
