---
id: gr-prb-3
level: methodes
skill: gr-prb
sheet: gr-projete
draw: a = 1..3 ; b = 1..3 ; p = -3..3 ; q = -3..3 ; t = 1..3 ; k = 2..4 ; m = 1..3
where: a ≠ b ; p ≠ 0 ; q ≠ 0 ; m < k ; a*p + b*q ≠ 0 ; p ≠ q ; k - m ≠ m
let: c = 0 - a*p - b*q
---

# L’aire d’un triangle

Dans un repère orthonormé, on donne $A({p + b*m} ; {q - a*m})$, $B({p - b*(k - m)} ; {q + a*(k - m)})$ et $C({p + a*t} ; {q + b*t})$. On veut calculer l’aire du triangle $ABC$.

## Question

- sheet: gr-equation
- question: Donnez une équation cartésienne de la droite $(AB)$.
- expect: equation
- answer: {a}x + {b}y + {c} = 0
- wrong: {a}x + {b}y + {-c} = 0
- wrong: {-b}x + {a}y + {b*(p + b*m) - a*(q - a*m)} = 0
- wrong: {b}x + {a}y + {-b*(p + b*m) - a*(q - a*m)} = 0
- hint: $vec(AB)$ dirige la droite : déduisez-en un vecteur normal.
- solution: $vec(AB)({-b*k} ; {a*k})$ dirige la droite, comme $({-b} ; {a})$. Donc $vec(n)({a} ; {b})$ lui est normal.
- solution: Avec $A$ : ${a} × ({p + b*m}) + {b} × ({q - a*m}) + c = 0$, donc $c = {c}$.
- solution: ${a}x + {b}y + {c} = 0$

## Question

- question: Trouvez les coordonnées du projeté orthogonal $H$ de $C$ sur la droite $(AB)$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({p + b*(2*m - k)/2} ; {q - a*(2*m - k)/2})
- wrong: ({q} ; {p})
- wrong: ({p + 2*a*t} ; {q + 2*b*t})
- hint: $vec(CH) = t vec(n)$, et $H$ est sur $(AB)$.
- solution: $vec(CH) = t vec(n)$ avec $vec(n)({a} ; {b})$, et $H$ est sur $(AB)$ :
- solution: ${a}({p + a*t} + {a}t) + {b}({q + b*t} + {b}t) + ({c}) = 0$
- solution: ${a^2 + b^2}t + {(a^2 + b^2)*t} = 0$, donc $t = {-t}$.
- solution: $x_H = {p + a*t} - {a*t} = {p}$ et $y_H = {q + b*t} - {b*t} = {q}$.

## Question

- question: $[CH]$ est la hauteur issue de $C$. Calculez la valeur exacte de $CH$.
- expect: number
- answer: {root: t^2*(a^2 + b^2)}
- wrong: {t^2*(a^2 + b^2)}
- wrong: {t*(a + b)}
- wrong: {root: k^2*(a^2 + b^2) + 1}
- hint: Calculez $vec(CH)$, puis sa norme.
- solution: $vec(CH)({-a*t} ; {-b*t})$
- solution: $CH^2 = {a^2*t^2} + {b^2*t^2} = {t^2*(a^2 + b^2)}$
- solution: $CH = {root: t^2*(a^2 + b^2)}$

## Question

- question: On a $AB = {root: k^2*(a^2 + b^2)}$. Calculez l’aire du triangle $ABC$.
- expect: number
- answer: {k*t*(a^2 + b^2)/2}
- wrong: {k*t*(a^2 + b^2)}
- wrong: {k*t*(a^2 + b^2)/4}
- wrong: {k*t*(a + b)/2}
- hint: Aire : base × hauteur, divisé par 2.
- solution: $(AB × CH)/2 = ({root: k^2*(a^2 + b^2)} × {root: t^2*(a^2 + b^2)})/2 = {k*t*(a^2 + b^2)/2}$
