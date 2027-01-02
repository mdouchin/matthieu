---
id: gr-prb-6
level: defis
skill: gr-prb
sheet: gr-projete
draw: m = -3..3 ; k = -3..4 ; t = -2..2 ; p = -4..4
where: m ≠ 0 ; k ≠ 0 ; t ≠ 0 ; p ≠ 0 ; k - m*t ≠ 0 ; m*k + p + t ≠ 0 ; m*k + p ≠ 0
let: u = k - m*t ; v = m*k + p + t ; n = 1 + m^2
---

# Au plus près du phare

Dans un repère orthonormé où l’unité est le kilomètre, un bateau $M$ suit la droite $d$ d’équation $y = {m}x + {p}$. Un phare est au point $P({u} ; {v})$. À quel moment le bateau est-il le plus près du phare ?

## Question

- sheet: gr-cercle
- question: $M$ a pour coordonnées $(x ; {m}x + {p})$. Exprimez $PM^2$ en fonction de $x$, sous forme développée et réduite.
- expect: expanded
- answer: {n}x^2 + {-2*k*n}x + {n*(k^2 + t^2)}
- wrong: {n}x^2 + {2*k*n}x + {n*(k^2 + t^2)}
- wrong: {n}x^2 + {n*(k^2 + t^2)}
- wrong: x^2 + {-2*k}x + {k^2 + t^2}
- hint: $PM^2 = (x_M - x_P)^2 + (y_M - y_P)^2$.
- solution: $vec(PM)(x - {u} ; {m}x + {p - v})$
- solution: $PM^2 = (x - {u})^2 + ({m}x + {p - v})^2$
- solution: $PM^2 = x^2 + {-2*u}x + {u^2} + {m^2}x^2 + {2*m*(p - v)}x + {(p - v)^2}$
- solution: $PM^2 = {n}x^2 + {-2*k*n}x + {n*(k^2 + t^2)}$

## Question

- question: $PM^2$ est un trinôme du second degré en $x$. Pour quelle valeur de $x$ est-il le plus petit ?
- expect: number
- answer: {k}
- wrong: {-k}
- wrong: {2*k}
- wrong: {k*n}
- hint: Le minimum est atteint en $-b/(2a)$.
- solution: $PM^2 = {n}x^2 + {-2*k*n}x + {n*(k^2 + t^2)}$. Le coefficient de $x^2$ est positif : le minimum est atteint en $-b/(2a)$.
- solution: $-({-2*k*n})/(2 × {n}) = {2*k*n}/{2*n} = {k}$

## Question

- question: On note $H$ ce point de $d$, le plus proche du phare. Calculez la valeur exacte de la distance $PH$, en kilomètres.
- expect: number
- answer: {root: n*t^2}
- wrong: {n*t^2}
- wrong: {n*(k^2 + t^2)}
- wrong: {root: n*(k^2 + t^2)}
- hint: Calculez $PM^2$ pour $x = {k}$.
- solution: $PH^2 = {n} × ({k})^2 + ({-2*k*n}) × ({k}) + {n*(k^2 + t^2)} = {n*t^2}$
- solution: $PH = {root: n*t^2}$

## Question

- question: $H$ est aussi le projeté orthogonal de $P$ sur $d$. Donnez une équation de la droite $(PH)$, perpendiculaire à $d$, avec les coordonnées de $P$.
- expect: equation
- answer: x + {m}y + {-u - m*v} = 0
- wrong: {m}x - y + {v - m*u} = 0
- wrong: x + {m}y + {u + m*v} = 0
- wrong: {m}x + y + {-m*u - v} = 0
- hint: Un vecteur directeur de $d$ est $(1 ; {m})$ : il est normal à $(PH)$.
- solution: $(1 ; {m})$ dirige $d$ : il est normal à $(PH)$, qui s’écrit $x + {m}y + c = 0$.
- solution: Avec $P$ : ${u} + ({m}) × ({v}) + c = 0$, donc $c = {-u - m*v}$.
- solution: $x + {m}y + {-u - m*v} = 0$. On vérifie que $H({k} ; {m*k + p})$ est bien sur cette droite.
