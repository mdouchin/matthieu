---
id: gr-prb-5
level: methodes
skill: gr-prb
sheet: gr-tangente
draw: a = -3..4 ; b = -3..4 ; p = -4..4 ; q = -4..4
where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q) ; abs(a) ≠ abs(b) ; a*p + b*q ≠ 0 ; p*(a + p) + q*(b + q) ≠ 0 ; p*(a - p) + q*(b - q) ≠ 0 ; a^2 + b^2 ≠ p^2 + q^2 ; a + p ≠ 0 ; b + q ≠ 0
---

# Un bassin entre deux allées

Dans un repère orthonormé, le bord d’un bassin rond est le cercle d’équation $x^2 + y^2 + {-2*a}x + {-2*b}y + {a^2 + b^2 - p^2 - q^2} = 0$. Une allée droite touche le bord au seul point $A({a + p} ; {b + q})$.

## Question

- sheet: gr-reconnaitre
- question: Quelles sont les coordonnées du centre $Ω$ du bassin ?
- expect: point
- answer: ({a} ; {b})
- wrong: ({-a} ; {-b})
- wrong: ({-2*a} ; {-2*b})
- wrong: ({2*a} ; {2*b})
- hint: Mettez $x$, puis $y$, sous forme canonique.
- solution: $x^2 + {-2*a}x = (x - {a})^2 - {a^2}$
- solution: $y^2 + {-2*b}y = (y - {b})^2 - {b^2}$
- solution: Le centre est $Ω({a} ; {b})$.

## Question

- sheet: gr-reconnaitre
- question: Calculez la valeur exacte du rayon du bassin.
- expect: number
- answer: {root: p^2 + q^2}
- wrong: {p^2 + q^2}
- wrong: {abs(p) + abs(q)}
- wrong: {root: a^2 + b^2}
- hint: Passez les nombres à droite de la forme canonique, ou calculez $ΩA$.
- solution: $(x - {a})^2 + (y - {b})^2 = {a^2} + {b^2} - ({a^2 + b^2 - p^2 - q^2}) = {p^2 + q^2}$
- solution: $r^2 = {p^2 + q^2}$, donc $r = {root: p^2 + q^2}$.

## Question

- question: L’allée est la tangente au cercle en $A$ : elle est perpendiculaire à $(ΩA)$. Donnez son équation.
- expect: equation
- answer: {p}x + {q}y + {-p*(a + p) - q*(b + q)} = 0
- wrong: {p}x + {q}y + {-p*a - q*b} = 0
- wrong: {-q}x + {p}y + {q*(a + p) - p*(b + q)} = 0
- wrong: {p}x + {q}y + {p*(a + p) + q*(b + q)} = 0
- hint: $vec(ΩA)$ est normal à l’allée.
- solution: $vec(ΩA)({p} ; {q})$ est normal à l’allée : ${p}x + {q}y + c = 0$.
- solution: Avec $A$ : ${p} × ({a + p}) + ({q}) × ({b + q}) + c = 0$, donc $c = {-p*(a + p) - q*(b + q)}$.
- solution: ${p}x + {q}y + {-p*(a + p) - q*(b + q)} = 0$

## Question

- sheet: gr-positions
- question: Une seconde allée, parallèle à la première, touche le bassin au point $B$ opposé à $A$ : $[AB]$ est un diamètre. Donnez l’équation de la seconde allée.
- expect: equation
- answer: {p}x + {q}y + {-p*(a - p) - q*(b - q)} = 0
- wrong: {p}x + {q}y + {p*(a + p) + q*(b + q)} = 0
- wrong: {-q}x + {p}y + {q*(a - p) - p*(b - q)} = 0
- wrong: {p}x + {q}y + {-p*a - q*b} = 0
- hint: Trouvez d’abord $B$ : $Ω$ est le milieu de $[AB]$.
- solution: $Ω$ est le milieu de $[AB]$, donc $B({2*a} - ({a + p}) ; {2*b} - ({b + q}))$, soit $B({a - p} ; {b - q})$.
- solution: Une parallèle a le même vecteur normal : ${p}x + {q}y + c = 0$.
- solution: Avec $B$ : ${p} × ({a - p}) + ({q}) × ({b - q}) + c = 0$, donc $c = {-p*(a - p) - q*(b - q)}$.
- solution: ${p}x + {q}y + {-p*(a - p) - q*(b - q)} = 0$
