---
skill: al-esp
sheet: al-esperance
---

# Espérance

## al-esp-01

- level: bases
- draw: x = -3..1 ; y = 2..4 ; z = 5..10 ; a = 1..8 ; b = 1..8
- where: x ≠ 0 ; a + b < 10 ; x*a + y*b + z*(10 - a - b) ≠ 0
- let: c = 10 - a - b
- figure: grid: $x_i$ ; {x} ; {y} ; {z} | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10}
- question: Calculez l’espérance $E(X)$.
- expect: number
- answer: {dec: (x*a + y*b + z*c)/10}
- wrong: {(x + y + z)/3}
- wrong: {x + y + z}
- wrong: {dec: (abs(x)*a + y*b + z*c)/10}
- hint: Multipliez chaque valeur par sa probabilité, puis ajoutez.
- solution: $E(X) = {x} × {dec: a/10} + {y} × {dec: b/10} + {z} × {dec: c/10} = {dec: x*a/10} + {dec: y*b/10} + {dec: z*c/10} = {dec: (x*a + y*b + z*c)/10}$

## al-esp-02

- level: bases
- draw: a = 0..4 ; b = 5..9 ; c = 10..15 ; d = 16..30
- question: Une roue a quatre secteurs de même taille, avec les gains {a} €, {b} €, {c} € et {d} €. On la tourne une fois, et $X$ est le gain. Calculez l’espérance $E(X)$.
- expect: number
- answer: {dec: (a + b + c + d)/4}
- wrong: {a + b + c + d}
- wrong: {(a + b + c + d)/3}
- wrong: {(b + c)/2 + 1}
- hint: Les quatre gains ont la même probabilité.
- solution: Les quatre gains ont la même probabilité, $1/4$ : l’espérance est leur moyenne.
- solution: $E(X) = ({a} + {b} + {c} + {d})/4 = {dec: (a + b + c + d)/4}$

## al-esp-03

- level: bases
- draw: e = 2..9 ; t = -1 | 1
- question: $X$ est le gain d’un joueur à une partie, et $E(X) = {dec: t*e/10}$, en euros. Que peut-on dire ?
- expect: choice
- answer: sur un grand nombre de parties, il {if: t > 0 | gagne | perd} en moyenne {e}0 centimes par partie
- wrong: à chaque partie, il {if: t > 0 | gagne | perd} {e}0 centimes
- wrong: il gagne une partie sur {e}
- wrong: il {if: t > 0 | gagne | perd} toujours au bout de {e} parties
- hint: L’espérance est une moyenne.
- solution: L’espérance est le gain moyen par partie, quand on joue un très grand nombre de fois.
- solution: Elle ne dit rien d’une partie en particulier.

## al-esp-04

- level: methodes
- draw: n = 50 | 100 | 200 ; g = 50 | 100 | 200 ; k = 2..8 ; h = 5 | 10 | 20
- where: k*h ≠ g
- question: Une loterie a {n} tickets. Un seul rapporte {g} €, {k} rapportent {h} €, et les autres rien. On tire un ticket, et $X$ est la somme gagnée. Calculez l’espérance $E(X)$, en euros.
- expect: number
- answer: {dec: (g + k*h)/n}
- wrong: {dec: (g + h)/n}
- wrong: {dec: (g + k*h)/(k + 1)}
- wrong: {g + k*h}
- hint: $P(X = {g}) = 1/{n}$ et $P(X = {h}) = {k}/{n}$.
- solution: $P(X = {g}) = 1/{n}$, $P(X = {h}) = {k}/{n}$, et les autres tickets rapportent 0.
- solution: $E(X) = {g} × 1/{n} + {h} × {k}/{n} = {g + k*h}/{n} = {dec: (g + k*h)/n}$

## al-esp-05

- level: methodes
- draw: p = 2 | 4 | 5 | 6 | 8 ; x = 1..5 ; y = 2..12
- where: x < y ; y ≠ 10 - p
- let: s = (10 - p)*x + p*y
- question: $X$ vaut {x} avec la probabilité {dec: 1 - p/10}, et $a$ avec la probabilité {dec: p/10}. On sait que $E(X) = {dec: s/10}$. Que vaut $a$ ?
- expect: number
- answer: {y}
- wrong: {dec: s/10}
- wrong: {dec: p*y/10}
- wrong: {y + x}
- hint: Écrivez $E(X)$ en fonction de $a$.
- solution: ${x} × {dec: 1 - p/10} + {dec: p/10}a = {dec: s/10}$
- solution: ${dec: p/10}a = {dec: s/10} - {dec: (10 - p)*x/10} = {dec: p*y/10}$
- solution: $a = {dec: p*y/10}/{dec: p/10} = {y}$

## al-esp-06

- level: methodes
- draw: x = -5..0 ; d = 2 | 4 | 5 | 8 | 10 ; p = 1..9
- where: p ≠ 5 ; x + d ≠ 0 ; x ≠ 0
- let: y = x + d ; e = (10*x + p*d)/10
- question: $X$ vaut {y} avec la probabilité $p$, et ${x}$ avec la probabilité $1 - p$. On sait que $E(X) = {dec: e}$. Que vaut $p$ ?
- expect: number
- answer: {dec: p/10}
- wrong: {dec: 1 - p/10}
- wrong: {dec: p*d/10}
- wrong: 0,5
- hint: Écrivez $E(X)$ en fonction de $p$, puis résolvez.
- solution: $E(X) = {y}p + ({x})(1 - p) = {d}p + ({x})$
- solution: ${d}p + ({x}) = {dec: e}$, donc ${d}p = {dec: p*d/10}$.
- solution: $p = {dec: p*d/10}/{d} = {dec: p/10}$

## al-esp-07

- level: defis
- draw: a = 1..7 ; b = 1..7 ; x = 2..4 ; y = 5..9
- where: a + b < 10 ; a ≠ b
- let: c = 10 - a - b ; s = x*b + y*c
- figure: grid: $x_i$ ; 0 ; {x} ; {y} | $P(X = x_i)$ ; {dec: a/10} ; $p$ ; $q$
- question: On sait que $E(X) = {dec: s/10}$. Calculez $q$.
- expect: number
- answer: {dec: c/10}
- wrong: {dec: b/10}
- wrong: {dec: 1 - a/10}
- wrong: {dec: (10 - a)/20}
- hint: Écrivez deux équations : la somme des probabilités, et l’espérance.
- solution: La somme vaut 1 : $p + q = {dec: 1 - a/10}$, donc $p = {dec: 1 - a/10} - q$.
- solution: L’espérance : ${x}p + {y}q = {dec: s/10}$.
- solution: On remplace $p$ : ${dec: x*(10 - a)/10} + {y - x}q = {dec: s/10}$.
- solution: ${y - x}q = {dec: (y - x)*c/10}$, donc $q = {dec: c/10}$.

## al-esp-08

- level: defis
- draw: p = 1..4 ; g = 4..12 ; m = 1..3 ; n = 2..9
- where: p*g - (10 - p)*m ≠ 0
- let: s = p*g - (10 - p)*m
- question: À chaque partie, on gagne {g} € avec la probabilité {dec: p/10}, et on perd {m} € sinon. Quel gain total peut-on attendre, en moyenne, pour {n*100} parties ?
- expect: number
- answer: {s*n*10}
- wrong: {(p*g + (10 - p)*m)*n*10}
- wrong: {dec: s/10}
- wrong: {p*g*n*10}
- hint: Calculez d’abord l’espérance pour une partie. Une perte est négative.
- solution: $E(X) = {g} × {dec: p/10} + ({-m}) × {dec: 1 - p/10} = {dec: p*g/10} - {dec: (10 - p)*m/10} = {dec: s/10}$
- solution: Pour {n*100} parties : ${n*100} × ({dec: s/10}) = {s*n*10}$.

## al-esp-09

- level: defis
- draw: k = 2..6 ; g = 2..6 ; m = 1..3
- where: round(k*g/m) = k*g/m ; g ≠ m ; k*g/m ≠ k
- question: Une urne contient {k} boules gagnantes et $n$ perdantes. On tire une boule : on gagne {g} € avec une gagnante, et on perd {m} € avec une perdante. Pour quelle valeur de $n$ l’espérance du gain est-elle nulle ?
- expect: number
- answer: {k*g/m}
- wrong: {k}
- wrong: {k*m/g}
- wrong: {g*k + m}
- hint: Il y a $n + {k}$ boules en tout.
- solution: $E(X) = {g} × {k}/(n + {k}) - {m} × n/(n + {k}) = ({g*k} - {m}n)/(n + {k})$
- solution: Ce quotient est nul quand ${g*k} - {m}n = 0$.
- solution: $n = {k*g/m}$
