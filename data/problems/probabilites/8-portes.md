---
id: pb-prb-8
level: defis
skill: pb-prb
sheet: inverser
draw: n = 3..7
let: m = n - 1
---

# Le jeu des portes

Un cadeau est caché, au hasard, derrière l’une de {n} portes. Vous choisissez une porte. L’animateur, qui sait où est le cadeau, ouvre {if: n = 3 | une autre porte, vide | {n - 2} autres portes, toutes vides}. Il reste deux portes fermées : la vôtre et une autre. $C$ : « votre premier choix est le bon ».

## Question

- question: Calculez $P(C)$.
- expect: number
- answer: {1/n}
- wrong: {1/2}
- wrong: {m/n}
- wrong: {1/(n*n)}
- solution: Le cadeau est derrière l’une des {n} portes, au hasard : $P(C) = 1/{n}$.

## Question

- question: Vous gardez votre porte. Quelle est la probabilité de gagner ?
- expect: number
- answer: {1/n}
- wrong: {1/2}
- wrong: {m/n}
- wrong: {1/(n*n)}
- hint: L’animateur peut toujours ouvrir des portes vides, que votre choix soit bon ou non.
- solution: En gardant la porte, on gagne seulement si le premier choix était bon.
- solution: La probabilité est $P(C) = 1/{n}$. Ce que fait l’animateur n’y change rien.

## Question

- question: Vous changez de porte. Si $C$ est réalisé, quelle est la probabilité de gagner ?
- expect: number
- answer: 0
- wrong: 1
- wrong: {1/2}
- wrong: {1/n}
- solution: Si le premier choix était bon, changer fait perdre à coup sûr : $P_C(G) = 0$.

## Question

- question: Vous changez de porte. Si votre premier choix était mauvais, le cadeau est derrière l’autre porte fermée. Quelle est la probabilité de gagner ?
- expect: number
- answer: {m/n}
- wrong: {1/2}
- wrong: {1/n}
- wrong: {1/(m*n)}
- hint: On gagne donc quand $C$ n’est pas réalisé.
- solution: Si le premier choix était mauvais, le cadeau est derrière l’autre porte fermée : changer fait gagner.
- solution: $P(G) = P(C) × 0 + P(~C) × 1 = 1/{n} × 0 + {m}/{n} × 1 = {m}/{n}$

## Question

- question: Que vaut-il mieux faire ?
- expect: choice
- answer: changer de porte
- wrong: garder sa porte
- wrong: peu importe : il reste deux portes, donc une chance sur deux
- solution: En changeant, on gagne avec la probabilité ${m}/{n}$, contre $1/{n}$ en gardant sa porte.
- solution: Il reste deux portes, mais elles n’ont pas la même probabilité : l’animateur a choisi en sachant où est le cadeau.
