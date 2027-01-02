---
skill: gr-dir
sheet: gr-cartesienne
---

# Équation et vecteur directeur

## gr-dir-01

- level: bases
- draw: a = -7..7 ; b = -7..7 ; c = -9..9
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; abs(a) ≠ abs(b)
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Quel vecteur dirige $d$ ?
- expect: choice
- answer: $vec(u)({-b} ; {a})$
- wrong: $vec(u)({a} ; {b})$
- wrong: $vec(u)({b} ; {a})$
- wrong: $vec(u)({-a} ; {b})$
- hint: Un vecteur directeur est $(-b ; a)$.
- solution: On lit $a = {a}$ et $b = {b}$.
- solution: Un vecteur directeur est $vec(u)(-b ; a)$, soit $vec(u)({-b} ; {a})$.

## gr-dir-02

- level: bases
- draw: a = 2..6 ; b = -6..6 ; p = -4..4 ; q = -4..4 ; r = 0 | 1 | -2
- where: b ≠ 0 ; p ≠ 0 ; q ≠ 0
- let: c = r - a*p - b*q
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Le point $A({p} ; {q})$ est-il sur $d$ ?
- expect: choice
- answer: {if: r = 0 | oui | non}
- wrong: {if: r = 0 | non | oui}
- hint: Remplacez $x$ et $y$ par les coordonnées de $A$.
- solution: ${a} × ({p}) + ({b}) × ({q}) + ({c}) = {r}$
- solution: {if: r = 0 | On trouve 0 : le point $A$ est sur $d$. | On ne trouve pas 0 : le point $A$ n’est pas sur $d$.}

## gr-dir-03

- level: bases
- draw: a = -5..5 ; b = 2..5 ; p = -4..4 ; q = -5..5
- where: a ≠ 0 ; p ≠ 0 ; q ≠ 0
- let: c = 0 - a*p - b*q
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Quelle est l’ordonnée du point de $d$ d’abscisse ${p}$ ?
- expect: number
- answer: {q}
- wrong: {-q}
- wrong: {b*q}
- wrong: {p}
- hint: Remplacez $x$ par ${p}$, puis trouvez $y$.
- solution: ${a} × ({p}) + {b}y + ({c}) = 0$
- solution: ${b}y = {b*q}$
- solution: $y = {q}$

## gr-dir-04

- level: methodes
- draw: a = -6..6 ; b = -6..6 ; p = -5..5 ; q = -5..5
- where: a ≠ 0 ; b ≠ 0 ; p ≠ 0 ; q ≠ 0 ; a*p + b*q ≠ 0
- question: La droite d’équation ${a}x + {b}y + c = 0$ passe par $A({p} ; {q})$. Que vaut $c$ ?
- expect: number
- answer: {-a*p - b*q}
- wrong: {a*p + b*q}
- wrong: {b*q - a*p}
- wrong: {-a*q - b*p}
- hint: Les coordonnées de $A$ vérifient l’équation.
- solution: ${a} × ({p}) + ({b}) × ({q}) + c = 0$
- solution: ${a*p + b*q} + c = 0$
- solution: $c = {-a*p - b*q}$

## gr-dir-05

- level: methodes
- draw: m = -5..5 ; p = -7..7 ; k = 1..4
- where: m ≠ 0 ; p ≠ 0 ; abs(m) ≠ 1 ; m ≠ p
- question: Donnez l’équation réduite de la droite d’équation ${-m*k}x + {k}y + {-p*k} = 0$.
- expect: line
- answer: {m}x + {p}
- wrong: {-m}x + {-p}
- wrong: {-m*k}x + {-p*k}
- wrong: {p}x + {m}
- hint: Isolez $y$.
- solution: ${k}y = {m*k}x + {p*k}$
- solution: $y = {m}x + {p}$

## gr-dir-06

- level: methodes
- draw: a = 2..6 ; b = -6..6 ; p = -6..6
- where: b ≠ 0 ; p ≠ 0 ; abs(b) ≠ a
- question: La droite d’équation ${a}x + {b}y + {-a*p} = 0$ coupe l’axe des abscisses en un point. Quelles sont ses coordonnées ?
- expect: point
- answer: ({p} ; 0)
- wrong: (0 ; {p})
- wrong: ({-p} ; 0)
- wrong: (0 ; {a*p/b})
- hint: Sur l’axe des abscisses, $y = 0$.
- solution: Sur l’axe des abscisses, $y = 0$.
- solution: ${a}x + {-a*p} = 0$, donc ${a}x = {a*p}$ et $x = {p}$.
- solution: Le point est $({p} ; 0)$.

## gr-dir-07

- level: defis
- draw: a = 1..5 ; p = 1..4 ; k = -3..3 ; c = 1..9
- where: k ≠ 0 ; k ≠ 1 ; a ≠ p
- question: La droite $d$ a pour équation ${a*k}x + my + {c} = 0$. Pour quelle valeur de $m$ le vecteur $vec(u)({p*k} ; {a})$ dirige-t-il $d$ ?
- expect: number
- answer: {-p*k^2}
- wrong: {p*k^2}
- wrong: {-p*k}
- wrong: {-p}
- hint: Les vecteurs $(-m ; {a*k})$ et $vec(u)$ doivent être colinéaires.
- solution: $(-m ; {a*k})$ dirige $d$. Il doit être colinéaire à $vec(u)({p*k} ; {a})$.
- solution: $-m × {a} - {a*k} × ({p*k}) = 0$
- solution: ${-a}m = {a*p*k^2}$
- solution: $m = {-p*k^2}$

## gr-dir-08

- level: defis
- draw: a = 2..5 ; b = -5..5 ; p = -4..4 ; q = -4..4
- where: b ≠ 0 ; b ≠ -a ; a + b ≠ 1 ; p ≠ 0 ; q ≠ 0 ; p ≠ q
- let: k = q - p ; c = 0 - a*p - b*q
- question: La droite $d$ a pour équation ${a}x + {b}y + {c} = 0$. Un point $A(t ; t + {k})$ est sur $d$. Que vaut $t$ ?
- expect: number
- answer: {p}
- wrong: {q}
- wrong: {-p}
- wrong: {k}
- hint: Remplacez $x$ par $t$, et $y$ par $t + {k}$.
- solution: ${a}t + ({b})(t + {k}) + ({c}) = 0$
- solution: ${a + b}t + ({b*k + c}) = 0$
- solution: ${a + b}t = {-b*k - c}$
- solution: $t = {p}$

## gr-dir-09

- level: defis
- draw: a = 2..6 ; b = 2..6 ; s = -1 | 1
- where: a ≠ b
- question: La droite $d$ a pour équation ${a}x + {s*b}y + {-a*b*2} = 0$. Elle coupe les axes en $A$ et en $B$. Quelle est l’aire du triangle $OAB$, où $O$ est l’origine ?
- expect: number
- answer: {2*a*b}
- wrong: {4*a*b}
- wrong: {a*b}
- wrong: {2*a + 2*b}
- hint: Le triangle est rectangle en $O$. Cherchez $OA$ et $OB$.
- solution: Si $y = 0$, alors ${a}x = {2*a*b}$ et $x = {2*b}$ : $A({2*b} ; 0)$.
- solution: Si $x = 0$, alors ${s*b}y = {2*a*b}$ et $y = {2*a*s}$ : $B(0 ; {2*a*s})$.
- solution: Le triangle est rectangle en $O$, avec $OA = {2*b}$ et $OB = {2*a}$.
- solution: L’aire vaut $({2*b} × {2*a})/2 = {2*a*b}$.
