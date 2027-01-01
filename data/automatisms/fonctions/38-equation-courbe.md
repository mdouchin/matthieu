---
skill: au-cou
method: Un point est sur la courbe si ses coordonnées vérifient l’équation : on remplace $x$, et on compare avec $y$.
---

# Point et équation de courbe

## au-cou-01

- draw: b = -5..5 ; v = -4..4
- where: v ≠ 0 ; b ≠ 0 ; v ≠ y
- let: y = v^2 + b
- question: Quel point est sur la courbe d’équation $y = x^2 + {b}$ ?
- expect: choice
- answer: $A({v} ; {y})$
- wrong: $A({y} ; {v})$
- wrong: $A({v} ; {-v^2 + b})$
- wrong: $A({v} ; {y + 1})$
- solution: Pour $x = {v}$ : $y = ({v})^2 + ({b}) = {y}$.

## au-cou-02

- draw: a = -4..4 ; b = -6..6 ; v = -5..5
- where: abs(a) > 1 ; b ≠ 0 ; v ≠ 0
- question: Une courbe a pour équation $y = {a}x + {b}$. Quelle est l’ordonnée de son point d’abscisse ${v}$ ?
- expect: number
- answer: {a*v + b}
- wrong: {a*v - b}
- wrong: {a + v + b}
- wrong: {(v - b)/a}
- solution: ${a} × ({v}) + ({b}) = {a*v + b}$

## au-cou-03

- draw: a = 2..5 ; b = -6..6 ; v = -5..5
- where: b ≠ 0 ; v ≠ 0
- question: Une droite a pour équation $y = {a}x + {b}$. Quelle est l’abscisse de son point d’ordonnée ${a*v + b}$ ?
- expect: number
- answer: {v}
- wrong: {-v}
- wrong: {a*(a*v + b) + b}
- wrong: {a*v}
- solution: On résout ${a}x + {b} = {a*v + b}$, soit ${a}x = {a*v}$ : $x = {v}$.

## au-cou-04

- draw: a = -3 | -2 | 2 | 3 ; b = -6..6 ; v = -3..3 ; j = 0 | 1
- where: v ≠ 0 ; b ≠ 0 ; abs(y) < 30
- let: y = a*v^2 + b ; z = y + j*2*v
- question: Le point $A({v} ; {z})$ est-il sur la courbe de $f(x) = {a}x^2 + {b}$ ?
- expect: choice
- answer: {if: j = 0 | Oui, car $f({v}) = {y}$ | Non, car $f({v}) = {y}$}
- wrong: {if: j = 0 | Non, car $f({v}) = {-a*v^2 + b}$ | Oui, car $f({v}) = {z}$}
- wrong: {if: j = 0 | Non, car $f({v}) = {y + 1}$ | Non, car $f({v}) = {-a*v^2 + b}$}
- solution: ${a} × ({v})^2 + ({b}) = {y}$
- solution: {if: j = 0 | C’est bien l’ordonnée de $A$. | Ce n’est pas l’ordonnée de $A$, qui vaut ${z}$.}
