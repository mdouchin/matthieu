---
id: ps-prb-1
level: bases
skill: ps-prb
sheet: ps-definition
draw: f = 4..9 ; d = 2..5
let: p = 10*f ; l = 10*d
---

# Tirer un traineau

Un enfant tire un traineau sur {l} m de neige plate. La corde exerce une force de {p} newtons. Le travail d’une force, en joules, est le produit scalaire de la force et du déplacement : $W = F × d × cos(θ)$.

## Question

- question: La corde fait un angle de $60°$ avec le sol. Calculez le travail de la force, en joules.
- expect: number
- answer: {p*l/2}
- wrong: {p*l}
- wrong: {p + l}
- wrong: {2*p*l}
- hint: $cos(60°) = 1/2$.
- solution: $W = {p} × {l} × cos(60°) = {p} × {l} × 1/2 = {p*l/2}$

## Question

- question: L’enfant baisse la corde : l’angle devient $30°$. Calculez la valeur exacte du travail, en joules.
- expect: number
- answer: {p*l/2}√3
- wrong: {p*l/2}√2
- wrong: {p*l/4}
- wrong: {p*l}√3
- hint: $cos(30°) = √3/2$.
- solution: $W = {p} × {l} × cos(30°) = {p*l} × √3/2 = {p*l/2}√3$

## Question

- question: Avec la même force, comment le travail change-t-il quand l’angle diminue ?
- expect: choice
- answer: il augmente
- wrong: il diminue
- wrong: il ne change pas
- hint: Comparez les deux résultats, avec $√3 ≈ 1,73$.
- solution: $√3$ est plus grand que 1 : ${p*l/2}√3$ est plus grand que {p*l/2}.
- solution: Plus la corde est proche du sol, plus le cosinus est grand, et plus la force est efficace.

## Question

- question: La neige freine le traineau avec une force de {f} newtons, de sens contraire au déplacement. Quel est le travail de cette force, en joules ?
- expect: number
- answer: {-f*l}
- wrong: {f*l}
- wrong: 0
- wrong: {-f*l/2}
- hint: L’angle est plat : $cos(180°) = -1$.
- solution: L’angle entre la force et le déplacement est plat : $cos(180°) = -1$.
- solution: $W = {f} × {l} × (-1) = {-f*l}$. Il est négatif : cette force s’oppose au mouvement.
