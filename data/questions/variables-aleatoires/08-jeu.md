---
skill: al-jeu
sheet: al-jeu
---

# Jeux et décisions

## al-jeu-01

- level: bases
- draw: g = 2..9 ; m = 1..4 ; k = 2..6 ; t = -1 | 0 | 1
- where: g - (k - 1)*m = t
- question: On lance une roue à {k} secteurs de même taille. Un seul gagne : le gain net est alors {g} €. Sinon, on perd {m} €. Ce jeu est-il équitable ?
- expect: choice
- answer: {if: t = 0 | oui | {if: t > 0 | non, il est favorable au joueur | non, il est défavorable au joueur}}
- wrong: {if: t = 0 | non, il est défavorable au joueur | oui}
- wrong: {if: t > 0 | non, il est défavorable au joueur | non, il est favorable au joueur}
- hint: Calculez l’espérance du gain net.
- solution: $E(X) = {g} × 1/{k} - {m} × {k - 1}/{k} = ({g} - {m*(k - 1)})/{k}{if: t = 0 | = 0 | = {t/k}}$
- solution: {if: t = 0 | L’espérance est nulle : le jeu est équitable. | {if: t > 0 | L’espérance est positive : le jeu est favorable au joueur. | L’espérance est négative : le jeu est défavorable au joueur.}}

## al-jeu-02

- level: bases
- draw: m = 2..5 ; r = 8..30
- question: On mise {m} €, et on reçoit {r} €. Quel est le gain net, en euros ?
- expect: number
- answer: {r - m}
- wrong: {r}
- wrong: {r + m}
- wrong: {m - r}
- hint: Ce que l’on reçoit, moins la mise.
- solution: ${r} - {m} = {r - m}$ : le gain net est {r - m} €.

## al-jeu-03

- level: bases
- draw: g = 10 | 20 | 30 | 40 | 50 ; p = 1..5
- question: Un jeu rapporte {g} € avec la probabilité {dec: p/10}, et rien sinon. Quelle mise, en euros, rend ce jeu équitable ?
- expect: number
- answer: {g*p/10}
- wrong: {g/2 + 1}
- wrong: {g*(10 - p)/10 + 1}
- wrong: {dec: p/10}
- hint: La mise équitable est l’espérance de la somme reçue.
- solution: La somme reçue a pour espérance ${g} × {dec: p/10} + 0 = {g*p/10}$.
- solution: La mise équitable est {g*p/10} €.

## al-jeu-04

- level: methodes
- draw: a = 1..3 ; b = 1..3 ; g = 10..30 ; h = 2..8
- where: round((a*g + b*h)/10) = (a*g + b*h)/10
- question: Une roue a 10 secteurs de même taille : {a} {if: a = 1 | rapporte | rapportent} {g} €, {b} {if: b = 1 | rapporte | rapportent} {h} €, et les autres rien. Quelle mise, en euros, rend ce jeu équitable ?
- expect: number
- answer: {(a*g + b*h)/10}
- wrong: {a*g + b*h}
- wrong: {(g + h)/10}
- wrong: {(a*g + b*h)/(a + b)}
- hint: Calculez l’espérance de la somme reçue.
- solution: $E(G) = {g} × {a}/10 + {h} × {b}/10 = {a*g + b*h}/10 = {(a*g + b*h)/10}$
- solution: Le jeu est équitable quand la mise est égale à $E(G)$ : {(a*g + b*h)/10} €.

## al-jeu-05

- level: methodes
- draw: m = 2..6 ; p = 1 | 2 | 4 | 5
- where: 10*m/p ≠ m*(10 - p)
- question: On mise {m} €. On reçoit une somme $s$ avec la probabilité {dec: p/10}, et rien sinon. Quelle valeur de $s$, en euros, rend le jeu équitable ?
- expect: number
- answer: {dec: 10*m/p}
- wrong: {dec: 10*m/p - m}
- wrong: {dec: m*p/10}
- wrong: {m*10 + p}
- hint: L’espérance de la somme reçue doit être égale à la mise.
- solution: L’espérance de la somme reçue est ${dec: p/10}s$.
- solution: ${dec: p/10}s = {m}$, donc $s = {m}/{dec: p/10} = {dec: 10*m/p}$.

## al-jeu-06

- level: methodes
- draw: c = 2..9 ; p = 1..5 ; b = 10..40
- where: round(b/5) = b/5
- question: Un assureur rembourse {c} 000 € en cas d’accident, avec la probabilité {dec: p/100}. Quelle prime, en euros, doit-il demander pour gagner en moyenne {b} € par client ?
- expect: number
- answer: {10*c*p + b}
- wrong: {10*c*p}
- wrong: {10*c*p - b}
- wrong: {c*1000 + b}
- hint: Calculez d’abord le remboursement moyen.
- solution: Le remboursement moyen est ${c*1000} × {dec: p/100} = {10*c*p}$.
- solution: La prime doit le couvrir, et laisser {b} € : ${10*c*p} + {b} = {10*c*p + b}$.

## al-jeu-07

- level: defis
- draw: k = 1..5 ; g = 3..12 ; m = 1..4
- where: round(k*g/m) = k*g/m ; k*g/m ≠ k ; m > 1
- question: Un sac contient {k} {if: k = 1 | jeton gagnant | jetons gagnants}, qui {if: k = 1 | donne | donnent} un gain net de {g} €, et $n$ jetons perdants, qui font perdre {m} €. Pour quelle valeur de $n$ le jeu est-il équitable ?
- expect: number
- answer: {k*g/m}
- wrong: {k*g}
- wrong: {k*m}
- wrong: {k*g/m + k}
- hint: Écrivez que l’espérance est nulle.
- solution: $E(X) = ({k} × {g} - {m}n)/(n + {k})$
- solution: $E(X) = 0$ quand ${m}n = {k*g}$, donc $n = {k*g/m}$.

## al-jeu-08

- level: defis
- draw: m = 2..5 ; g = 10..40 ; k = 4 | 5 | 8 | 10 ; n = 2..9
- where: m*k > g ; round(g/2) = g/2 ; round(100*n*g/k) = 100*n*g/k
- question: Une association organise un jeu. Chaque joueur mise {m} €, et reçoit {g} € avec la probabilité {dec: 1/k}. Si {n*100} personnes jouent, quel bénéfice l’association peut-elle attendre, en euros ?
- expect: number
- answer: {100*n*(m*k - g)/k}
- wrong: {100*n*m}
- wrong: {100*n*g/k}
- wrong: {100*n*(m*k + g)/k}
- hint: Pour un joueur : la mise, moins ce qu’il reçoit en moyenne.
- solution: En moyenne, un joueur reçoit ${g} × {dec: 1/k} = {dec: g/k}$ euros.
- solution: L’association gagne en moyenne ${m} - {dec: g/k} = {dec: m - g/k}$ euros par joueur.
- solution: Pour {n*100} joueurs : ${n*100} × {dec: m - g/k} = {100*n*(m*k - g)/k}$.

## al-jeu-09

- level: defis
- draw: e = 5..12 ; s = 1..3 ; d = 2..6 ; t = 0 | 1
- question: Deux placements rapportent en moyenne {e} € par mois. Le premier a un écart type de {s + t*d} €, le second de {s + (1 - t)*d} €. On veut prendre le moins de risque possible. Lequel choisir ?
- expect: choice
- answer: {if: t = 0 | le premier, car son écart type est plus petit | le second, car son écart type est plus petit}
- wrong: {if: t = 0 | le second, car son écart type est plus grand | le premier, car son écart type est plus grand}
- wrong: peu importe, car les espérances sont égales
- hint: L’écart type mesure à quel point les gains varient.
- solution: Les espérances sont égales : en moyenne, les deux rapportent autant.
- solution: Un petit écart type veut dire que les gains restent proches de {e} € : c’est le {if: t = 0 | premier | second} placement.
