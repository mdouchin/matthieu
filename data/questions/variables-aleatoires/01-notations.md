---
skill: al-not
sheet: al-variable
---

# Notations

## al-not-01

- level: bases
- draw: a = 2..9 ; t = 0 | 1 | 2 | 3
- question: Comment s’écrit l’événement « $X$ vaut {if: t = 0 | au moins | {if: t = 1 | au plus | {if: t = 2 | plus de | moins de}}} {a} » ?
- expect: choice
- answer: $event(X {if: t = 0 | ≥ | {if: t = 1 | ≤ | {if: t = 2 | > | <}}} {a})$
- wrong: $event(X {if: t = 0 | > | {if: t = 1 | < | {if: t = 2 | ≥ | ≤}}} {a})$
- wrong: $event(X {if: t = 0 | ≤ | {if: t = 1 | ≥ | {if: t = 2 | < | >}}} {a})$
- wrong: $event(X = {a})$
- hint: La valeur {a} elle-même convient-elle ?
- solution: « {if: t = 0 | Au moins {a} » veut dire {a} ou plus | {if: t = 1 | Au plus {a} » veut dire {a} ou moins | {if: t = 2 | Plus de {a} » ne compte pas {a} | Moins de {a} » ne compte pas {a}}}}.
- solution: L’événement est $event(X {if: t = 0 | ≥ | {if: t = 1 | ≤ | {if: t = 2 | > | <}}} {a})$.

## al-not-02

- level: bases
- draw: k = 2..4 ; m = 1..5 ; n = 1..6
- where: m ≠ n ; m ≠ k*n
- question: On lance un dé. Si le résultat est pair, on gagne {k} fois ce résultat, en euros. Sinon, on perd {m} €. On note $X$ le gain, négatif en cas de perte. Que vaut $X$ si le dé donne {n} ?
- expect: number
- answer: {if: n/2 = round(n/2) | {k*n} | {-m}}
- wrong: {if: n/2 = round(n/2) | {-m} | {k*n}}
- wrong: {n}
- wrong: {if: n/2 = round(n/2) | {k*n - m} | {m}}
- hint: Le résultat {n} est-il pair ?
- solution: {if: n/2 = round(n/2) | {n} est pair : on gagne {k} fois ce résultat. | {n} est impair : on perd {m} €, et une perte est un gain négatif.}
- solution: {if: n/2 = round(n/2) | $X = {k} × {n} = {k*n}$ | $X = {-m}$}

## al-not-03

- level: bases
- draw: n = 3..9
- question: On lance {n} fois une pièce, et $X$ est le nombre de « pile » obtenus. Combien de valeurs différentes $X$ peut-elle prendre ?
- expect: number
- answer: {n + 1}
- wrong: {n}
- wrong: 2
- wrong: {n - 1}
- hint: On peut aussi n’obtenir aucun « pile ».
- solution: $X$ peut valoir 0, 1, 2, et ainsi de suite jusqu’à {n}.
- solution: Cela fait ${n} + 1 = {n + 1}$ valeurs, avec le 0.

## al-not-04

- level: methodes
- draw: a = 2..9 ; t = 0 | 1
- question: $X$ ne prend que des valeurs entières. Quel est l’événement contraire de ${if: t = 0 | event(X ≥ {a}) | event(X ≤ {a})}$ ?
- expect: choice
- answer: ${if: t = 0 | event(X ≤ {a - 1}) | event(X ≥ {a + 1})}$
- wrong: ${if: t = 0 | event(X ≤ {a}) | event(X ≥ {a})}$
- wrong: ${if: t = 0 | event(X > {a}) | event(X < {a})}$
- wrong: ${if: t = 0 | event(X ≤ {a + 1}) | event(X ≥ {a - 1})}$
- hint: La valeur {a} ne peut pas être dans les deux événements.
- solution: Le contraire de ${if: t = 0 | event(X ≥ {a}) | event(X ≤ {a})}$ est ${if: t = 0 | event(X < {a}) | event(X > {a})}$.
- solution: Avec des valeurs entières, c’est ${if: t = 0 | event(X ≤ {a - 1}) | event(X ≥ {a + 1})}$.

## al-not-05

- level: methodes
- draw: a = 2..9 ; p = 5..95
- where: p ≠ 50
- question: On sait que $P(X ≤ {a}) = {dec: p/100}$. Calculez $P(X > {a})$.
- expect: number
- answer: {dec: 1 - p/100}
- wrong: {dec: p/100}
- wrong: {dec: 1 + p/100}
- wrong: {dec: p/200}
- hint: Ces deux événements sont contraires.
- solution: $event(X > {a})$ est le contraire de $event(X ≤ {a})$.
- solution: $P(X > {a}) = 1 - {dec: p/100} = {dec: 1 - p/100}$

## al-not-06

- level: methodes
- draw: s = 3..11
- where: s ≠ 7
- question: On lance deux dés, et $X$ est la somme des deux résultats. Combien de couples, comme $(1 ; 2)$, forment l’événement $event(X = {s})$ ?
- expect: number
- answer: {6 - abs(s - 7)}
- wrong: {s}
- wrong: {7 - abs(s - 7)}
- wrong: {5 - abs(s - 7)}
- hint: Le premier dé peut valoir de {max(1;s - 6)} à {min(6;s - 1)}.
- solution: Le premier dé peut valoir de {max(1;s - 6)} à {min(6;s - 1)}, et le second complète jusqu’à {s}.
- solution: Les couples vont de $({max(1;s - 6)} ; {s - max(1;s - 6)})$ à $({min(6;s - 1)} ; {s - min(6;s - 1)})$ : il y en a {6 - abs(s - 7)}.

## al-not-07

- level: defis
- draw: a = 1..5 ; d = 2..4 ; p = 1..5 ; q = 6..9
- where: p + q ≠ 10
- question: On sait que $P(X ≤ {a}) = {dec: p/10}$ et $P(X ≤ {a + d}) = {dec: q/10}$. Calculez $P({a} < X ≤ {a + d})$.
- expect: number
- answer: {dec: (q - p)/10}
- wrong: {dec: (q + p)/10}
- wrong: {dec: q*p/100}
- wrong: {dec: 1 - (q - p)/10}
- hint: On retire de $event(X ≤ {a + d})$ ce qui est dans $event(X ≤ {a})$.
- solution: $event(X ≤ {a + d})$ réunit $event(X ≤ {a})$ et $event({a} < X ≤ {a + d})$, qui n’ont rien en commun.
- solution: $P({a} < X ≤ {a + d}) = {dec: q/10} - {dec: p/10} = {dec: (q - p)/10}$

## al-not-08

- level: defis
- draw: n = 4 | 6 | 8 | 10 ; k = 2..9
- where: k < n
- question: On lance deux dés à {n} faces, numérotées de 1 à {n}. $X$ est le plus grand des deux résultats. Combien de couples forment l’événement $event(X ≤ {k})$ ?
- expect: number
- answer: {k^2}
- wrong: {2*k}
- wrong: {k}
- wrong: {2*k - 1}
- hint: Le plus grand est au plus {k} quand les deux dés donnent au plus {k}.
- solution: $X ≤ {k}$ veut dire que les *deux* dés donnent {k} ou moins.
- solution: Chaque dé a alors {k} possibilités : ${k} × {k} = {k^2}$ couples.

## al-not-09

- level: defis
- draw: k = 2..4 ; p = 1..9
- where: p ≠ 5
- question: $X$ prend des valeurs entières de ${-k}$ à {k}, et pour tout entier $i$, $P(X = -i) = P(X = i)$. On sait que $P(X = 0) = {dec: p/10}$. Calculez $P(X > 0)$.
- expect: number
- answer: {dec: (10 - p)/20}
- wrong: {dec: 1 - p/10}
- wrong: {dec: p/20}
- wrong: 0,5
- hint: $event(X > 0)$ et $event(X < 0)$ ont la même probabilité.
- solution: Par symétrie, $P(X > 0) = P(X < 0)$.
- solution: Les deux ensemble ont la probabilité $1 - {dec: p/10} = {dec: 1 - p/10}$.
- solution: $P(X > 0) = {dec: 1 - p/10}/2 = {dec: (10 - p)/20}$
