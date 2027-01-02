---
id: pb-prb-7
level: defis
extra: oui
skill: pb-prb
sheet: bernoulli
draw: p = 2 | 3 | 4 | 6 | 7
let: q = 10 - p ; k = p*q ; m = k*k
figure: 'tree: D {dec: p/10} [D {dec: p/10} ; G {dec: q/10}] ; G {dec: q/10} [D {dec: p/10} ; G {dec: q/10}]'
---

# La marche au hasard

Un pion est sur la case 0 d’une ligne graduée. À chaque étape, il avance d’une case vers la droite (D) avec la probabilité {dec: p/10}, sinon il recule d’une case vers la gauche (G). Les étapes sont indépendantes. L’arbre montre les deux premières étapes.

## Question

- question: Quelle est la probabilité que le pion soit sur la case 2 après 2 étapes ?
- expect: number
- answer: {dec: p*p/100}
- wrong: {dec: 2*p/10}
- wrong: {dec: k/100}
- wrong: {dec: q*q/100}
- solution: Il faut aller deux fois à droite : ${dec: p/10} × {dec: p/10} = {dec: p*p/100}$.

## Question

- question: Quelle est la probabilité que le pion soit revenu sur la case 0 après 2 étapes ?
- expect: number
- answer: {dec: 2*k/100}
- wrong: {dec: k/100}
- wrong: {dec: 1-p*p/100}
- wrong: {dec: p/10}
- hint: Deux chemins ramènent le pion en 0.
- solution: Les chemins DG et GD conviennent. Chacun a pour probabilité ${dec: p/10} × {dec: q/10} = {dec: k/100}$.
- solution: $2 × {dec: k/100} = {dec: 2*k/100}$

## Question

- question: Après 3 étapes, le pion peut-il être sur la case 0 ?
- expect: choice
- answer: non, car 3 est impair
- wrong: oui, avec la probabilité {dec: 3*k/100}
- wrong: oui, si {dec: p/10} est assez grand
- wrong: non, car il s’éloigne toujours
- solution: Pour revenir en 0, il faut autant de pas à droite que de pas à gauche.
- solution: Le nombre d’étapes doit donc être pair.

## Question

- question: Pour revenir sur la case 0 en 4 étapes, il faut deux D et deux G. Combien de chemins conviennent ?
- expect: number
- answer: 6
- wrong: 4
- wrong: 2
- wrong: 8
- hint: Écrivez-les tous, en commençant par DDGG.
- solution: Il faut deux D et deux G : DDGG, DGDG, DGGD, GDDG, GDGD et GGDD.
- solution: Il y a 6 chemins.

## Question

- question: Quelle est la probabilité que le pion soit sur la case 0 après 4 étapes ?
- expect: number
- answer: {dec: 6*m/10000}
- wrong: {dec: m/10000}
- wrong: {dec: 4*m/10000}
- wrong: {dec: 2*m/10000}
- solution: Chaque chemin a pour probabilité $({dec: p/10})^2 × ({dec: q/10})^2 = {dec: m/10000}$.
- solution: $6 × {dec: m/10000} = {dec: 6*m/10000}$
