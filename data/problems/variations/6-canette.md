---
id: va-prb-6
level: defis
skill: va-prb
sheet: optimiser
draw: n = 2..6
let: m = 2*n^3 ; k = 3*n^2
---

# La canette

Une canette est un cylindre de rayon $x$ et de hauteur $H$, en cm. Son volume est ${m}π$ cm³. On veut utiliser le moins de métal possible.

## Question

- question: Le volume d’un cylindre est $πx^2 × H$. Exprimez $H$ en fonction de $x$.
- expect: choice
- answer: $H = {m}/x^2$
- wrong: $H = {m}/x$
- wrong: $H = {m} - x^2$
- wrong: $H = {m}x^2$
- hint: Résolvez $πx^2 × H = {m}π$.
- solution: Le volume est $πx^2 × H = {m}π$.
- solution: On divise par $πx^2$ : $H = {m}/x^2$.

## Question

- question: L’aire de métal est $2πx^2 + 2πx × H$. Elle est égale à $2π × f(x)$. Que vaut $f(x)$ ?
- expect: function
- answer: x^2 + {m}/x
- wrong: x^2 + {m}x
- wrong: x^2 + {m}/x^2
- wrong: 2x^2 + {m}/x
- hint: Mettez $2π$ en facteur, puis remplacez $H$.
- solution: On met $2π$ en facteur : $2πx^2 + 2πx × H = 2π(x^2 + xH)$.
- solution: On remplace $H$ par ${m}/x^2$ :
- solution: $f(x) = x^2 + x × ({m}/x^2) = x^2 + {m}/x$

## Question

- question: Donnez $f'(x)$.
- expect: function
- answer: 2x - {m}/x^2
- wrong: 2x + {m}/x^2
- wrong: 2x - {m}/x
- wrong: 2 - {m}/x^2
- solution: $f'(x) = 2x - {m}/x^2 = (2x^3 - {m})/x^2$

## Question

- question: $f$ est minimale quand $f'(x) = 0$. Pour quel rayon est-ce le cas, en cm ?
- expect: number
- answer: {n}
- wrong: {n^3}
- wrong: {2*n}
- wrong: {n + 1}
- hint: Résolvez $2x^3 = {m}$.
- solution: $f'(x)$ a le signe de $2x^3 - {m}$ :
- solution: $2x^3 - {m} = 0$
- solution: $x^3 = {n^3}$
- solution: $x = {n}$, car ${n}^3 = {n^3}$ et la fonction cube est strictement croissante.
- solution: $f'(x)$ est négatif avant ${n}$, positif après : c’est bien un minimum.

## Question

- question: Quelle est alors la hauteur de la canette, en cm ?
- expect: number
- answer: {2*n}
- wrong: {n}
- wrong: {m}
- wrong: {4*n}
- solution: On remplace $x$ par ${n}$ dans $H = {m}/x^2$ :
- solution: ${m}/{n}^2 = {m}/{n^2} = {2*n}$
- solution: La hauteur est égale au diamètre : la canette la plus économique est aussi haute que large.
