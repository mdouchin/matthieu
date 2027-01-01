---
skill: de-pro
sheet: produit-derivee
---

# Dérivée d’un produit

## de-pro-01

- level: methodes
- draw: a = 1..5 ; u = 2..6 ; w = -4..4 ; v = -5..5 ; z = 2..5
- where: w ≠ 0 ; v ≠ 0 ; w*v + u*z ≠ 0 ; w*v ≠ u*z ; w*z ≠ w*v + u*z
- question: On sait que $u({a}) = {u}$, $u'({a}) = {w}$, $v({a}) = {v}$ et $v'({a}) = {z}$. Soit $f = uv$. Que vaut $f'({a})$ ?
- expect: number
- answer: {w*v + u*z}
- wrong: {w*z}
- wrong: {w*v - u*z}
- wrong: {u*v}
- hint: $(uv)' = u'v + uv'$.
- solution: On applique la formule $(uv)' = u'v + uv'$ :
- solution: $f'({a}) = u'({a})v({a}) + u({a})v'({a})$
- solution: $f'({a}) = {w} × ({v}) + {u} × {z} = {w*v} + {u*z} = {w*v + u*z}$

## de-pro-02

- level: methodes
- draw: a = 2..5 ; b = -5..5 ; c = 1..4 ; d = -6..6
- where: b ≠ 0 ; d ≠ 0 ; a*d + b*c ≠ 0
- let: m = a*d + b*c
- question: Soit $f(x) = ({a}x + {b})({c}x + {d})$. Donnez $f'(x)$.
- expect: function
- answer: {2*a*c}x + {m}
- wrong: {a*c}
- wrong: {a*c}x + {m}
- wrong: {2*a*c}x + {b*d}
- hint: Posez $u(x) = {a}x + {b}$ et $v(x) = {c}x + {d}$.
- solution: On pose $u(x) = {a}x + {b}$ et $v(x) = {c}x + {d}$.
- solution: Donc $u'(x) = {a}$ et $v'(x) = {c}$.
- solution: On applique la formule $(uv)' = u'v + uv'$, puis on réduit :
- solution: $f'(x) = {a}({c}x + {d}) + ({a}x + {b}) × {c} = {a*c}x + {a*d} + {a*c}x + {b*c} = {2*a*c}x + {m}$

## de-pro-03

- level: methodes
- draw: a = 1..5 ; b = -7..7
- where: b ≠ 0
- question: Soit $f(x) = x^2({a}x + {b})$. Donnez $f'(x)$.
- expect: function
- answer: {3*a}x^2 + {2*b}x
- wrong: {2*a}x
- wrong: {2*a}x^2 + {2*b}x
- wrong: {3*a}x^2 + {b}x
- hint: Posez $u(x) = x^2$ et $v(x) = {a}x + {b}$.
- solution: On pose $u(x) = x^2$ et $v(x) = {a}x + {b}$.
- solution: Donc $u'(x) = 2x$ et $v'(x) = {a}$.
- solution: On applique la formule $(uv)' = u'v + uv'$, puis on réduit :
- solution: $f'(x) = 2x({a}x + {b}) + x^2 × {a} = {2*a}x^2 + {2*b}x + {a}x^2 = {3*a}x^2 + {2*b}x$

## de-pro-04

- level: defis
- draw: k = 1..5
- question: Soit $f(x) = {2*k}x√x$. Donnez $f'(x)$ pour $x > 0$.
- expect: function
- answer: {3*k}√x
- wrong: {k}/√x
- wrong: {2*k}√x
- wrong: {4*k}√x
- hint: Posez $u(x) = {2*k}x$ et $v(x) = √x$. À la fin, $x/√x = √x$.
- solution: On pose $u(x) = {2*k}x$ et $v(x) = √x$.
- solution: Donc $u'(x) = {2*k}$ et $v'(x) = 1/(2√x)$.
- solution: On applique la formule $(uv)' = u'v + uv'$ :
- solution: $f'(x) = {2*k}√x + {2*k}x × (1/(2√x)) = {2*k}√x + ({k}x)/√x$
- solution: Comme $x = √x × √x$, on a $x/√x = √x$ :
- solution: $f'(x) = {2*k}√x + {k}√x = {3*k}√x$

## de-pro-05

- level: defis
- draw: a = 1..4 ; b = -7..7
- where: b ≠ 0
- question: Soit $f(x) = ({a}x + {b})√x$. Donnez $f'(x)$ pour $x > 0$.
- expect: function
- answer: ({3*a}x + {b})/(2√x)
- wrong: {a}/(2√x)
- wrong: ({a}x + {b})/(2√x)
- wrong: ({2*a}x + {b})/(2√x)
- hint: $(uv)' = u'v + uv'$, puis réduisez au même dénominateur $2√x$.
- solution: On pose $u(x) = {a}x + {b}$ et $v(x) = √x$.
- solution: Donc $u'(x) = {a}$ et $v'(x) = 1/(2√x)$.
- solution: On applique la formule, puis on réduit au même dénominateur :
- solution: $f'(x) = {a}√x + ({a}x + {b})/(2√x) = ({2*a}x)/(2√x) + ({a}x + {b})/(2√x) = ({3*a}x + {b})/(2√x)$

## de-pro-06

- level: defis
- draw: a = -5..5 ; b = 1..4 ; c = -6..6
- where: a ≠ 0 ; c ≠ 0
- question: Soit $f(x) = (x^2 + {a})({b}x + {c})$. Donnez $f'(x)$.
- expect: function
- answer: {3*b}x^2 + {2*c}x + {a*b}
- wrong: {2*b}x
- wrong: {2*b}x^2 + {2*c}x + {a*b}
- wrong: {3*b}x^2 + {2*c}x + {a*c}
- solution: On pose $u(x) = x^2 + {a}$ et $v(x) = {b}x + {c}$.
- solution: Donc $u'(x) = 2x$ et $v'(x) = {b}$.
- solution: On applique la formule $(uv)' = u'v + uv'$, puis on réduit :
- solution: $f'(x) = 2x({b}x + {c}) + (x^2 + {a}) × {b} = {2*b}x^2 + {2*c}x + {b}x^2 + {a*b} = {3*b}x^2 + {2*c}x + {a*b}$

## de-pro-07

- level: bases
- sheet: operations
- draw: k = 2..7 ; a = 1..5 ; m = -6..6
- where: m ≠ 0
- question: On sait que $u'({a}) = {m}$, et que $f = {k}u$. Que vaut $f'({a})$ ?
- expect: number
- answer: {k*m}
- wrong: {m}
- wrong: {k + m}
- wrong: 0
- hint: Multiplier une fonction par une constante multiplie sa dérivée par la même constante.
- solution: ${k}$ est une constante : $(ku)' = ku'$.
- solution: $f'({a}) = {k} × u'({a}) = {k} × ({m}) = {k*m}$

## de-pro-08

- level: bases
- draw: a = 2..7 ; b = 1..9 ; c = 2..7 ; d = 1..9
- where: a ≠ c ; a ≠ b ; c ≠ d ; b ≠ d
- question: Pour dériver $f(x) = ({a}x + {b})({c}x + {d})$, on pose $u(x) = {a}x + {b}$ et $v(x) = {c}x + {d}$. Que valent $u'(x)$ et $v'(x)$ ?
- expect: choice
- answer: $u'(x) = {a}$ et $v'(x) = {c}$
- wrong: $u'(x) = {b}$ et $v'(x) = {d}$
- wrong: $u'(x) = {a}x$ et $v'(x) = {c}x$
- wrong: $u'(x) = {c}$ et $v'(x) = {a}$
- hint: La dérivée de $mx + p$ est $m$.
- solution: La dérivée de $mx + p$ est $m$ :
- solution: $u'(x) = {a}$ et $v'(x) = {c}$

## de-pro-09

- level: bases
- draw: a = 2..7 ; b = 1..9
- question: Soit $f(x) = x^2({a}x + {b})$. Quelle ligne applique la formule $(uv)' = u'v + uv'$ ?
- expect: choice
- answer: $2x({a}x + {b}) + {a}x^2$
- wrong: $2x({a}x + {b}) - {a}x^2$
- wrong: $2x × {a}$
- wrong: $x^2({a}x + {b}) + 2x × {a}$
- hint: Écrivez d’abord $u$, $v$, $u'$ et $v'$.
- solution: On pose $u(x) = x^2$ et $v(x) = {a}x + {b}$, donc $u'(x) = 2x$ et $v'(x) = {a}$.
- solution: On remplace dans la formule :
- solution: $f'(x) = 2x({a}x + {b}) + x^2 × {a} = 2x({a}x + {b}) + {a}x^2$
