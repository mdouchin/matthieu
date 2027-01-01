---
id: va-prb-8
level: defis
skill: va-prb
sheet: optimiser
draw: m = 1..4
let: b = 2*m^2 ; c = m^2 + 1/2 ; k = m^2 + 1/4
---

# Le point le plus proche

Un phare est au point $A(0 ; {c})$. La côte suit la courbe d’équation $y = x^2$, pour $x ≥ 0$. On cherche le point $M(x ; x^2)$ de la côte le plus proche du phare.

## Question

- question: On rappelle que $AM^2 = (x_M - x_A)^2 + (y_M - y_A)^2$. Quelle expression donne $AM^2$ ?
- expect: choice
- answer: $x^2 + (x^2 - {c})^2$
- wrong: $x^2 + (x^2 + {c})^2$
- wrong: $x + (x^2 - {c})$
- wrong: $(x - {c})^2 + x^4$
- hint: Ici, $x_A = 0$ et $y_A = {c}$.
- solution: $AM^2 = (x_M - x_A)^2 + (y_M - y_A)^2$
- solution: $AM^2 = (x - 0)^2 + (x^2 - {c})^2$

## Question

- question: La distance $AM$ est la plus petite quand $AM^2$ est le plus petit. On étudie donc $f(x) = AM^2$. En développant, on trouve $f(x) = x^4 - {b}x^2 + {c^2}$. Donnez $f'(x)$.
- expect: function
- answer: 4x^3 - {2*b}x
- wrong: 4x^3 - {b}x
- wrong: 4x^3 + {2*b}x
- wrong: 4x^3 - {2*b}x + {c^2}
- solution: On dérive terme par terme :
- solution: $f'(x) = 4x^3 - {b} × 2x = 4x^3 - {2*b}x$

## Question

- question: Pour $x ≥ 0$, résolvez $f'(x) = 0$.
- expect: set
- answer: 0 ; {m}
- wrong: {m}
- wrong: 0 ; {b}
- wrong: {-m} ; {m}
- hint: Mettez $4x$ en facteur.
- solution: $4x^3 - {2*b}x = 4x(x^2 - {m^2})$
- solution: $4x = 0$ ou $x^2 = {m^2}$
- solution: Pour $x ≥ 0$, les solutions sont 0 et ${m}$.

## Question

- question: En quelle abscisse le point de la côte est-il le plus proche du phare ?
- expect: number
- answer: {m}
- wrong: 0
- wrong: {c}
- wrong: {m^2 + 1}
- solution: Pour $x > 0$, $4x$ est positif : $f'(x)$ a le signe de $x^2 - {m^2}$.
- solution: $f'(x)$ est négatif entre 0 et ${m}$, positif après : $f$ est minimale en ${m}$.
- solution: Une distance est positive : $AM$ est minimale quand $AM^2$ l’est.
- solution: Le point le plus proche est $M({m} ; {m^2})$.
