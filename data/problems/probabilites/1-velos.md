---
id: pb-prb-1
level: bases
skill: pb-prb
sheet: inverser
draw: p = 2 | 3 | 4 ; q = 2 | 3 | 4 ; r = 1 | 2
where: q > r ; p ≠ q
let: a = p*q ; b = (10-p)*r ; t = a + b ; g = gcd(a;t)
figure: 'tree: E {dec: p/10} [R {dec: q/10} ; ~R] ; ~E [R {dec: r/10} ; ~R]'
---

# Les vélos en libre-service

Une ville loue des vélos. {p*10} % sont électriques. Un vélo électrique est en réparation avec la probabilité {dec: q/10}, un autre vélo avec la probabilité {dec: r/10}. On choisit un vélo au hasard. $E$ : « il est électrique » ; $R$ : « il est en réparation ».

## Question

- question: Calculez $P(~E)$.
- expect: number
- answer: {dec: 1-p/10}
- wrong: {dec: p/10}
- wrong: {dec: 1-r/10}
- wrong: {dec: 1-q/10}
- solution: $P(~E) = 1 - P(E) = 1 - {dec: p/10} = {dec: 1-p/10}$

## Question

- question: Calculez $P(E ∩ R)$.
- expect: number
- answer: {dec: a/100}
- wrong: {dec: (p+q)/10}
- wrong: {dec: q/10}
- wrong: {dec: b/100}
- solution: On multiplie le long du chemin $E$, puis $R$ :
- solution: $P(E ∩ R) = {dec: p/10} × {dec: q/10} = {dec: a/100}$

## Question

- question: Quelle est la probabilité que le vélo soit en réparation ?
- expect: number
- answer: {dec: t/100}
- wrong: {dec: (q+r)/10}
- wrong: {dec: a/100}
- wrong: {dec: (q+r)/20}
- hint: Deux chemins mènent à $R$.
- solution: $P(~E ∩ R) = {dec: 1-p/10} × {dec: r/10} = {dec: b/100}$
- solution: $P(R) = P(E ∩ R) + P(~E ∩ R) = {dec: a/100} + {dec: b/100} = {dec: t/100}$

## Question

- question: Le vélo est en réparation. Quelle est la probabilité qu’il soit électrique ? Donnez une fraction.
- expect: number
- answer: {a/g}/{t/g}
- wrong: {dec: q/10}
- wrong: {dec: a/100}
- wrong: {dec: p/10}
- hint: On cherche $P_R(E)$.
- solution: On sait que le vélo est en réparation : on cherche la probabilité de $E$ sachant $R$, et on divise par $P(R)$.
- solution: $P_R(E) = P(E ∩ R)/P(R) = {dec: a/100}/{dec: t/100} = {a/g}/{t/g}$
