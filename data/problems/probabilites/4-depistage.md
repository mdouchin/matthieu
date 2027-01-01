---
id: pb-prb-4
level: methodes
skill: pb-prb
sheet: inverser
draw: m = 1 | 2 | 4 ; s = 95 | 98 ; f = 4 | 5 | 6
let: k = m*s ; h = (100-m)*f ; t = k + h ; g = gcd(k;t) ; x = (100-m)*(100-f) ; y = m*(100-s) ; z = x + y
figure: 'tree: M {dec: m/100} [T {dec: s/100} ; ~T] ; ~M [T {dec: f/100} ; ~T]'
---

# Que veut dire un test positif ?

Une maladie touche {m} % d’une population. Un test de dépistage est positif chez {s} % des malades. Il est aussi positif, par erreur, chez {f} % des personnes non malades. $M$ : « la personne est malade » ; $T$ : « le test est positif ».

## Question

- question: Calculez $P(M ∩ T)$.
- expect: number
- answer: {dec: k/10000}
- wrong: {dec: s/100}
- wrong: {dec: h/10000}
- wrong: {dec: k/1000}
- solution: On multiplie le long du chemin $M$, puis $T$ :
- solution: $P(M ∩ T) = P(M) × P_M(T) = {dec: m/100} × {dec: s/100} = {dec: k/10000}$

## Question

- question: Un test positif vient d’un malade, ou d’une erreur. Calculez $P(T)$.
- expect: number
- answer: {dec: t/10000}
- wrong: {dec: (s+f)/100}
- wrong: {dec: h/10000}
- wrong: {dec: k/10000}
- hint: $P(T) = P(M ∩ T) + P(~M ∩ T)$
- solution: $P(~M ∩ T) = {dec: 1-m/100} × {dec: f/100} = {dec: h/10000}$
- solution: $P(T) = {dec: k/10000} + {dec: h/10000} = {dec: t/10000}$

## Question

- question: Une personne a un test positif. Quelle est la probabilité qu’elle soit malade ? Donnez une fraction.
- expect: number
- answer: {k/g}/{t/g}
- wrong: {dec: s/100}
- wrong: {dec: k/10000}
- wrong: {dec: 1-f/100}
- hint: On cherche $P_T(M)$.
- solution: $P_T(M) = P(M ∩ T)/P(T) = {dec: k/10000}/{dec: t/10000} = {k/g}/{t/g}$
- solution: Cela fait environ {round(100*k/t)} %.

## Question

- question: Pourquoi cette probabilité est-elle bien plus petite que {s} % ?
- expect: choice
- answer: les personnes non malades sont si nombreuses que leurs faux positifs dépassent les vrais
- wrong: le test est faux une fois sur deux
- wrong: les malades ont rarement un test positif
- wrong: il y a une erreur : les deux nombres devraient être égaux
- solution: Sur 10 000 personnes, il y a {k} vrais positifs et {h} faux positifs.
- solution: Un test positif est donc surtout une raison de faire un second examen.

## Question

- question: Quelle est la probabilité que le test d’une personne prise au hasard soit négatif ?
- expect: number
- answer: {dec: z/10000}
- wrong: {dec: t/10000}
- wrong: {dec: 1-f/100}
- wrong: {dec: x/10000}
- solution: $P(~T) = 1 - P(T) = 1 - {dec: t/10000} = {dec: z/10000}$
- solution: Parmi ces tests négatifs, les malades sont très rares : {y} sur {z}.
