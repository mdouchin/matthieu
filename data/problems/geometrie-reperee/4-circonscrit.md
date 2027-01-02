---
id: gr-prb-4
level: methodes
skill: gr-prb
sheet: gr-equation
draw: a = -3..4 ; b = -3..4 ; p = 1..5 ; q = -5..5
where: a ≠ 0 ; b ≠ 0 ; q ≠ 0 ; abs(p) ≠ abs(q) ; a ≠ b ; a + b ≠ 0
---

# Le cercle qui passe par trois points

Dans un repère orthonormé, on donne $A({a - p} ; {b - q})$, $B({a + p} ; {b - q})$ et $C({a + q} ; {b + p})$. On cherche le cercle qui passe par ces trois points. Son centre $Ω$ est à égale distance de $A$, $B$ et $C$ : il est sur les médiatrices des côtés.

## Question

- question: Donnez une équation de la médiatrice de $[AB]$.
- expect: equation
- answer: x = {a}
- wrong: y = {b - q}
- wrong: x = {2*a}
- wrong: y = {a}
- hint: $(AB)$ est horizontale. Trouvez le milieu de $[AB]$.
- solution: $(AB)$ est horizontale, donc sa médiatrice est verticale.
- solution: Elle passe par le milieu de $[AB]$, d’abscisse $({a - p} + ({a + p}))/2 = {a}$ : c’est la droite $x = {a}$.

## Question

- question: Donnez une équation de la médiatrice de $[AC]$. Elle passe par le milieu de $[AC]$, et $vec(AC)$ lui est normal.
- expect: equation
- answer: x + y - {a + b} = 0
- wrong: x - y + {b - a} = 0
- wrong: x + y + {a + b} = 0
- wrong: x + y - {2*a + 2*b} = 0
- hint: $vec(AC)({p + q} ; {p + q})$ est colinéaire à $(1 ; 1)$.
- solution: $vec(AC)({p + q} ; {p + q})$ est colinéaire à $vec(n)(1 ; 1)$ : l’équation s’écrit $x + y + c = 0$.
- solution: Le milieu de $[AC]$ est $({a + (q - p)/2} ; {b + (p - q)/2})$.
- solution: ${a + (q - p)/2} + ({b + (p - q)/2}) + c = 0$, donc $c = {-a - b}$.
- solution: $x + y - {a + b} = 0$

## Question

- sheet: gr-intersection
- question: $Ω$ est le point d’intersection de ces deux médiatrices. Quelles sont ses coordonnées ?
- expect: point
- answer: ({a} ; {b})
- wrong: ({b} ; {a})
- wrong: ({a} ; {b - q})
- wrong: ({a} ; {-b})
- hint: Remplacez $x$ par ${a}$ dans la seconde équation.
- solution: $x = {a}$, donc ${a} + y - ({a + b}) = 0$ et $y = {b}$.
- solution: Le centre est $Ω({a} ; {b})$.

## Question

- sheet: gr-cercle
- question: Le rayon est $ΩA$. Donnez une équation du cercle qui passe par $A$, $B$ et $C$.
- expect: equation
- answer: (x - {a})^2 + (y - {b})^2 = {p^2 + q^2}
- wrong: (x - {-a})^2 + (y - {-b})^2 = {p^2 + q^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {(p + abs(q))^2}
- wrong: (x - {a})^2 + (y - {b})^2 = {2*p^2 + 2*q^2}
- hint: $r^2 = ΩA^2$.
- solution: $vec(ΩA)({-p} ; {-q})$, donc $r^2 = ({-p})^2 + ({-q})^2 = {p^2 + q^2}$.
- solution: $(x - {a})^2 + (y - {b})^2 = {p^2 + q^2}$
