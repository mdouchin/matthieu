---
skill: au-dev
sheet: identites
method: On multiplie chaque terme par chaque terme. À connaître : $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ et $(a + b)(a - b) = a^2 - b^2$.
---

# Développer et réduire

## au-dev-01

- draw: k = -5..5 ; a = 2..6 ; b = -7..7
- where: abs(k) > 1 ; b ≠ 0
- question: Développez ${k}({a}x + {b})$.
- expect: expanded
- answer: {k*a}x + {k*b}
- wrong: {k*a}x + {b}
- wrong: {k*a}x + {-k*b}
- wrong: {a}x + {k*b}
- solution: On distribue ${k}$ sur les deux termes :
- solution: ${k}({a}x + {b}) = {k*a}x + {k*b}$

## au-dev-02

- draw: a = -7..7 ; b = -7..7
- where: a ≠ 0 ; b ≠ 0 ; a ≠ -b ; a ≠ b
- question: Développez $(x + {a})(x + {b})$.
- expect: expanded
- answer: x^2 + {a + b}x + {a*b}
- wrong: x^2 + {a*b}x + {a + b}
- wrong: x^2 + {a*b}
- wrong: x^2 + {-a - b}x + {a*b}
- solution: Le coefficient de $x$ est la somme : ${a} + ({b}) = {a + b}$.
- solution: Le terme constant est le produit : ${a} × ({b}) = {a*b}$.

## au-dev-03

- draw: a = -9..9
- where: a ≠ 0 ; abs(a) ≠ 2
- question: Développez $(x + {a})^2$.
- expect: expanded
- answer: x^2 + {2*a}x + {a^2}
- wrong: x^2 + {a^2}
- wrong: x^2 + {a}x + {a^2}
- wrong: x^2 + {-2*a}x + {a^2}
- solution: N’oubliez pas le double produit : $2 × x × ({a}) = {2*a}x$.

## au-dev-04

- draw: a = 3..12
- question: Développez $(x + {a})(x - {a})$.
- expect: expanded
- answer: x^2 - {a^2}
- wrong: x^2 + {a^2}
- wrong: x^2 - {2*a}x + {a^2}
- wrong: x^2 - {2*a}
- solution: C’est l’identité $(a + b)(a - b) = a^2 - b^2$ : les termes en $x$ se compensent.

## au-dev-05

- draw: a = 2..9 ; b = 2..9 ; c = -8..8
- where: a ≠ b ; c ≠ 0
- question: Réduisez ${a}x - ({b}x + {c})$.
- expect: expanded
- answer: {a - b}x + {-c}
- wrong: {a - b}x + {c}
- wrong: {a + b}x + {-c}
- wrong: {b - a}x + {c}
- solution: Le signe moins change le signe de chaque terme de la parenthèse :
- solution: ${a}x - {b}x + {-c} = {a - b}x + {-c}$

## au-dev-06

- draw: p = 2..5 ; q = -5..5
- where: q ≠ 0
- question: Développez $({p}x + {q})^2$.
- expect: expanded
- answer: {p^2}x^2 + {2*p*q}x + {q^2}
- wrong: {p}x^2 + {2*p*q}x + {q^2}
- wrong: {p^2}x^2 + {q^2}
- wrong: {p^2}x^2 + {p*q}x + {q^2}
- solution: Le premier carré est $({p}x)^2 = {p^2}x^2$.
- solution: Le double produit est $2 × {p}x × ({q}) = {2*p*q}x$.

## au-dev-07

- draw: a = 2..5 ; b = -5..5 ; c = 2..5 ; d = -5..5
- where: b ≠ 0 ; d ≠ 0 ; a*d + b*c ≠ 0 ; a ≠ c
- question: Développez $({a}x + {b})({c}x + {d})$.
- expect: expanded
- answer: {a*c}x^2 + {a*d + b*c}x + {b*d}
- wrong: {a*c}x^2 + {b*d}
- wrong: {a*c}x^2 + {a*b + c*d}x + {b*d}
- wrong: {a + c}x^2 + {a*d + b*c}x + {b*d}
- solution: Les termes en $x$ sont ${a}x × ({d}) = {a*d}x$ et ${b} × {c}x = {b*c}x$.
- solution: Leur somme est ${a*d + b*c}x$.

## au-dev-08

- draw: k = -4..4 ; p = 1..3 ; q = -4..4
- where: abs(k) > 1 ; q ≠ 0
- question: Développez ${k}({p}x + {q})^2$.
- expect: expanded
- answer: {k*p^2}x^2 + {2*k*p*q}x + {k*q^2}
- wrong: {k*p^2}x^2 + {2*p*q}x + {q^2}
- wrong: {k*p^2}x^2 + {k*q^2}
- wrong: {k^2*p^2}x^2 + {2*k^2*p*q}x + {k^2*q^2}
- solution: On développe d’abord le carré, puis on multiplie tout par ${k}$.
- solution: ${k}({p^2}x^2 + {2*p*q}x + {q^2}) = {k*p^2}x^2 + {2*k*p*q}x + {k*q^2}$

## au-dev-09

- draw: a = -7..7 ; b = -9..9
- where: abs(a) > 1 ; b ≠ 0 ; a^2 + b ≠ 0
- question: Développez et réduisez $(x + {a})^2 + {b}$.
- expect: expanded
- answer: x^2 + {2*a}x + {a^2 + b}
- wrong: x^2 + {a^2 + b}
- wrong: x^2 + {a}x + {a^2 + b}
- wrong: x^2 + {-2*a}x + {a^2 + b}
- solution: $(x + {a})^2 = x^2 + {2*a}x + {a^2}$
- solution: On regroupe les nombres : ${a^2} + ({b}) = {a^2 + b}$.
