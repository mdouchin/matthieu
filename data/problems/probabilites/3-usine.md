---
id: pb-prb-3
level: methodes
skill: pb-prb
sheet: totales
draw: a = 5 | 6 ; b = 2 | 3 ; q = 1 | 2 ; r = 3 | 4 ; s = 5 | 6
where: a + b ≤ 8
let: c = 10 - a - b ; u = a*q ; v = b*r ; w = c*s ; t = u + v + w ; g = gcd(w;t)
figure: 'tree: A {dec: a/10} [D {dec: q/100} ; ~D] ; B {dec: b/10} [D {dec: r/100} ; ~D] ; C {dec: c/10} [D {dec: s/100} ; ~D]'
---

# Trois machines

Dans une usine, trois machines fabriquent toutes les pièces : A en fabrique {a*10} %, B {b*10} % et C {c*10} %. Le taux de défauts est de {q} % pour A, {r} % pour B et {s} % pour C. On prend une pièce au hasard. $D$ : « elle a un défaut ».

## Question

- question: Calculez $P(A ∩ D)$.
- expect: number
- answer: {dec: u/1000}
- wrong: {dec: q/100}
- wrong: {dec: a/10 + q/100}
- wrong: {dec: u/100}
- solution: On multiplie le long du chemin $A$, puis $D$ :
- solution: $P(A ∩ D) = P(A) × P_A(D) = {dec: a/10} × {dec: q/100} = {dec: u/1000}$

## Question

- question: La pièce vient de A, de B ou de C. Calculez $P(D)$, en ajoutant les trois chemins.
- expect: number
- answer: {dec: t/1000}
- wrong: {dec: (q+r+s)/100}
- wrong: {dec: u/1000}
- wrong: {dec: (u+v)/1000}
- hint: $P(D) = P(A ∩ D) + P(B ∩ D) + P(C ∩ D)$
- solution: $P(B ∩ D) = {dec: b/10} × {dec: r/100} = {dec: v/1000}$
- solution: $P(C ∩ D) = {dec: c/10} × {dec: s/100} = {dec: w/1000}$
- solution: $P(D) = {dec: u/1000} + {dec: v/1000} + {dec: w/1000} = {dec: t/1000}$

## Question

- question: Une pièce a un défaut. Quelle est la probabilité qu’elle vienne de C ? Donnez une fraction.
- expect: number
- answer: {w/g}/{t/g}
- wrong: {dec: s/100}
- wrong: {dec: c/10}
- wrong: {dec: w/1000}
- hint: On cherche $P_D(C)$.
- solution: On sait que la pièce a un défaut : on cherche la probabilité de $C$ sachant $D$, et on divise par $P(D)$.
- solution: $P_D(C) = P(C ∩ D)/P(D) = {dec: w/1000}/{dec: t/1000} = {w/g}/{t/g}$

## Question

- question: L’usine fabrique 10 000 pièces. Combien de pièces avec un défaut peut-on attendre, en moyenne ?
- expect: number
- answer: {10*t}
- wrong: {t}
- wrong: {10*u}
- wrong: {100*t}
- solution: On multiplie le nombre de pièces par $P(D)$ :
- solution: $10000 × {dec: t/1000} = {10*t}$
