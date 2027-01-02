---
id: al-prb-2
level: bases
skill: al-prb
sheet: al-loi
draw: a = 1..3 ; b = 1..4 ; c = 1..4 ; v = 12 | 15 | 18 | 20 ; f = 4..9
where: a + b + c < 10 ; a ≠ 10 - a - b - c ; b ≠ c
let: d = 10 - a - b - c ; s = b + 2*c + 3*d
figure: grid: $x_i$ ; 0 ; 1 ; 2 ; 3 | $P(X = x_i)$ ; {dec: a/10} ; {dec: b/10} ; {dec: c/10} ; ?
---

# Les gâteaux d’anniversaire

$X$ est le nombre de gâteaux d’anniversaire qu’une pâtisserie vend en une journée. Le tableau donne sa loi, avec une case vide.

## Question

- question: Calculez $P(X = 3)$.
- expect: number
- answer: {dec: d/10}
- wrong: {dec: (a + b + c)/10}
- wrong: 1
- wrong: {dec: a/10}
- hint: La somme des probabilités vaut 1.
- solution: $P(X = 3) = 1 - {dec: a/10} - {dec: b/10} - {dec: c/10} = {dec: d/10}$

## Question

- question: Quelle est la probabilité de vendre au moins un gâteau dans la journée ?
- expect: number
- answer: {dec: 1 - a/10}
- wrong: {dec: b/10}
- wrong: {dec: a/10}
- wrong: {dec: 1 - (a + b)/10}
- hint: Le contraire est « aucun gâteau ».
- solution: $P(X ≥ 1) = 1 - P(X = 0) = 1 - {dec: a/10} = {dec: 1 - a/10}$

## Question

- sheet: al-esperance
- question: Combien de gâteaux vend-on en moyenne par jour ? Calculez $E(X)$.
- expect: number
- answer: {dec: s/10}
- wrong: 1,5
- wrong: {dec: (b + 2*c)/10}
- wrong: 6
- hint: Utilisez la probabilité trouvée pour 3 gâteaux.
- solution: $E(X) = 0 × {dec: a/10} + 1 × {dec: b/10} + 2 × {dec: c/10} + 3 × {dec: d/10} = {dec: s/10}$

## Question

- sheet: al-linearite
- question: Un gâteau est vendu {v} €. La pâtisserie paie chaque jour {f} € de publicité pour ces gâteaux. Quelle recette moyenne lui reste-t-il par jour, en euros ?
- expect: number
- answer: {dec: v*s/10 - f}
- wrong: {dec: v*s/10}
- wrong: {dec: v*(s/10 - f)}
- wrong: {dec: v*s/10 + f}
- hint: Il reste ${v}X - {f}$.
- solution: $E({v}X - {f}) = {v} × {dec: s/10} - {f} = {dec: v*s/10} - {f} = {dec: v*s/10 - f}$
