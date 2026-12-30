---
id: va-prb-3
level: methodes
skill: va-prb
sheet: optimiser
draw: n = 1..5
let: c = 6*n ; h = 3*n ; k = 16*n^3 ; u = c/6
figure: 'plan: {c} {c} | zone: {u},0 {c-u},0 {c-u},{u} {c},{u} {c},{c-u} {c-u},{c-u} {c-u},{c} {u},{c} {u},{c-u} 0,{c-u} 0,{u} {u},{u} | shape: 0,0 {c},0 {c},{c} 0,{c} | line: {u},{u} {c-u},{u} {c-u},{c-u} {u},{c-u} {u},{u} | label: {u/2},0 n x | label: 0,{u/2} w x | label: {c/2},{c} s {c}'
---

# La boîte sans couvercle

Dans une plaque carrée de côté ${c}$ cm, on découpe quatre petits carrés de côté $x$ aux coins, puis on relève les bords. On obtient une boîte sans couvercle, de hauteur $x$.

## Question

- question: Combien mesure le côté du fond de la boîte, en cm ?
- expect: choice
- answer: ${c} - 2x$
- wrong: ${c} - x$
- wrong: ${c} - 4x$
- wrong: $2x$
- solution: On retire $x$ de chaque côté :
- solution: ${c} - x - x = {c} - 2x$

## Question

- question: Donnez la forme développée du volume $V(x)$ de la boîte, en cm³.
- expect: function
- answer: 4x^3 - {4*c}x^2 + {c^2}x
- wrong: 4x^3 + {4*c}x^2 + {c^2}x
- wrong: 4x^2 - {4*c}x + {c^2}
- wrong: 2x^3 - {2*c}x^2 + {c^2}x
- hint: Volume = aire du fond × hauteur.
- solution: L’aire du fond est $({c} - 2x)^2$, et la hauteur est $x$ :
- solution: $V(x) = x({c} - 2x)^2 = x({c^2} - {4*c}x + 4x^2) = 4x^3 - {4*c}x^2 + {c^2}x$

## Question

- question: On admet que $V'(x) = 12(x - {n})(x - {h})$. Dressez le tableau de variations de $V$ sur $[0 ; {h}]$.
- expect: table
- answer: table: 0 ; {n} ; {h} | + 0 - | 0 ↗ {k} ↘ 0
- wrong: table: 0 ; {n} ; {h} | - 0 + | 0 ↘ {-k} ↗ 0
- wrong: table: 0 ; {n} ; {h} | + 0 - | 0 ↗ {n} ↘ 0
- wrong: table: 0 ; {h} | + | 0 ↗ {k}
- hint: $V'(x)$ est positif à l’extérieur de ses racines.
- solution: $V'(x)$ est positif avant ${n}$, et négatif entre ${n}$ et ${h}$.
- solution: $V(0) = 0$
- solution: $V({n}) = {n} × ({c} - 2 × {n})^2 = {n} × {4*n}^2 = {k}$
- solution: $V({h}) = {h} × ({c} - 2 × {h})^2 = 0$
- solution: table: 0 ; {n} ; {h} | + 0 - | 0 ↗ {k} ↘ 0

## Question

- question: Quel est le volume maximal, en cm³ ?
- expect: number
- answer: {k}
- wrong: {n}
- wrong: {c^3}
- wrong: {2*k}
- solution: On lit le maximum dans le tableau : $V({n}) = {k}$.
- solution: On découpe des carrés de ${n}$ cm, et la boîte contient ${k}$ cm³.
