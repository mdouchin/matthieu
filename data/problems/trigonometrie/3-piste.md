---
id: tr-prb-3
level: bases
skill: tr-prb
sheet: reels-associes
draw: r = 30 | 40 | 50 | 60 ; n = 2..5 ; a = 1/4 | 1/3 | 1/2 | 2/3 | 5/6 | 6/5 | 5/4 | 4/3 | 3/2
let: b = a + 2*n ; c = a - 2*round(a/2 - 0.01)
---

# Deux coureurs sur une piste ronde

Une piste est un cercle de {r} m de rayon. Alice part du point de départ et court dans le sens direct. Elle s’arrête après avoir parcouru ${pi: r*b}$ mètres.

## Question

- sheet: radian
- question: La longueur d’un arc est le produit du rayon par l’angle en radians. De quel angle Alice a-t-elle tourné en tout, tours compris, en radians ?
- expect: number
- answer: {pi: b}
- wrong: {pi: b/2}
- wrong: {pi: r*b}
- wrong: {pi: 2*b}
- hint: Divisez la distance par le rayon.
- solution: $L = R × x$, donc $x = L/R$ :
- solution: $({pi: r*b})/{r} = {pi: b}$

## Question

- question: Combien de tours complets a-t-elle faits ?
- expect: number
- answer: {n}
- wrong: {2*n}
- wrong: {n + 1}
- wrong: {n - 1}
- hint: Un tour mesure $2π$ radians.
- solution: Un tour mesure $2π$. On cherche combien de fois $2π$ tient dans ${pi: b}$ :
- solution: ${pi: b} = {n} × 2π + {pi: a}$
- solution: ${pi: a}$ est plus petit que $2π$ : elle a fait {n} tours complets.

## Question

- question: Son point d’arrivée correspond à l’angle trouvé à la première question. Quel réel de $]-π ; π]$ donne le même point ?
- expect: number
- answer: {pi: c}
- wrong: {pi: -c}
- wrong: {if: a > 1 | {pi: a - 1} | {pi: a - 2}}
- wrong: {pi: b}
- hint: Enlevez des tours complets.
- solution: Après {n} tours complets, il reste ${pi: a}$.
- solution: {if: a > 1 | Ce réel dépasse $π$ : on enlève encore un tour. | Ce réel est bien entre $-π$ et $π$.}
- solution: ${if: a > 1 | {pi: a} - 2π = {pi: c} | x = {pi: c}}$

## Question

- sheet: radian
- question: Bilal part du même point, mais court dans l’autre sens. Il rejoint Alice sans avoir fait un tour complet. Quelle distance exacte a-t-il parcourue, en mètres ?
- expect: number
- answer: {pi: r*(2 - a)}
- wrong: {pi: r*a}
- wrong: {pi: 2 - a}
- wrong: {pi: 2*r}
- hint: Ensemble, le chemin de Bilal et les derniers mètres d’Alice font un tour.
- solution: Dans le sens direct, le point d’arrivée est à un angle ${pi: a}$ du départ. Dans l’autre sens, il reste :
- solution: $2π - {pi: a} = {pi: 2 - a}$
- solution: On multiplie par le rayon :
- solution: ${r} × {pi: 2 - a} = {pi: r*(2 - a)}$
