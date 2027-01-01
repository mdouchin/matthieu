---
id: de-prb-1
level: bases
skill: de-prb
sheet: nombre-derive
draw: n = 2..5 ; a = 1..4
where: a < n
let: b = 10*n ; y = b*a - 5*a^2 ; z = b*(a+1) - 5*(a+1)^2
---

# La fusée à eau

Une fusée à eau décolle à la verticale. Sa hauteur, en mètres, au bout de $x$ secondes est $h(x) = -5x^2 + {b}x$.

## Question

- question: La vitesse moyenne est le taux de variation de $h$. Que vaut-elle entre les instants ${a}$ s et ${a + 1}$ s, en m/s ?
- expect: number
- answer: {z - y}
- wrong: {y}
- wrong: {z}
- wrong: {z - y + 5}
- hint: $(h({a + 1}) - h({a}))/({a + 1} - {a})$
- solution: On calcule les deux hauteurs :
- solution: $h({a}) = -5 × {a}^2 + {b} × {a} = {y}$
- solution: $h({a+1}) = -5 × {a+1}^2 + {b} × {a+1} = {z}$
- solution: On divise la distance par la durée :
- solution: $({z} - {y})/({a+1} - {a}) = {z - y}$
- solution: La vitesse moyenne est de ${z - y}$ m/s.

## Question

- question: Donnez $h'(x)$, la vitesse de la fusée à l’instant $x$.
- expect: function
- answer: -10x + {b}
- wrong: -5x + {b}
- wrong: -10x
- wrong: -10x^2 + {b}x
- solution: On dérive terme par terme :
- solution: $h'(x) = -5 × 2x + {b} = -10x + {b}$

## Question

- question: Quelle est sa vitesse à l’instant précis ${a}$ s, en m/s ?
- expect: number
- answer: {b - 10*a}
- wrong: {y}
- wrong: {b}
- wrong: {b - 5*a}
- solution: La vitesse à un instant précis est le nombre dérivé :
- solution: $h'({a}) = -10 × {a} + {b} = {b - 10*a}$
- solution: À ${a}$ s, la fusée monte à ${b - 10*a}$ m/s.

## Question

- question: Au point le plus haut, la vitesse est nulle. À quel instant est-ce, en secondes ?
- expect: number
- answer: {n}
- wrong: {2*n}
- wrong: {b}
- wrong: {n + 1}
- solution: On résout $h'(x) = 0$ :
- solution: $-10x + {b} = 0$
- solution: $x = {b}/10 = {n}$
- solution: La fusée est au plus haut à ${n}$ s. Sur la courbe, la tangente y est horizontale.
