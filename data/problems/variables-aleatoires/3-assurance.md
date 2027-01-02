---
id: al-prb-3
level: methodes
skill: al-prb
sheet: al-jeu
draw: p = 2..5 ; q = 6..12 ; r = 400 | 500 | 600 | 800 ; s = 50 | 100 | 150 ; b = 10..20 ; n = 2..9
where: round((p*r + q*s)/100) = (p*r + q*s)/100
let: e = (p*r + q*s)/100
---

# Assurer son vélo

Un assureur propose un contrat pour un vélo. Dans l’année, le vélo est volé avec la probabilité {dec: p/100} : l’assureur verse alors {r} €. Il est abimé avec la probabilité {dec: q/100} : l’assureur verse {s} €. Les deux n’arrivent pas la même année. $X$ est la somme versée pour un client en un an.

## Question

- sheet: al-loi
- question: Quelle est la probabilité que l’assureur n’ait rien à verser ? Calculez $P(X = 0)$.
- expect: number
- answer: {dec: 1 - (p + q)/100}
- wrong: {dec: (p + q)/100}
- wrong: {dec: 1 - p*q/10000}
- wrong: {dec: 1 - p/100}
- hint: La somme des probabilités vaut 1.
- solution: $P(X = 0) = 1 - {dec: p/100} - {dec: q/100} = {dec: 1 - (p + q)/100}$

## Question

- sheet: al-esperance
- question: Calculez $E(X)$, la somme versée en moyenne par client.
- expect: number
- answer: {e}
- wrong: {dec: p*r/100}
- wrong: {r + s}
- wrong: {(r + s)/2}
- hint: Multipliez chaque somme par sa probabilité.
- solution: $E(X) = {r} × {dec: p/100} + {s} × {dec: q/100} + 0 = {dec: p*r/100} + {dec: q*s/100} = {e}$

## Question

- question: L’assureur veut gagner en moyenne {b} € par client. Quel prix doit-il fixer pour le contrat, en euros ?
- expect: number
- answer: {e + b}
- wrong: {abs(e - b) + 1}
- wrong: {b}
- wrong: {r + b}
- hint: Le prix couvre la somme versée en moyenne, et le gain voulu.
- solution: Avec un prix $c$, le gain moyen est $c - E(X)$.
- solution: $c - {e} = {b}$, donc $c = {e} + {b} = {e + b}$.

## Question

- question: L’assureur vend {n*100} contrats à ce prix. Un client dit : « Vous êtes sûr de gagner {n*100*b} €. » A-t-il raison ?
- expect: choice
- answer: non, c’est seulement le gain moyen attendu
- wrong: oui, car l’espérance donne le gain exact
- wrong: non, car l’assureur gagne toujours plus
- hint: L’espérance est une moyenne.
- solution: L’espérance du gain total est bien ${n*100} × {b} = {n*100*b}$.
- solution: Mais le nombre de vols dépend du hasard : le gain réel sera proche de cette somme, un peu plus ou un peu moins.
