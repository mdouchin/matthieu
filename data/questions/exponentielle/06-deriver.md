---
skill: ex-der
sheet: exp-deriver
---

# Dériver

## ex-der-01

- level: bases
- draw: k = -7..9 ; a = -7..7 ; b = -9..9
- where: k ≠ 0 ; a ≠ 0 ; b ≠ 0
- question: Soit $f(x) = {k}e^x + {a}x + {b}$. Donnez $f'(x)$.
- expect: function
- answer: {k}e^x + {a}
- wrong: {k}e^x + {a + b}
- wrong: {k}xe^(x-1) + {a}
- wrong: {k}e^x + {a}x
- hint: La dérivée de $e^x$ est $e^x$.
- solution: On dérive terme par terme : $e^x$ ne change pas, et la constante disparaît.
- solution: $f'(x) = {k}e^x + {a}$

## ex-der-02

- level: bases
- draw: a = -7..9
- where: a ≠ 0 ; a ≠ 1
- question: Soit $f(x) = e^({a}x)$. Donnez $f'(x)$.
- expect: function
- answer: {a}e^({a}x)
- wrong: e^({a}x)
- wrong: {a}xe^({a}x)
- wrong: {a}e^x
- hint: Le coefficient de $x$ passe devant.
- solution: La dérivée de $e^(ax)$ est $ae^(ax)$, avec ici $a = {a}$ :
- solution: $f'(x) = {a}e^({a}x)$

## ex-der-03

- level: bases
- draw: k = 2..9 ; a = -6..6 ; b = -9..9
- where: a ≠ 0 ; abs(a) ≠ 1 ; b ≠ 0
- question: Soit $f(x) = {k}e^({a}x) + {b}$. Donnez $f'(x)$.
- expect: function
- answer: {k*a}e^({a}x)
- wrong: {k}e^({a}x)
- wrong: {k + a}e^({a}x)
- wrong: {k*a}e^({a}x) + {b}
- hint: Multipliez {k} par le coefficient de $x$.
- solution: La dérivée de $e^({a}x)$ est ${a}e^({a}x)$, et celle de ${b}$ est 0 :
- solution: $f'(x) = {k} × ({a})e^({a}x) = {k*a}e^({a}x)$

## ex-der-04

- level: methodes
- draw: a = -5..6 ; b = -9..9
- where: a ≠ 0 ; b ≠ 0 ; a + b ≠ 0
- question: Soit $f(x) = ({a}x + {b})e^x$. Donnez $f'(x)$.
- expect: function
- answer: ({a}x + {a + b})e^x
- wrong: {a}e^x
- wrong: ({a}x + {b})e^x
- wrong: ({a}x + {b - a})e^x
- hint: C’est un produit : $(uv)' = u'v + uv'$.
- solution: On pose $u(x) = {a}x + {b}$ et $v(x) = e^x$, donc $u'(x) = {a}$ et $v'(x) = e^x$.
- solution: $f'(x) = {a}e^x + ({a}x + {b})e^x = ({a} + {a}x + {b})e^x = ({a}x + {a + b})e^x$

## ex-der-05

- level: methodes
- draw: a = -5..5 ; b = -6..6
- where: abs(a) > 1 ; b ≠ 0 ; a*b + 1 ≠ 0
- question: Soit $f(x) = (x + {b})e^({a}x)$. Donnez $f'(x)$.
- expect: function
- answer: ({a}x + {a*b + 1})e^({a}x)
- wrong: {a}e^({a}x)
- wrong: (x + {b + 1})e^({a}x)
- wrong: ({a}x + {a*b})e^({a}x)
- hint: La dérivée de $e^({a}x)$ est ${a}e^({a}x)$.
- solution: On pose $u(x) = x + {b}$ et $v(x) = e^({a}x)$, donc $u'(x) = 1$ et $v'(x) = {a}e^({a}x)$.
- solution: $f'(x) = 1 × e^({a}x) + (x + {b}) × ({a})e^({a}x)$
- solution: On met $e^({a}x)$ en facteur :
- solution: $f'(x) = (1 + {a}x + {a*b})e^({a}x) = ({a}x + {a*b + 1})e^({a}x)$

## ex-der-06

- level: methodes
- draw: a = 1..4 ; b = -9..9
- where: b ≠ 0
- question: Soit $f(x) = ({a}x^2 + {b})e^x$. Donnez $f'(x)$.
- expect: function
- answer: ({a}x^2 + {2*a}x + {b})e^x
- wrong: {2*a}xe^x
- wrong: ({a}x^2 + {2*a}x)e^x
- wrong: ({a}x^2 + {a}x + {b})e^x
- hint: $(uv)' = u'v + uv'$, avec $u(x) = {a}x^2 + {b}$.
- solution: On pose $u(x) = {a}x^2 + {b}$ et $v(x) = e^x$, donc $u'(x) = {2*a}x$ et $v'(x) = e^x$.
- solution: $f'(x) = {2*a}xe^x + ({a}x^2 + {b})e^x = ({a}x^2 + {2*a}x + {b})e^x$

## ex-der-07

- level: defis
- draw: a = -6..6 ; k = 1..5
- where: a ≠ 0
- question: Soit $f(x) = {k}e^x/(x + {a})$, pour $x ≠ {-a}$. Donnez $f'(x)$.
- expect: function
- answer: ({k}(x + {a - 1})e^x)/(x + {a})^2
- wrong: {k}e^x
- wrong: ({k}(x + {a + 1})e^x)/(x + {a})^2
- wrong: ({k}(x + {a - 1})e^x)/(x + {a})
- hint: $(u/v)' = (u'v - uv')/v^2$.
- solution: On pose $u(x) = {k}e^x$ et $v(x) = x + {a}$, donc $u'(x) = {k}e^x$ et $v'(x) = 1$.
- solution: $f'(x) = ({k}e^x(x + {a}) - {k}e^x × 1)/(x + {a})^2$
- solution: On met ${k}e^x$ en facteur :
- solution: $f'(x) = ({k}e^x(x + {a} - 1))/(x + {a})^2 = ({k}(x + {a - 1})e^x)/(x + {a})^2$

## ex-der-08

- level: defis
- draw: a = 1..6 ; b = -8..8
- where: b ≠ 0 ; a ≠ b
- question: Soit $f(x) = ({a}x + {b})/e^x$. Donnez $f'(x)$.
- expect: function
- answer: ({-a}x + {a - b})e^(-x)
- wrong: {a}e^(-x)
- wrong: ({a}x + {a + b})e^(-x)
- wrong: {a}/e^x
- hint: Écrivez $f(x) = ({a}x + {b})e^(-x)$, puis dérivez un produit.
- solution: $1/e^x = e^(-x)$, donc $f(x) = ({a}x + {b})e^(-x)$.
- solution: La dérivée de $e^(-x)$ est $-e^(-x)$ :
- solution: $f'(x) = {a}e^(-x) - ({a}x + {b})e^(-x) = ({a} - {a}x - ({b}))e^(-x) = ({-a}x + {a - b})e^(-x)$

## ex-der-09

- level: defis
- draw: k = 2..9 ; m = 1..6
- question: Soit $f(x) = {k}/({m} + e^x)$. Donnez $f'(x)$.
- expect: function
- answer: -{k}e^x/({m} + e^x)^2
- wrong: {k}e^x/({m} + e^x)^2
- wrong: {k}/e^x
- wrong: -{k}/({m} + e^x)^2
- hint: $(1/v)' = -v'/v^2$.
- solution: $f$ est {k} fois l’inverse de $v(x) = {m} + e^x$, avec $v'(x) = e^x$.
- solution: $(1/v)' = -v'/v^2$
- solution: $f'(x) = -{k}e^x/({m} + e^x)^2$
