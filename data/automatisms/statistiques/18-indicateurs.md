---
skill: au-ind
method: Moyenne : la somme divisée par l’effectif total. Médiane : la valeur du milieu, une fois les valeurs rangées. Écart type : plus il est petit, plus les valeurs sont proches de la moyenne.
---

# Moyenne, médiane, quartiles

## au-ind-01

- draw: m = 8..14 ; d = 1..5 ; g = 1..5
- where: d ≠ g
- question: Quelle est la moyenne des notes {m - d} ; {m + g} ; {m + d} ; {m - g} ?
- expect: number
- answer: {m}
- wrong: {4*m}
- wrong: {m + 1}
- wrong: {m - 1}
- solution: $({m - d} + {m + g} + {m + d} + {m - g})/4 = {4*m}/4 = {m}$

## au-ind-02

- draw: p = 2..6 ; a = 1..3 ; b = 1..3 ; c = 1..3 ; d = 1..3
- let: q = p + a ; r = q + b ; s = r + c ; t = s + d
- question: Quelle est la médiane de la série {s} ; {p} ; {t} ; {r} ; {q} ?
- expect: number
- answer: {r}
- wrong: {t}
- wrong: {q}
- wrong: {s}
- solution: On range d’abord les valeurs : {p} ; {q} ; {r} ; {s} ; {t}.
- solution: La valeur du milieu est la troisième : {r}.

## au-ind-03

- draw: x = 5..11 ; c = 2 | 3 | 4 ; j = 1 | 2
- let: y = x + (1 + c)*j
- question: Un élève a {x} en contrôle, coefficient 1, et {y} en devoir, coefficient {c}. Quelle est sa moyenne ?
- expect: number
- answer: {x + c*j}
- wrong: {dec: (x + y)/2}
- wrong: {x + c*y}
- wrong: {y}
- solution: On multiplie chaque note par son coefficient, et on divise par la somme des coefficients :
- solution: $(1 × {x} + {c} × {y})/(1 + {c}) = {x + c*y}/{1 + c} = {x + c*j}$

## au-ind-04

- draw: m = 6..15 ; k = 2..5
- question: La moyenne d’une classe est {m}. Le professeur ajoute {k} points à chaque note. Quelle est la nouvelle moyenne ?
- expect: number
- answer: {m + k}
- wrong: {m}
- wrong: {m*k}
- wrong: {k}
- solution: Chaque note augmente de {k} : la moyenne aussi.
- solution: ${m} + {k} = {m + k}$

## au-ind-05

- draw: p = 1..4 ; a = 1..2 ; b = 1..3 ; c = 1..3 ; d = 1..2 ; g = 1..3
- let: q = p + a ; r = q + b ; s = r + c ; t = s + d ; u = t + g ; v = u + 1 ; w = v + 2
- question: Voici huit valeurs rangées : {p} ; {q} ; {r} ; {s} ; {t} ; {u} ; {v} ; {w}. Quel est le premier quartile ?
- expect: number
- answer: {q}
- wrong: {p}
- wrong: {r}
- wrong: {s}
- solution: Au moins un quart des valeurs doit être inférieur ou égal au premier quartile.
- solution: $8/4 = 2$ : c’est la deuxième valeur, {q}.

## au-ind-06

- draw: m = 10..14 ; a = 1..3 ; b = 4..7
- question: Deux archers ont la même moyenne, {m} points. L’écart type d’Anna est {a}, celui de Ben est {b}. Qui est le plus régulier ?
- expect: choice
- answer: Anna
- wrong: Ben
- wrong: Aussi réguliers l’un que l’autre
- wrong: On ne peut pas le savoir
- solution: Plus l’écart type est petit, plus les résultats sont proches de la moyenne.

## au-ind-07

- draw: a = 1..4 ; b = 1..5 ; c = 1..4
- where: m = round(m) ; a ≠ c
- let: n = a + b + c ; m = (5*a + 15*b + 25*c)/n
- figure: grid: Durée (min) ; 0 à 10 ; 10 à 20 ; 20 à 30 | Effectif ; {a} ; {b} ; {c}
- question: Ces données sont regroupées par classes. Estimez leur moyenne, en minutes, avec le centre de chaque classe.
- expect: number
- answer: {m}
- wrong: 15
- wrong: {m + 5}
- wrong: {m - 5}
- solution: Les centres sont $5$, $15$ et $25$, et l’effectif total est ${n}$ :
- solution: $({a} × 5 + {b} × 15 + {c} × 25)/{n} = {n*m}/{n} = {m}$

## au-ind-08

- draw: a = 2..6 ; b = 1..4 ; c = 2..5 ; k = 200 | 500 | 1000 | 3000
- question: Voici huit valeurs : {a} ; {a + b} ; {a + b + 3} ; {a + b + c + 4} ; {a + b + c + 8} ; {a + b + c + 11} ; {a + b + c + 15} ; {a + b + c + 20}. On remplace la plus grande par {k}. Que se passe-t-il ?
- expect: choice
- answer: La moyenne augmente
- wrong: La médiane augmente
- wrong: Le premier quartile augmente
- wrong: Le troisième quartile augmente
- solution: La moyenne dépend de toutes les valeurs. La médiane et les quartiles ne dépendent que du rang : ici, aucun rang ne change.

## au-ind-09

- draw: m = 5..12 ; k = 2 | 3 | 4 | 5
- question: Une série a pour moyenne {m}. On multiplie toutes ses valeurs par {k}. Quelle est la nouvelle moyenne ?
- expect: number
- answer: {m*k}
- wrong: {m + k}
- wrong: {m}
- wrong: {dec: m/k}
- solution: Si chaque valeur est multipliée par {k}, la somme aussi, et donc la moyenne.

## au-ind-10

- draw: m = 10..14 ; d = 1..4 ; g = 1..4
- where: d ≠ g
- question: Un élève a {m - d} et {m + g} à ses deux premiers contrôles. Combien lui faut-il au troisième pour avoir {m} de moyenne ?
- expect: number
- answer: {m + d - g}
- wrong: {m}
- wrong: {m - d + g}
- wrong: {3*m}
- solution: Il faut un total de $3 × {m} = {3*m}$ points.
- solution: ${3*m} - {m - d} - {m + g} = {m + d - g}$
