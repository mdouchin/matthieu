---
id: sd-pro-1
level: bases
skill: sd-pro
sheet: variations
draw: m = 2 | 3 | 4
let: b = 10*m ; k = 5*m^2 ; T = 2*m
---

# Le ballon

On lance un ballon depuis le sol. Après $t$ secondes, sa hauteur en mètres est $h(t) = -5t^2 + {b}t$, jusqu’à ce qu’il retombe.

## Question

- question: Quelle est la hauteur du ballon après 1 seconde, en mètres ?
- expect: number
- answer: {b - 5}
- wrong: {b + 5}
- wrong: {b}
- wrong: {5*b}
- hint: Remplacez $t$ par 1.
- solution: On remplace $t$ par 1 :
- solution: $h(1) = -5 × 1^2 + {b} × 1 = -5 + {b} = {b-5}$
- solution: Après 1 seconde, le ballon est à ${b-5}$ mètres.

## Question

- question: Factorisez $h(t)$, puis donnez les solutions de $h(t) = 0$.
- expect: set
- answer: 0 ; {T}
- wrong: {T}
- wrong: 0 ; {b}
- wrong: {-T} ; {T}
- hint: Mettez $-5t$ en facteur.
- solution: On met $-5t$ en facteur :
- solution: $h(t) = -5t^2 + {b}t = -5t(t - {T})$
- solution: On résout $h(t) = 0$ :
- solution: $-5t(t - {T}) = 0$
- solution: $-5t = 0$ ou $t - {T} = 0$
- solution: $t = 0$ ou $t = {T}$

## Question

- question: Combien de secondes le ballon reste-t-il en l’air ?
- expect: number
- answer: {T}
- wrong: {m}
- wrong: {b}
- wrong: {T + 1}
- hint: Il quitte le sol à $t = 0$. Quand y revient-il ?
- solution: Le ballon est au sol quand $h(t) = 0$, donc à $t = 0$ et à $t = {T}$.
- solution: $t = 0$ est le lancer, et $t = {T}$ est la retombée.
- solution: Le ballon reste ${T}$ secondes en l’air.

## Question

- question: Le ballon est au plus haut au milieu de ces deux instants. Quelle est la hauteur maximale atteinte, en mètres ?
- expect: number
- answer: {k}
- wrong: {m}
- wrong: {b}
- wrong: {2*k}
- hint: Calculez la moyenne des deux instants, puis son image par $h$.
- solution: $a = -5$ est négatif : $h$ a un maximum. Il est atteint au milieu des racines :
- solution: $α = (0 + {T})/2 = {m}$
- solution: On calcule la hauteur à cet instant :
- solution: $h({m}) = -5 × {m}^2 + {b} × {m} = -5 × {m^2} + {b*m} = {-k} + {b*m} = {k}$
- solution: La hauteur maximale est de ${k}$ mètres.
