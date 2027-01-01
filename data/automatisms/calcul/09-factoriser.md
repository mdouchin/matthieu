---
skill: au-fac
sheet: factoriser
method: On cherche d’abord un facteur commun, puis une identité remarquable, par exemple $a^2 - b^2 = (a - b)(a + b)$.
---

# Factoriser

## au-fac-01

- draw: a = -9..9
- where: abs(a) > 1
- question: Factorisez $x^2 + {a}x$.
- expect: factored
- answer: x(x + {a})
- wrong: x(x + {-a})
- wrong: {a}x(x + 1)
- wrong: (x + {a})(x + {-a})
- solution: Le facteur commun est $x$ :
- solution: $x^2 + {a}x = x(x + {a})$

## au-fac-02

- draw: a = 2..12
- question: Factorisez $x^2 - {a^2}$.
- expect: factored
- answer: (x - {a})(x + {a})
- wrong: (x - {a})^2
- wrong: (x + {a})^2
- wrong: x(x - {a^2})
- solution: ${a^2} = {a}^2$ : c’est une différence de deux carrés.

## au-fac-03

- draw: a = -9..9
- where: a ≠ 0
- question: Factorisez $x^2 + {2*a}x + {a^2}$.
- expect: factored
- answer: (x + {a})^2
- wrong: (x + {-a})^2
- wrong: (x + {a})(x + {-a})
- wrong: (x + {2*a})^2
- solution: ${a^2} = {abs(a)}^2$ et le terme en $x$ est le double produit $2 × x × ({a})$.

## au-fac-04

- draw: k = 2..9 ; b = -9..9
- where: abs(b) > 1
- question: Factorisez ${k}x + {k*b}$.
- expect: factored
- answer: {k}(x + {b})
- wrong: {k}(x + {k*b})
- wrong: {k}(x + {-b})
- wrong: {k*b}(x + 1)
- solution: Le facteur commun est ${k}$, car ${k*b} = {k} × ({b})$.

## au-fac-05

- draw: p = 2..5 ; a = 2..9
- where: gcd(p;a) = 1
- question: Factorisez ${p^2}x^2 - {a^2}$.
- expect: factored
- answer: ({p}x - {a})({p}x + {a})
- wrong: ({p}x - {a})^2
- wrong: ({p}x - {a^2})({p}x + {a^2})
- wrong: (x - {a})({p^2}x + {a})
- solution: ${p^2}x^2 = ({p}x)^2$ et ${a^2} = {a}^2$ : c’est une différence de deux carrés.

## au-fac-06

- draw: a = -6..6 ; k = 1..7
- where: a ≠ 0 ; a + k ≠ 0
- question: Factorisez $(x + {a})^2 + {k}(x + {a})$.
- expect: factored
- answer: (x + {a})(x + {a + k})
- wrong: (x + {a})(x + {k})
- wrong: (x + {a})(x + {a - k})
- wrong: {k + 1}(x + {a})^2
- solution: Le facteur commun est $x + {a}$. Il reste $(x + {a})$ d’un côté, et ${k}$ de l’autre.
- solution: $(x + {a})(x + {a} + {k}) = (x + {a})(x + {a + k})$

## au-fac-07

- draw: a = -6..6 ; b = 4..7 ; c = -5..5 ; d = 1..3 ; g = -5..5
- where: a ≠ 0 ; c ≠ 0 ; g ≠ 0 ; c ≠ g ; gcd(b - d;c - g) = 1 ; b - d > 1 ; c ≠ -g ; c - g ≠ a*(b - d)
- question: Factorisez $(x + {a})({b}x + {c}) - (x + {a})({d}x + {g})$.
- expect: factored
- answer: (x + {a})({b - d}x + {c - g})
- wrong: (x + {a})({b - d}x + {c + g})
- wrong: (x + {a})({b + d}x + {c + g})
- wrong: (x + {a})^2({b - d}x + {c - g})
- solution: Le facteur commun est $x + {a}$.
- solution: Il reste ${b}x + {c} - ({d}x + {g}) = {b - d}x + {c - g}$ : le signe moins change les deux signes.
