---
id: pb-prb-5
level: methodes
skill: pb-prb
sheet: epreuves
draw: p = 3 | 4 | 6 | 7 ; q = 2 | 5 | 8
let: a = p*q ; b = p*(10-q) + (10-p)*q ; c = (10-p)*(10-q)
figure: 'tree: V {dec: p/10} [V {dec: q/10} ; R] ; R [V {dec: q/10} ; R]'
---

# Deux feux sur le trajet

Sur son trajet, Inès rencontre deux feux, qui fonctionnent indépendamment. Le premier est vert avec la probabilité {dec: p/10}, le second avec la probabilité {dec: q/10}. V : vert ; R : rouge. On néglige le feu orange.

## Question

- question: Quelle est la probabilité que les deux feux soient verts ?
- expect: number
- answer: {dec: a/100}
- wrong: {dec: (p+q)/20}
- wrong: {dec: c/100}
- wrong: {dec: b/100}
- solution: Il faut que le premier feu soit vert *et* que le second le soit aussi : c’est le chemin VV.
- solution: Les feux sont indépendants, on multiplie :
- solution: ${dec: p/10} × {dec: q/10} = {dec: a/100}$

## Question

- question: En passant par l’événement contraire, calculez la probabilité qu’elle s’arrête à un feu au moins.
- expect: number
- answer: {dec: 1-a/100}
- wrong: {dec: c/100}
- wrong: {dec: b/100}
- wrong: {dec: a/100}
- hint: Quel est le contraire de « au moins un feu rouge » ?
- solution: Le contraire est « les deux feux sont verts » :
- solution: $1 - {dec: a/100} = {dec: 1-a/100}$

## Question

- question: Quelle est la probabilité qu’elle s’arrête exactement une fois ?
- expect: number
- answer: {dec: b/100}
- wrong: {dec: 1-a/100}
- wrong: {dec: c/100}
- wrong: {dec: p*(10-q)/100}
- hint: Deux chemins conviennent : VR et RV.
- solution: Vert puis rouge : ${dec: p/10} × {dec: 1-q/10} = {dec: p*(10-q)/100}$.
- solution: Rouge puis vert : ${dec: 1-p/10} × {dec: q/10} = {dec: (10-p)*q/100}$.
- solution: On additionne : ${dec: p*(10-q)/100} + {dec: (10-p)*q/100} = {dec: b/100}$.

## Question

- question: Chaque arrêt fait perdre une minute. Elle part avec une minute d’avance. Quelle est la probabilité qu’elle arrive en retard ?
- expect: number
- answer: {dec: c/100}
- wrong: {dec: 1-a/100}
- wrong: {dec: b/100}
- wrong: {dec: 1-c/100}
- solution: Elle est en retard si elle s’arrête deux fois : les deux feux sont rouges.
- solution: ${dec: 1-p/10} × {dec: 1-q/10} = {dec: c/100}$
