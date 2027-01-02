---
id: su-prb-9
level: defis
extra: oui
skill: su-prb
sheet: somme-cubes
draw: n = 5..8 ; p = 2..3 ; m = 9..11
let: t = n*(n + 1)/2 ; u = p*(p + 1)/2 ; w = m*(m + 1)/2
---

# Une pile de cubes

On empile {n} cubes pleins, du plus grand au plus petit. Leurs arêtes mesurent {n} dm, et ainsi de suite jusqu’à 1 dm. On cherche le volume total de la pile, en dm³.

## Question

- question: Quel est le volume du plus grand cube, en dm³ ?
- expect: number
- answer: {n^3}
- wrong: {3*n}
- wrong: {n^2}
- wrong: {6*n^2}
- solution: Le volume d’un cube d’arête $a$ est $a^3$ :
- solution: ${n}^3 = {n^3}$

## Question

- question: Calculez la hauteur de la pile, $1 + 2 + ⋯ + {n}$, en dm.
- expect: number
- answer: {t}
- wrong: {n*(n + 1)}
- wrong: {n*(n - 1)/2}
- wrong: {n^2}
- hint: La somme des $n$ premiers entiers est $n(n + 1)/2$.
- solution: On utilise la somme des $n$ premiers entiers, $n(n + 1)/2$ :
- solution: ${n} × {n + 1}/2 = {t}$

## Question

- question: La somme des cubes est le carré de la somme des entiers. Calculez le volume total, en dm³.
- expect: number
- answer: {t^2}
- wrong: {t^3}
- wrong: {n*(n + 1)*(2*n + 1)/6}
- wrong: {2*t}
- hint: On vient de trouver la somme des entiers : {t}.
- solution: $1^3 + 2^3 + ⋯ + {n}^3 = (1 + 2 + ⋯ + {n})^2$
- solution: ${t}^2 = {t^2}$

## Question

- question: On retire les {p} plus petits cubes. Quel volume reste-t-il, en dm³ ?
- expect: number
- answer: {t^2 - u^2}
- wrong: {(t - u)^2}
- wrong: {t^2 - u}
- wrong: {t^2 - p^3}
- hint: Calculez d’abord le volume des cubes retirés, avec la même formule.
- solution: Le volume des cubes retirés est le carré de la somme des {p} premiers entiers :
- solution: $({p} × {p + 1}/2)^2 = {u}^2 = {u^2}$
- solution: On l’enlève du volume total :
- solution: ${t^2} - {u^2} = {t^2 - u^2}$

## Question

- question: Une autre pile, faite de la même façon, a un volume de {w^2} dm³. Combien de cubes contient-elle ?
- expect: number
- answer: {m}
- wrong: {w}
- wrong: {m + 1}
- wrong: {m - 1}
- hint: La racine carrée du volume est $n(n + 1)/2$.
- solution: On note $n$ le nombre de cubes. Le volume est le carré de $n(n + 1)/2$, qui est positif :
- solution: $n(n + 1)/2 = √{w^2} = {w}$
- solution: $n(n + 1) = {2*w}$
- solution: On cherche deux entiers qui se suivent, de produit {2*w} :
- solution: ${m} × {m + 1} = {2*w}$
- solution: La pile contient {m} cubes.
