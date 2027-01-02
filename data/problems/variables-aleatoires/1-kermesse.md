---
id: al-prb-1
level: bases
skill: al-prb
sheet: al-jeu
draw: a = 1..2 ; b = 3..6 ; g = 20 | 30 | 40 ; h = 5 | 10 ; m = 3..6
where: a*g + b*h < 20*m ; round((a*g + b*h)/2) = (a*g + b*h)/2
---

# La roue de la kermesse

Une roue a 20 secteurs de même taille. {if: a = 1 | Un secteur rapporte | Deux secteurs rapportent} {g} €, {b} secteurs rapportent {h} €, et les autres rien. Chaque joueur mise {m} €, puis tourne la roue. On note $G$ la somme reçue, sans compter la mise.

## Question

- sheet: al-determiner
- question: Calculez $P(G = {h})$.
- expect: number
- answer: {b/20}
- wrong: {a/20}
- wrong: {b/(a + b)}
- wrong: {h/20}
- hint: Comptez les secteurs qui rapportent {h} €.
- solution: {b} secteurs sur 20 rapportent {h} € : $P(G = {h}) = {b/20}$.

## Question

- sheet: al-esperance
- question: Calculez l’espérance $E(G)$, en euros.
- expect: number
- answer: {dec: (a*g + b*h)/20}
- wrong: {dec: (g + h)/20}
- wrong: {a*g + b*h}
- wrong: {(g + h)/3}
- hint: $E(G) = {g} × P(G = {g}) + {h} × P(G = {h})$.
- solution: $E(G) = {g} × {a}/20 + {h} × {b}/20 = {a*g + b*h}/20 = {dec: (a*g + b*h)/20}$

## Question

- question: Quel est le gain net moyen d’un joueur, une fois sa mise payée ?
- expect: number
- answer: {dec: (a*g + b*h)/20 - m}
- wrong: {dec: m - (a*g + b*h)/20}
- wrong: {dec: (a*g + b*h)/20 + m}
- wrong: {-m}
- hint: Le gain net est $G - {m}$.
- solution: $E(G - {m}) = E(G) - {m} = {dec: (a*g + b*h)/20} - {m} = {dec: (a*g + b*h)/20 - m}$
- solution: Le jeu est défavorable au joueur : c’est ainsi que la kermesse gagne de l’argent.

## Question

- question: 200 personnes jouent une fois. Quel bénéfice la kermesse peut-elle attendre, en euros ?
- expect: number
- answer: {200*m - 10*(a*g + b*h)}
- wrong: {200*m}
- wrong: {10*(a*g + b*h)}
- wrong: {200*m + 10*(a*g + b*h)}
- hint: Ce qu’un joueur perd en moyenne, la kermesse le gagne.
- solution: La kermesse gagne en moyenne ${m} - {dec: (a*g + b*h)/20} = {dec: m - (a*g + b*h)/20}$ euros par joueur.
- solution: $200 × {dec: m - (a*g + b*h)/20} = {200*m - 10*(a*g + b*h)}$
