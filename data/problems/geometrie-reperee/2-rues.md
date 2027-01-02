---
id: gr-prb-2
level: bases
skill: gr-prb
sheet: gr-equation
draw: a = 1..4 ; b = 1..4 ; p = -3..4 ; q = -3..4 ; t = 1 | 2 ; r = 0 | 1
where: a ≠ b ; p ≠ 0 ; q ≠ 0 ; b*p - a*q ≠ 0 ; a*p + b*q ≠ 0 ; p ≠ q
let: c = 0 - a*p - b*q
---

# Une rue perpendiculaire

Sur le plan d’une ville, dans un repère orthonormé, une avenue est la droite $d$ d’équation ${a}x + {b}y + {c} = 0$. Une école est au point $E({p + a*t} ; {q + b*t})$. On veut tracer une rue qui part de l’école et rejoint l’avenue à angle droit.

## Question

- sheet: gr-normal
- question: Quel vecteur est normal à l’avenue $d$ ?
- expect: choice
- answer: $vec(n)({a} ; {b})$
- wrong: $vec(n)({-b} ; {a})$
- wrong: $vec(n)({b} ; {a})$
- wrong: $vec(n)({a} ; {-b})$
- hint: On lit les nombres devant $x$ et $y$.
- solution: Pour $ax + by + c = 0$, le vecteur $(a ; b)$ est normal. Ici, $vec(n)({a} ; {b})$.

## Question

- question: La rue est perpendiculaire à $d$ : le vecteur normal à $d$ la dirige. Elle passe par $E$. Donnez une équation de la rue.
- expect: equation
- answer: {-b}x + {a}y + {b*p - a*q} = 0
- wrong: {a}x + {b}y + {-a*(p + a*t) - b*(q + b*t)} = 0
- wrong: {-b}x + {a}y + {a*q - b*p} = 0
- wrong: {b}x + {a}y + {-b*(p + a*t) - a*(q + b*t)} = 0
- hint: $vec(n)({a} ; {b})$ dirige la rue, donc $({-b} ; {a})$ lui est normal.
- solution: $vec(n)$ dirige la rue, donc $({-b} ; {a})$ lui est normal : ${-b}x + {a}y + c = 0$.
- solution: Avec $E$ : ${-b} × ({p + a*t}) + {a} × ({q + b*t}) + c = 0$, donc $c = {b*p - a*q}$.
- solution: ${-b}x + {a}y + {b*p - a*q} = 0$

## Question

- sheet: gr-intersection
- question: Trouvez les coordonnées du carrefour $H$, le point d’intersection de la rue et de l’avenue.
- expect: point
- answer: ({p} ; {q})
- wrong: ({q} ; {p})
- wrong: ({p + 2*a*t} ; {q + 2*b*t})
- wrong: ({-p} ; {-q})
- hint: Résolvez le système : multipliez l’équation de $d$ par ${a}$, celle de la rue par ${b}$, puis soustrayez.
- solution: On multiplie l’équation de $d$ par ${a}$ : ${a^2}x + {a*b}y + {a*c} = 0$.
- solution: On multiplie celle de la rue par ${b}$ : ${-b^2}x + {a*b}y + {b*(b*p - a*q)} = 0$.
- solution: On soustrait : ${a^2 + b^2}x + ({a*c - b*(b*p - a*q)}) = 0$, donc $x = {p}$.
- solution: Dans l’équation de $d$ : ${a} × ({p}) + {b}y + ({c}) = 0$, donc $y = {q}$. Le carrefour est $H({p} ; {q})$.

## Question

- sheet: gr-projete
- question: L’unité est la centaine de mètres. Calculez la longueur exacte $EH$ de la rue, en centaines de mètres.
- expect: number
- answer: {root: t^2*(a^2 + b^2)}
- wrong: {t^2*(a^2 + b^2)}
- wrong: {t*(a + b)}
- wrong: {root: a^2 + b^2 + t}
- hint: Calculez d’abord $vec(EH)$.
- solution: $vec(EH)({-a*t} ; {-b*t})$
- solution: $EH^2 = ({-a*t})^2 + ({-b*t})^2 = {t^2*(a^2 + b^2)}$
- solution: $EH = {root: t^2*(a^2 + b^2)}$
