---
skill: gr-prj
sheet: gr-projete
---

# Projeté et distance

## gr-prj-01

- level: bases
- draw: p = -7..7 ; q = -7..7 ; k = -5..5 ; t = 0 | 1
- where: p ≠ 0 ; q ≠ 0 ; k ≠ 0 ; p ≠ q ; k ≠ p ; k ≠ q
- question: Quel est le projeté orthogonal de $A({p} ; {q})$ sur la droite d’équation ${if: t = 0 | x = {k} | y = {k}}$ ?
- expect: point
- answer: {if: t = 0 | ({k} ; {q}) | ({p} ; {k})}
- wrong: {if: t = 0 | ({p} ; {k}) | ({k} ; {q})}
- wrong: {if: t = 0 | ({q} ; {k}) | ({k} ; {p})}
- wrong: {if: t = 0 | ({k} ; 0) | (0 ; {k})}
- hint: La droite est {if: t = 0 | verticale : on se déplace horizontalement | horizontale : on se déplace verticalement}.
- solution: La droite est {if: t = 0 | verticale, donc $(AH)$ est horizontale : l’ordonnée ne change pas | horizontale, donc $(AH)$ est verticale : l’abscisse ne change pas}.
- solution: Le projeté est {if: t = 0 | $H({k} ; {q})$ | $H({p} ; {k})$}.

## gr-prj-02

- level: bases
- draw: a = 1..4 ; b = -4..4 ; p = -4..4 ; q = -4..4 ; t = 1 | 2 ; r = 0 | 1 | 2
- where: b ≠ 0 ; abs(b) ≠ a ; p ≠ 0 ; q ≠ 0
- let: c = (2*r - r^2) - a*p - b*q ; g = p + a*t + r*(r - 1)/2 ; h = q + b*t
- question: On donne $A({g} ; {h})$, $H({p} ; {q})$ et la droite $d$ d’équation ${a}x + {b}y + {c} = 0$. $H$ est-il le projeté orthogonal de $A$ sur $d$ ?
- expect: choice
- answer: {if: r = 0 | oui | {if: r = 1 | non, car $H$ n’est pas sur $d$ | non, car $vec(AH)$ n’est pas normal à $d$}}
- wrong: {if: r = 0 | non, car $H$ n’est pas sur $d$ | oui}
- wrong: {if: r = 2 | non, car $H$ n’est pas sur $d$ | non, car $vec(AH)$ n’est pas normal à $d$}
- hint: Deux conditions : $H$ est sur $d$, et $vec(AH)$ est colinéaire à $({a} ; {b})$.
- solution: $H$ est-il sur $d$ ? ${a} × ({p}) + ({b}) × ({q}) + ({c}) = {a*p + b*q + c}$
- solution: $vec(AH)({p - g} ; {q - h})$ est-il colinéaire à $vec(n)({a} ; {b})$ ? ${p - g} × ({b}) - ({q - h}) × {a} = {(p - g)*b - (q - h)*a}$
- solution: {if: r = 0 | Les deux conditions sont vérifiées : $H$ est le projeté de $A$. | {if: r = 1 | La première condition n’est pas vérifiée : $H$ n’est pas sur $d$. | La seconde condition n’est pas vérifiée : l’angle en $H$ n’est pas droit.}}

## gr-prj-03

- level: bases
- draw: a = -6..6 ; b = -6..6 ; p = -5..5 ; q = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; abs(a) ≠ abs(b) ; isSquare(a^2 + b^2) = 0
- question: Le point $H({p + a} ; {q + b})$ est le projeté de $A({p} ; {q})$ sur une droite $d$. Calculez la valeur exacte de la distance de $A$ à $d$.
- expect: number
- answer: {root: a^2 + b^2}
- wrong: {a^2 + b^2}
- wrong: {abs(a) + abs(b)}
- wrong: {root: a^2 + b^2 + 1}
- hint: C’est la longueur $AH$.
- solution: La distance de $A$ à $d$ est $AH$, avec $vec(AH)({a} ; {b})$.
- solution: $AH = √(({a})^2 + ({b})^2) = √{a^2 + b^2}${if: a^2 + b^2 = 0 | |, c’est-à-dire ${root: a^2 + b^2}$}.

## gr-prj-04

- level: methodes
- draw: a = 1..4 ; b = -4..4 ; p = -4..4 ; q = -4..4 ; t = -2 | -1 | 1 | 2
- where: b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; gcd(a;b) = 1 ; p ≠ q ; p + a*t ≠ 0 ; q + b*t ≠ 0
- let: c = 0 - a*p - b*q ; g = p + a*t ; h = q + b*t
- question: On donne $A({g} ; {h})$ et la droite $d$ d’équation ${a}x + {b}y + {c} = 0$. Quelles sont les coordonnées du projeté orthogonal $H$ de $A$ sur $d$ ?
- expect: point
- answer: ({p} ; {q})
- wrong: ({q} ; {p})
- wrong: ({g + a*t} ; {h + b*t})
- wrong: ({a} ; {b})
- hint: Écrivez la perpendiculaire à $d$ passant par $A$, puis cherchez l’intersection.
- solution: $vec(n)({a} ; {b})$ est normal à $d$, donc $vec(AH) = t vec(n)$ : $x_H = {g} + {a}t$ et $y_H = {h} + ({b})t$.
- solution: $H$ est sur $d$ : ${a}({g} + {a}t) + ({b})({h} + ({b})t) + ({c}) = 0$.
- solution: ${a^2 + b^2}t + ({a*g + b*h + c}) = 0$, donc $t = {-t}$.
- solution: $x_H = {g} + {a} × ({-t}) = {p}$
- solution: $y_H = {h} + ({b}) × ({-t}) = {q}$. Le projeté est $H({p} ; {q})$.

## gr-prj-05

- level: methodes
- draw: p = -5..5 ; q = -5..5 ; k = -4..4 ; s = -1 | 1 ; t = 1..3
- where: p ≠ 0 ; q ≠ 0 ; k ≠ 0 ; q = s*p + k
- question: On donne $A({p + t} ; {q - s*t})$ et la droite $d$ d’équation $y = {s}x + {k}$. Calculez les coordonnées du projeté orthogonal de $A$ sur $d$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({p + t} ; {s*(p + t) + k})
- wrong: ({q} ; {p})
- wrong: ({p - t} ; {q + s*t})
- hint: La perpendiculaire à $d$ a pour pente ${-s}$.
- solution: La perpendiculaire à $d$ passant par $A$ a pour pente ${-s}$ : $y = {-s}x + {q - s*t + s*(p + t)}$.
- solution: ${s}x + {k} = {-s}x + {q + s*p}$
- solution: ${2*s}x = {q + s*p - k}$, donc $x = {p}$.
- solution: $y = {s} × ({p}) + ({k}) = {q}$. Le projeté est $({p} ; {q})$.

## gr-prj-06

- level: methodes
- draw: p = -4..4 ; q = -4..4 ; a = -5..5 ; b = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; a ≠ b
- question: $H({p + a} ; {q + b})$ est le projeté de $A({p} ; {q})$ sur une droite $d$. Quelles sont les coordonnées du symétrique $A'$ de $A$ par rapport à $d$ ?
- expect: point
- answer: ({p + 2*a} ; {q + 2*b})
- wrong: ({p - a} ; {q - b})
- wrong: ({2*a} ; {2*b})
- wrong: ({p + a/2} ; {q + b/2})
- hint: $H$ est le milieu de $[AA']$.
- solution: $H$ est le milieu de $[AA']$, donc $vec(AA') = 2vec(AH)$, avec $vec(AH)({a} ; {b})$.
- solution: $x = {p} + 2 × ({a}) = {p + 2*a}$
- solution: $y = {q} + 2 × ({b}) = {q + 2*b}$. Donc $A'({p + 2*a} ; {q + 2*b})$.

## gr-prj-07

- level: defis
- draw: a = 3 | 4 ; s = -1 | 1 ; p = -4..4 ; q = -4..4 ; t = 1..3
- where: p ≠ 0 ; q ≠ 0
- let: b = (7 - a)*s ; c = 0 - a*p - b*q
- question: Calculez la distance du point $A({p + a*t} ; {q + b*t})$ à la droite d’équation ${a}x + {b}y + {c} = 0$.
- expect: number
- answer: {5*t}
- wrong: {25*t}
- wrong: {7*t}
- wrong: {t}
- hint: Cherchez $t$ tel que $vec(AH) = t vec(n)$, puis la longueur $AH$.
- solution: $vec(AH) = t vec(n)$ avec $vec(n)({a} ; {b})$, et $H$ est sur la droite :
- solution: ${a}({p + a*t} + {a}t) + ({b})({q + b*t} + ({b})t) + ({c}) = 0$
- solution: $25t + {25*t} = 0$, donc $t = {-t}$ et $vec(AH)({-a*t} ; {-b*t})$.
- solution: $AH = √(({-a*t})^2 + ({-b*t})^2) = √{25*t^2} = {5*t}$

## gr-prj-08

- level: defis
- draw: a = 1..3 ; b = 1..3 ; p = -3..3 ; q = -3..3 ; t = 1 | 2 ; k = 2..3
- where: p ≠ 0 ; q ≠ 0 ; a ≠ b ; p ≠ q
- question: On donne $A({p - b*k} ; {q + a*k})$, $B({p + b} ; {q - a})$ et $C({p + a*t} ; {q + b*t})$. Trouvez les coordonnées du pied de la hauteur issue de $C$ dans le triangle $ABC$.
- expect: point
- answer: ({p} ; {q})
- wrong: ({p + b*(1 - k)/2} ; {q + a*(k - 1)/2})
- wrong: ({q} ; {p})
- wrong: ({p + 2*a*t} ; {q + 2*b*t})
- hint: C’est le projeté orthogonal de $C$ sur la droite $(AB)$.
- solution: $vec(AB)({b*(k + 1)} ; {-a*(k + 1)})$ est colinéaire à $vec(u)({b} ; {-a})$. Donc $vec(n)({a} ; {b})$ est normal à $(AB)$.
- solution: $(AB)$ : ${a}x + {b}y + {-a*p - b*q} = 0$.
- solution: $vec(CH) = t vec(n)$ : ${a}({p + a*t} + {a}t) + {b}({q + b*t} + {b}t) + ({-a*p - b*q}) = 0$.
- solution: ${a^2 + b^2}t + {(a^2 + b^2)*t} = 0$, donc $t = {-t}$.
- solution: Le pied de la hauteur est $H({p} ; {q})$.

## gr-prj-09

- level: defis
- draw: a = 1..3 ; b = 1..3 ; p = -3..3 ; q = -3..3 ; t = 1 | 2
- where: p ≠ 0 ; q ≠ 0 ; a ≠ b ; a*p + b*q ≠ 0
- let: c = 0 - a*p - b*q
- question: Trouvez les coordonnées du symétrique de $A({p + a*t} ; {q + b*t})$ par rapport à la droite d’équation ${a}x + {b}y + {c} = 0$.
- expect: point
- answer: ({p - a*t} ; {q - b*t})
- wrong: ({p} ; {q})
- wrong: ({-p - a*t} ; {-q - b*t})
- wrong: ({p + 2*a*t} ; {q + 2*b*t})
- hint: Cherchez d’abord le projeté $H$ de $A$.
- solution: $vec(AH) = t vec(n)$ avec $vec(n)({a} ; {b})$ : ${a}({p + a*t} + {a}t) + {b}({q + b*t} + {b}t) + ({c}) = 0$.
- solution: ${a^2 + b^2}t + {(a^2 + b^2)*t} = 0$, donc $t = {-t}$ et $H({p} ; {q})$.
- solution: $H$ est le milieu de $[AA']$, donc $vec(AA') = 2vec(AH)$, avec $vec(AH)({-a*t} ; {-b*t})$.
- solution: $A'({p - a*t} ; {q - b*t})$
