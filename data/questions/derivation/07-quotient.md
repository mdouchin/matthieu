---
skill: de-quo
sheet: quotient-derivee
---

# Dérivée d’un inverse, d’un quotient

## de-quo-01

- level: methodes
- draw: a = 1..5 ; u = -5..6 ; w = -4..5 ; v = 2..4 ; z = -3..3
- where: u ≠ 0 ; w ≠ 0 ; z ≠ 0 ; w*v - u*z ≠ 0
- let: n = w*v - u*z
- question: On sait que $u({a}) = {u}$, $u'({a}) = {w}$, $v({a}) = {v}$ et $v'({a}) = {z}$. Soit $f = u/v$. Que vaut $f'({a})$ ?
- expect: number
- answer: {n/v^2}
- wrong: {w/z}
- wrong: {-n/v^2}
- wrong: {n/v}
- hint: $(u/v)' = (u'v - uv')/v^2$.
- solution: On applique la formule :
- solution: $f'({a}) = (u'({a})v({a}) - u({a})v'({a}))/(v({a}))^2$
- solution: $f'({a}) = ({w} × {v} - ({u}) × ({z}))/{v}^2 = ({w*v} - ({u*z}))/{v^2} = {n}/{v^2} = {n/v^2}$

## de-quo-02

- level: methodes
- draw: a = 2..6 ; b = -7..7
- where: b ≠ 0
- question: Soit $f(x) = 1/({a}x + {b})$. Donnez $f'(x)$, là où elle existe.
- expect: function
- answer: -{a}/({a}x + {b})^2
- wrong: {a}/({a}x + {b})^2
- wrong: -1/({a}x + {b})^2
- wrong: 1/{a}
- hint: $(1/v)' = -v'/v^2$.
- solution: On pose $v(x) = {a}x + {b}$. Donc $v'(x) = {a}$.
- solution: On applique la formule $(1/v)' = -v'/v^2$ :
- solution: $f'(x) = -{a}/({a}x + {b})^2$

## de-quo-03

- level: methodes
- draw: a = 1..5 ; b = -6..6 ; c = 1..3 ; d = -5..5
- where: b ≠ 0 ; d ≠ 0 ; a*d - b*c ≠ 0
- let: n = a*d - b*c
- question: Soit $f(x) = ({a}x + {b})/({c}x + {d})$. Donnez $f'(x)$, là où elle existe.
- expect: function
- answer: {n}/({c}x + {d})^2
- wrong: {a/c}
- wrong: {-n}/({c}x + {d})^2
- wrong: {n}/({c}x + {d})
- hint: $(u/v)' = (u'v - uv')/v^2$. En haut, les $x$ s’éliminent.
- solution: On pose $u(x) = {a}x + {b}$ et $v(x) = {c}x + {d}$.
- solution: Donc $u'(x) = {a}$ et $v'(x) = {c}$.
- solution: On applique la formule :
- solution: $f'(x) = ({a}({c}x + {d}) - ({a}x + {b}) × {c})/({c}x + {d})^2$
- solution: On réduit le numérateur :
- solution: ${a}({c}x + {d}) - {c}({a}x + {b}) = {a*c}x + {a*d} - {a*c}x - ({b*c}) = {n}$
- solution: $f'(x) = {n}/({c}x + {d})^2$

## de-quo-04

- level: defis
- draw: a = -6..6
- where: a ≠ 0
- question: Soit $f(x) = x^2/(x + {a})$. Donnez $f'(x)$, là où elle existe.
- expect: function
- answer: (x^2 + {2*a}x)/(x + {a})^2
- wrong: 2x
- wrong: (3x^2 + {2*a}x)/(x + {a})^2
- wrong: ({-2*a}x - x^2)/(x + {a})^2
- hint: $(u/v)' = (u'v - uv')/v^2$.
- solution: On pose $u(x) = x^2$ et $v(x) = x + {a}$.
- solution: Donc $u'(x) = 2x$ et $v'(x) = 1$.
- solution: On applique la formule, puis on réduit le numérateur :
- solution: $f'(x) = (2x(x + {a}) - x^2)/(x + {a})^2 = (2x^2 + {2*a}x - x^2)/(x + {a})^2 = (x^2 + {2*a}x)/(x + {a})^2$

## de-quo-05

- level: defis
- draw: k = 1..6 ; a = 1..9
- question: Soit $f(x) = {k}/(x^2 + {a})$. Donnez $f'(x)$.
- expect: function
- answer: -({2*k}x)/(x^2 + {a})^2
- wrong: ({2*k}x)/(x^2 + {a})^2
- wrong: -{k}/(x^2 + {a})^2
- wrong: {k}/(2x)
- hint: $f$ est ${k}$ fois l’inverse de $v(x) = x^2 + {a}$.
- solution: On pose $v(x) = x^2 + {a}$. Donc $v'(x) = 2x$.
- solution: $f = {k} × (1/v)$, et $(1/v)' = -v'/v^2$ :
- solution: $f'(x) = {k} × (-(2x)/(x^2 + {a})^2) = -({2*k}x)/(x^2 + {a})^2$

## de-quo-06

- level: defis
- draw: a = 1..9 ; k = 1..5
- question: Soit $f(x) = ({k}x)/(x^2 + {a})$. Donnez $f'(x)$.
- expect: function
- answer: ({k*a} - {k}x^2)/(x^2 + {a})^2
- wrong: ({k}x^2 - {k*a})/(x^2 + {a})^2
- wrong: ({k*a} + {3*k}x^2)/(x^2 + {a})^2
- wrong: {k}/(2x)
- solution: On pose $u(x) = {k}x$ et $v(x) = x^2 + {a}$.
- solution: Donc $u'(x) = {k}$ et $v'(x) = 2x$.
- solution: On applique la formule, puis on réduit le numérateur :
- solution: $f'(x) = ({k}(x^2 + {a}) - {k}x × 2x)/(x^2 + {a})^2 = ({k}x^2 + {k*a} - {2*k}x^2)/(x^2 + {a})^2 = ({k*a} - {k}x^2)/(x^2 + {a})^2$

## de-quo-07

- level: bases
- sheet: derivees
- draw: k = 2..9 ; a = 1 | 2
- question: Soit $f(x) = {k}/x$. Calculez $f'({a})$.
- expect: number
- answer: {-k/a^2}
- wrong: {k/a^2}
- wrong: {k/a}
- wrong: {-k*a^2 - 1}
- hint: La dérivée de $1/x$ est $-1/x^2$.
- solution: $f'(x) = -{k}/x^2$
- solution: $f'({a}) = -{k}/{a}^2 = -{k}/{a^2} = {-k/a^2}$
