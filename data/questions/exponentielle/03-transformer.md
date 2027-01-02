---
skill: ex-tra
sheet: exp-transformer
---

# Développer, factoriser

## ex-tra-01

- level: bases
- draw: k = -9..9 ; a = 1..4
- where: k ≠ 0
- question: Développez ${a}e^x(e^x + {k})$.
- expect: expo
- answer: {a}e^(2x) + {a*k}e^x
- wrong: {a}e^(x^2) + {a*k}e^x
- wrong: {a}e^(2x) + {k}
- wrong: {2*a}e^x + {a*k}e^x
- hint: $e^x × e^x = e^(2x)$.
- solution: On distribue, avec $e^x × e^x = e^(x + x) = e^(2x)$ :
- solution: ${a}e^x × e^x + {a}e^x × ({k}) = {a}e^(2x) + {a*k}e^x$

## ex-tra-02

- level: bases
- draw: a = 1..7 ; b = -9..9
- where: b ≠ 0
- question: Factorisez ${a}xe^x + {b}e^x$ par $e^x$.
- expect: expo
- answer: ({a}x + {b})e^x
- wrong: {a + b}xe^x
- wrong: ({a}x + {b})e^(2x)
- wrong: ({a}x + {-b})e^x
- hint: Le facteur commun est $e^x$.
- solution: Chaque terme contient $e^x$ :
- solution: ${a}x × e^x + ({b}) × e^x = ({a}x + {b})e^x$

## ex-tra-03

- level: bases
- draw: a = -8..9 ; b = -8..9 ; c = -6..6
- where: a ≠ 0 ; b ≠ 0 ; c ≠ 0 ; a + b ≠ 0
- question: Réduisez ${a}e^x + {c} + {b}e^x$.
- expect: expo
- answer: {a + b}e^x + {c}
- wrong: {a + b}e^(2x) + {c}
- wrong: {a + b + c}e^x
- wrong: {a*b}e^x + {c}
- hint: Regroupez les termes en $e^x$.
- solution: On regroupe les termes en $e^x$ : ${a} + ({b}) = {a + b}$.
- solution: On obtient ${a + b}e^x + {c}$.

## ex-tra-04

- level: methodes
- draw: a = 2..9 ; t = -1 | 1
- let: b = t*a
- question: Développez $(e^x + {b})^2$.
- expect: expo
- answer: e^(2x) + {2*b}e^x + {a^2}
- wrong: e^(2x) + {a^2}
- wrong: e^(2x) + {b}e^x + {a^2}
- wrong: e^(x^2) + {2*b}e^x + {a^2}
- hint: Identité remarquable $(a {if: t > 0 | + | -} b)^2$, avec $a = e^x$.
- solution: Identité remarquable $(a {if: t > 0 | + | -} b)^2 = a^2 {if: t > 0 | + | -} 2ab + b^2$, avec $a = e^x$ et $b = {a}$ :
- solution: $(e^x + {b})^2 = (e^x)^2 {if: t > 0 | + | -} 2 × e^x × {a} + {a}^2 = e^(2x) + {2*b}e^x + {a^2}$

## ex-tra-05

- level: methodes
- draw: a = -7..7 ; b = -7..7
- where: a ≠ 0 ; b ≠ 0 ; a + b ≠ 0 ; a ≠ b
- question: Développez et réduisez $(e^x + {a})(e^x + {b})$.
- expect: expo
- answer: e^(2x) + {a + b}e^x + {a*b}
- wrong: e^(2x) + {a*b}
- wrong: e^(2x) + {a*b}e^x + {a + b}
- wrong: e^(x^2) + {a + b}e^x + {a*b}
- hint: Développez comme $(X + {a})(X + {b})$, puis remplacez $X$ par $e^x$.
- solution: On développe les quatre produits :
- solution: $(e^x + {a})(e^x + {b}) = e^(2x) + {b}e^x + {a}e^x + {a*b} = e^(2x) + {a + b}e^x + {a*b}$

## ex-tra-06

- level: methodes
- draw: a = 2..9 ; k = 1..4
- question: Développez $({k}e^x + {a})({k}e^x - {a})$.
- expect: expo
- answer: {k^2}e^(2x) - {a^2}
- wrong: {k^2}e^(2x) + {a^2}
- wrong: {k^2}e^(2x) - {2*a*k}e^x - {a^2}
- wrong: {k^2}e^(x^2) - {a^2}
- hint: Identité remarquable $(a + b)(a - b)$.
- solution: Identité remarquable $(a + b)(a - b) = a^2 - b^2$ :
- solution: $({k}e^x)^2 - {a}^2 = {k^2}e^(2x) - {a^2}$

## ex-tra-07

- level: defis
- draw: n = 3..6 ; k = -9..9 ; m = 1..2
- where: k ≠ 0
- question: Simplifiez $(e^({n}x) + {k}e^({m}x))/e^({m}x)$.
- expect: expo
- answer: e^({n - m}x) + {k}
- wrong: e^({n - m}x) + {k}e^({m}x)
- wrong: e^({n}x) + {k}
- wrong: {k + 1}e^({n - m}x)
- hint: Divisez chaque terme du haut par $e^({m}x)$.
- solution: On divise chaque terme du haut :
- solution: $e^({n}x)/e^({m}x) = e^({n}x - {m}x) = e^({n - m}x)$
- solution: ${k}e^({m}x)/e^({m}x) = {k}$
- solution: On obtient $e^({n - m}x) + {k}$.

## ex-tra-08

- level: defis
- draw: a = 2..9 ; k = 1..5
- where: gcd(a;k) = 1
- question: Factorisez ${k^2}e^(2x) - {a^2}$.
- expect: expo
- answer: ({k}e^x - {a})({k}e^x + {a})
- wrong: ({k}e^x - {a})^2
- wrong: ({k^2}e^x - {a})(e^x + {a})
- wrong: e^x({k^2}e^x - {a^2})
- hint: C’est une différence de deux carrés.
- solution: ${k^2}e^(2x) = ({k}e^x)^2$ et ${a^2} = {a}^2$ : c’est une différence de deux carrés.
- solution: Identité remarquable $a^2 - b^2 = (a - b)(a + b)$ :
- solution: $({k}e^x)^2 - {a}^2 = ({k}e^x - {a})({k}e^x + {a})$

## ex-tra-09

- level: defis
- draw: k = 1..5 ; m = -6..6
- where: m ≠ 0 ; 4*k + m ≠ 0
- question: Simplifiez ${k}(e^x + e^(-x))^2 - {k}(e^x - e^(-x))^2 + {m}$.
- expect: number
- answer: {4*k + m}
- wrong: {m}
- wrong: {2*k + m}
- wrong: {4*k}
- hint: Développez chaque carré, avec $e^x × e^(-x) = 1$.
- solution: On développe chaque carré, avec $e^x × e^(-x) = e^0 = 1$ :
- solution: $(e^x + e^(-x))^2 = e^(2x) + 2 + e^(-2x)$
- solution: $(e^x - e^(-x))^2 = e^(2x) - 2 + e^(-2x)$
- solution: La différence de ces deux carrés est 4. L’expression vaut donc :
- solution: ${k} × 4 + {m} = {4*k + m}$
