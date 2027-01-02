---
id: gr-prb-8
level: defis
skill: gr-prb
sheet: gr-projete
draw: i = -2..4 ; k = -3..3 ; u = -5..5 ; v = -5..5 ; m = 2 | 3
where: k ≠ 0 ; u ≠ 0 ; v ≠ 0 ; abs(u) ≠ abs(v) ; round((u + v)/2) = (u + v)/2 ; i ≠ 0 ; i + k ≠ 0 ; i + u ≠ 0 ; i + k + v ≠ 0 ; 2*i + k + u + v ≠ 0 ; i + v ≠ 0
let: p = i + u ; q = i + k + v ; g = i - m*v ; h = i + k - m*u ; w = (u + v)/2
---

# Le rayon de lumière et le miroir

Dans un repère orthonormé, un miroir est posé le long de la droite $d$ d’équation $x - y + {k} = 0$. Un rayon de lumière part de $A({p} ; {q})$, touche le miroir en un point $I$, puis arrive en $B({g} ; {h})$. Pour trouver $I$, on utilise le symétrique $A'$ de $A$ par rapport au miroir : $I$ est sur la droite $(A'B)$.

## Question

- sheet: gr-positions
- question: Donnez une équation de la perpendiculaire à $d$ passant par $A$.
- expect: equation
- answer: x + y + {-p - q} = 0
- wrong: x - y + {q - p} = 0
- wrong: x + y + {p + q} = 0
- wrong: x + y + {k} = 0
- hint: $(1 ; -1)$ est normal à $d$ : il dirige la perpendiculaire.
- solution: $(1 ; -1)$ est normal à $d$, donc il dirige la perpendiculaire. Le vecteur $(1 ; 1)$ est normal à celle-ci.
- solution: L’équation s’écrit $x + y + c = 0$. Avec $A$ : ${p} + ({q}) + c = 0$, donc $c = {-p - q}$.
- solution: $x + y + {-p - q} = 0$

## Question

- question: Calculez les coordonnées du projeté orthogonal $H$ de $A$ sur $d$.
- expect: point
- answer: ({i + w} ; {i + k + w})
- wrong: ({i + k + w} ; {i + w})
- wrong: ({i + v} ; {i + k + u})
- wrong: ({i + w} ; {-i - k - w})
- hint: C’est l’intersection de $d$ et de la perpendiculaire.
- solution: $H$ est sur $d$ et sur la perpendiculaire : $x - y + {k} = 0$ et $x + y + {-p - q} = 0$.
- solution: On ajoute les deux équations : $2x + ({k - p - q}) = 0$, donc $x = {i + w}$.
- solution: $y = x + {k} = {i + k + w}$. Le projeté est $H({i + w} ; {i + k + w})$.

## Question

- question: $H$ est le milieu de $[AA']$. Calculez les coordonnées de $A'$.
- expect: point
- answer: ({i + v} ; {i + k + u})
- wrong: ({i + w} ; {i + k + w})
- wrong: ({-p} ; {-q})
- wrong: ({i + k + u} ; {i + v})
- hint: $vec(AA') = 2vec(AH)$.
- solution: $vec(AH)({w - u} ; {w - v})$ et $vec(AA') = 2vec(AH)$.
- solution: $x = {p} + 2 × ({w - u}) = {i + v}$
- solution: $y = {q} + 2 × ({w - v}) = {i + k + u}$. Donc $A'({i + v} ; {i + k + u})$.

## Question

- sheet: gr-intersection
- question: La droite $(A'B)$ a pour équation ${u}x + {-v}y + {v*(i + k) - u*i} = 0$. Calculez les coordonnées de $I$, son point d’intersection avec $d$.
- expect: point
- answer: ({i} ; {i + k})
- wrong: ({i + k} ; {i})
- wrong: ({-i} ; {k - i})
- wrong: ({i + w} ; {i + k + w})
- hint: Sur $d$, $y = x + {k}$. Remplacez $y$ dans l’équation de $(A'B)$.
- solution: Sur $d$, $y = x + {k}$. On remplace : ${u}x + ({-v})(x + {k}) + ({v*(i + k) - u*i}) = 0$.
- solution: ${u - v}x + ({-v*k + v*(i + k) - u*i}) = 0$, donc $x = {i}$.
- solution: $y = {i} + ({k}) = {i + k}$. Le rayon touche le miroir en $I({i} ; {i + k})$.

## Question

- sheet: gr-configuration
- question: La longueur du trajet $AI + IB$ est égale à $A'B$. Calculez sa valeur exacte.
- expect: number
- answer: {root: (1 + m)^2*(u^2 + v^2)}
- wrong: {(1 + m)^2*(u^2 + v^2)}
- wrong: {root: u^2 + v^2}
- wrong: {(1 + m)*(abs(u) + abs(v))}
- hint: Calculez $vec(A'B)$, puis sa norme.
- solution: $vec(A'B)({g - i - v} ; {h - i - k - u})$
- solution: $A'B = √(({g - i - v})^2 + ({h - i - k - u})^2) = √{(1 + m)^2*(u^2 + v^2)}$
- solution: Soit $A'B = {root: (1 + m)^2*(u^2 + v^2)}$. Aucun trajet qui touche le miroir n’est plus court.
