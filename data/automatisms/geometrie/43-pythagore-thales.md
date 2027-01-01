---
skill: au-pyt
method: Dans un triangle rectangle, le carré de l’hypoténuse est la somme des carrés des deux autres côtés. Avec deux droites parallèles, les longueurs sont proportionnelles.
---

# Pythagore et Thalès

## au-pyt-01

- draw: m = 2..4 ; n = 1..3 ; k = 1..2
- where: n < m ; (m + n)/2 ≠ round((m + n)/2) ; c < 27
- let: a = k*(m^2 - n^2) ; b = 2*k*m*n ; c = k*(m^2 + n^2)
- question: Un triangle est rectangle en $A$, avec $AB = {a}$ et $AC = {b}$. Combien vaut $BC$ ?
- expect: number
- answer: {c}
- wrong: {a + b}
- wrong: {c^2}
- wrong: {abs(a - b)}
- solution: ${a}^2 + {b}^2 = {a^2} + {b^2} = {c^2}$
- solution: Donc $BC = √{c^2} = {c}$.

## au-pyt-02

- draw: m = 2..4 ; n = 1..3 ; k = 1..2
- where: n < m ; (m + n)/2 ≠ round((m + n)/2) ; c < 27
- let: a = k*(m^2 - n^2) ; b = 2*k*m*n ; c = k*(m^2 + n^2)
- question: Un triangle est rectangle en $A$, avec $BC = {c}$ et $AB = {b}$. Combien vaut $AC$ ?
- expect: number
- answer: {a}
- wrong: {c - b}
- wrong: {c + b}
- wrong: {a^2}
- solution: L’hypoténuse est $BC$ : on soustrait.
- solution: ${c}^2 - {b}^2 = {c^2} - {b^2} = {a^2}$
- solution: Donc $AC = √{a^2} = {a}$.

## au-pyt-03

- draw: k = 2..5 ; a = 2..6 ; b = 2..7
- where: a ≠ b
- figure: plan: 9 5 | shape: 4,0 0,5 9,5 | line: {4 - 4/k},{5/k} {4 + 5/k},{5/k} | label: 4,0 n A | label: 0,5 w B | label: 9,5 e C | label: {4 - 4/k},{5/k} w M | label: {4 + 5/k},{5/k} e N
- question: Les droites $(MN)$ et $(BC)$ sont parallèles. $AM = {a}$, $AB = {k*a}$ et $AN = {b}$. Combien vaut $AC$ ?
- expect: number
- answer: {k*b}
- wrong: {b + k*a - a}
- wrong: {k*a}
- wrong: {k + b}
- solution: D’après le théorème de Thalès, $(AB)/(AM) = (AC)/(AN)$. Ce rapport vaut ${k*a}/{a} = {k}$.
- solution: ${k} × {b} = {k*b}$
